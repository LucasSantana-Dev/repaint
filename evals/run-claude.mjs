#!/usr/bin/env node

import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdir, readFile, realpath, rename, rm, writeFile } from "node:fs/promises";
import { basename, dirname, isAbsolute, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const HARNESS = "agent-skills-eval@0.1.1";
const CONCURRENCY = 4;
const TIMEOUT_MS = 360_000;
const MAX_OUTPUT_BYTES = 2_000_000;
const cliEnv = Object.fromEntries(
  ["PATH", "HOME", "TMPDIR", "LANG", "USER", "LOGNAME", "SHELL"].map((key) => [key, process.env[key]]).filter(([, value]) => value),
);

function sha(value) {
  return createHash("sha256").update(value).digest("hex");
}

async function readJson(path) {
  return JSON.parse(await readFile(path, "utf8"));
}

async function writeJson(path, payload) {
  const temporary = `${path}.tmp`;
  await writeFile(temporary, JSON.stringify(payload, null, 2) + "\n", { mode: 0o600 });
  await rename(temporary, path);
}

// Match the SDK's JSON extraction, but cache rubric output only when all
// assertions can be graded. A resume must be able to retry an invalid rubric.
function validRubric(output, prompt) {
  try {
    const rubricStart = prompt.indexOf("\nAssertions:\n") + "\nAssertions:\n".length;
    const rubricEnd = prompt.indexOf("\nModel output:", rubricStart);
    const expected = JSON.parse(prompt.slice(rubricStart, rubricEnd));
    const { assertion_results: results } = JSON.parse(
      output.slice(output.indexOf("{"), output.lastIndexOf("}") + 1),
    );
    return Array.isArray(results) && results.length === expected.length
      && results.every((entry) => typeof entry?.passed === "boolean" && entry.evidence?.trim());
  } catch {
    return false;
  }
}

function runCli(args, cwd, input = "") {
  return new Promise((done, fail) => {
    const child = spawn("claude", args, {
      cwd,
      env: cliEnv,
      signal: AbortSignal.timeout(TIMEOUT_MS),
      stdio: ["pipe", "pipe", "ignore"],
    });
    const chunks = [];
    let bytes = 0;
    child.stdout.on("data", (chunk) => {
      bytes += chunk.length;
      if (bytes > MAX_OUTPUT_BYTES) {
        child.kill();
        fail(new Error("Claude CLI exceeded the output limit."));
      } else {
        chunks.push(chunk);
      }
    });
    child.once("error", () => fail(new Error("Claude CLI failed to start or timed out.")));
    child.once("close", (code) => {
      if (code !== 0) {
        fail(new Error(`Claude CLI exited with status ${code}. Check your subscription and usage limits.`));
        return;
      }
      try {
        done(JSON.parse(Buffer.concat(chunks).toString("utf8")));
      } catch {
        fail(new Error("Claude CLI did not return a JSON envelope."));
      }
    });
    child.stdin.on("error", () => {});
    child.stdin.end(input);
  });
}

async function main() {
  const [skillPath, workspacePath] = process.argv.slice(2);
  const sdkPath = process.env.EVAL_SDK;
  if (!skillPath || !workspacePath || !sdkPath || !isAbsolute(sdkPath)) {
    throw new Error("Usage: EVAL_SDK=/absolute/dist/index.js node evals/run-claude.mjs ROOT WORKSPACE");
  }
  const root = await realpath(skillPath);
  const workspace = resolve(workspacePath);
  if (basename(root) !== "repaint") throw new Error("ROOT must be an isolated snapshot named repaint.");
  if (workspace === root || workspace.startsWith(root + "/")) {
    throw new Error("WORKSPACE must be outside ROOT.");
  }

  const sdk = await realpath(sdkPath);
  const packageInfo = await readJson(join(dirname(dirname(sdk)), "package.json"));
  if (`${packageInfo.name}@${packageInfo.version}` !== HARNESS) throw new Error(`Expected ${HARNESS}.`);
  const { evaluateSkills, loadSkill } = await import(pathToFileURL(sdk));
  const skill = loadSkill(root, { strict: true });
  if (skill.evals.length === 0) throw new Error("ROOT does not define any evaluations.");

  await mkdir(workspace, { mode: 0o700, recursive: true });
  const lock = join(workspace, ".claude-eval-lock");
  await mkdir(lock, { mode: 0o700 });
  try {
    const auth = await runCli(["auth", "status"], workspace);
    if (!auth.loggedIn || auth.authMethod !== "claude.ai" || auth.apiProvider !== "firstParty"
        || auth.subscriptionType !== "max") {
      throw new Error("This runner requires an authenticated first-party Claude Max subscription.");
    }

    const checkpoint = join(workspace, ".claude-eval-checkpoint");
    await mkdir(checkpoint, { mode: 0o700, recursive: true });
    const fingerprint = sha(JSON.stringify(skill));
    const checkpointMeta = join(checkpoint, "run.json");
    try {
      if ((await readJson(checkpointMeta)).fingerprint !== fingerprint) {
        throw new Error("This workspace has an interrupted round for another skill snapshot.");
      }
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
      await writeJson(checkpointMeta, { fingerprint });
    }

    let fatal;
    const running = new Set();
    const models = {};
    function provider(role, alias) {
      async function completeChat({ system = "", user, tools, params }) {
        if (fatal) throw fatal;
        async function complete() {
          if (tools?.length || Object.keys(params ?? {}).length) {
            throw new Error("This runner supports text-only cases with default inference parameters.");
          }
          const digest = sha(JSON.stringify([role, alias, system, user]));
          const savedPath = join(checkpoint, `${digest}.json`);
          let response;
          try {
            response = await readJson(savedPath);
          } catch (error) {
            if (error.code !== "ENOENT") throw error;
          }
          if (!response) {
            const promptPath = join(lock, `${digest}.txt`);
            const args = [
              "--safe-mode", "--print", "--model", alias, "--tools", "", "--disable-slash-commands",
              "--strict-mcp-config", "--no-session-persistence", "--output-format", "json",
            ];
            if (system) {
              await writeFile(promptPath, system, { mode: 0o600 });
              args.push("--system-prompt-file", promptPath);
            }
            if (fatal) throw fatal;
            response = await runCli(args, lock, user);
          }

          const actual = Object.keys(response.modelUsage ?? {});
          if (response.type !== "result" || response.subtype !== "success" || response.is_error
              || typeof response.result !== "string" || !response.result.trim()
              || !["end_turn", "stop_sequence"].includes(response.stop_reason)) {
            throw new Error(`Claude ${role} returned an error, incomplete output, or an unsupported response envelope.`);
          }
          if (actual.length !== 1 || !actual[0].startsWith(`claude-${alias}-`)
              || (models[role] && models[role] !== actual[0])) {
            throw new Error(`Claude ${role} did not use a consistent ${alias} model.`);
          }
          models[role] = actual[0];
          if (role !== "judge" || validRubric(response.result, user)) {
            await writeJson(savedPath, response);
          }
          return {
            provider: "claude-max-cli",
            model: actual[0],
            output: response.result,
            latencyMs: response.duration_ms ?? 0,
            inputTokens: response.usage?.input_tokens ?? 0,
            outputTokens: response.usage?.output_tokens ?? 0,
            costUsd: 0,
          };
        }
        const pending = complete();
        running.add(pending);
        try {
          return await pending;
        } catch (error) {
          fatal ??= error;
          throw fatal;
        } finally {
          running.delete(pending);
        }
      }
      return {
        name: "claude-max-cli",
        model: alias,
        capabilities: { systemRole: true },
        completeChat,
        complete: (user) => completeChat({ user }),
      };
    }

    // The SDK resets iteration-1 when CI=true.
    delete process.env.CI;
    let finished = 0;
    const target = provider("target", "sonnet");
    const judge = provider("judge", "haiku");
    let result;
    try {
      result = await evaluateSkills({
        root,
        workspace,
        baseline: false,
        target: { model: target.model, provider: target },
        judge: { model: judge.model, provider: judge },
        concurrency: CONCURRENCY,
        workspaceLayout: "iteration",
        strict: true,
        report: false,
        onEvent(event) {
          if (event.type === "eval-start") console.log(`Started ${event.evalSlug}`);
          if (event.type !== "eval-end") return;
          if (event.grading.assertion_results.some(({ evidence }) =>
            /^(judge returned unparseable response:|judge omitted this assertion result$|judge did not provide concrete evidence$)/.test(evidence))) {
            fatal ??= new Error(`Incomplete rubric output for ${event.evalSlug}.`);
            throw fatal;
          }
          console.log(`Completed ${++finished}/${skill.evals.length} ${event.evalSlug}`);
        },
      });
    } catch (error) {
      fatal ??= error;
      await Promise.allSettled(running);
      throw fatal;
    }

    const metaPath = join(result.workspaceRoot, "meta.json");
    const meta = await readJson(metaPath);
    await writeJson(metaPath, { ...meta, target: models.target, judge: models.judge });
    const providerMeta = {
      harness: HARNESS,
      provider: "claude-max-cli",
      models,
      concurrency: CONCURRENCY,
      fingerprint,
      cases: finished,
    };
    await rename(checkpoint, join(result.workspaceRoot, "claude-checkpoints"));
    await writeJson(join(result.workspaceRoot, "provider.json"), providerMeta);
    console.log(`Completed round in ${result.workspaceRoot}.`);
  } finally {
    await rm(lock, { recursive: true });
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
