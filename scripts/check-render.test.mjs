import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { mkdtempSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { findChrome } from './check-render.mjs';

const here = (p) => fileURLToPath(new URL(p, import.meta.url));
const run = (...args) => spawnSync(process.execPath, [here('./check-render.mjs'), ...args], { encoding: 'utf8' });
const skip = !findChrome() && 'no Chrome on this machine';

test('bad page: exit 1, every check fires', { skip }, () => {
  const r = run(here('./fixtures/render-bad.html'));
  assert.equal(r.status, 1, r.stderr);
  for (const re of [/horizontal scroll/, /label wraps: button/, /2 headings sit closer/, /page error: Error: boom/,
    /warn .*3 labels above headings, limit 2/, /spaced-capital/, /italic word/]) {
    assert.match(r.stdout, re);
  }
});

test('good page: exit 0 with no defect and no warning', { skip }, () => {
  const r = run(here('./fixtures/render-good.html'));
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.doesNotMatch(r.stdout, /DEFECT|warn/);
});

test('unreachable target: exit 2, never a pass', { skip }, () => {
  assert.equal(run(here('./fixtures/missing.html')).status, 2);
});

const temp = () => mkdtempSync(join(tmpdir(), 'cr-test-'));
const later = (child) => new Promise((ok) => child.on('exit', (code) => ok(code)));
const profiles = () => readdirSync(tmpdir()).filter((f) => f.startsWith('check-render-')).sort();
const start = (target) => spawn(process.execPath, [here('./check-render.mjs'), target], { stdio: 'ignore' });

test('HTTP error and empty page: exit 2; late render is waited for', { skip }, async () => {
  const late = `<div id="root"></div><script>setTimeout(() => { root.innerHTML = '<div style="width:2000px">x</div>'; }, 1500)</script>`;
  const pages = { '/404': [404, '<h1>Not found</h1>'], '/empty': [200, '<div id="root"></div>'], '/late': [200, late] };
  const server = createServer((req, res) => {
    const [status, body] = pages[req.url] || [204, ''];
    res.writeHead(status, { 'content-type': 'text/html' }).end(body);
  });
  await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
  const at = (path) => later(start(`http://127.0.0.1:${server.address().port}${path}`));
  try {
    assert.equal(await at('/404'), 2);
    assert.equal(await at('/empty'), 2);
    assert.equal(await at('/late'), 1);
  } finally {
    server.close();
  }
});

test('run through a symlink still checks', { skip }, () => {
  const dir = temp();
  symlinkSync(here('.'), join(dir, 'link'), 'junction');
  const r = spawnSync(process.execPath, [join(dir, 'link', 'check-render.mjs'), here('./fixtures/render-bad.html')], { encoding: 'utf8' });
  rmSync(dir, { recursive: true, force: true });
  assert.equal(r.status, 1, r.stderr);
});

test('SIGTERM: exit 2 and no profile left', { skip: skip || process.platform === 'win32' }, async () => {
  const dir = temp();
  const page = join(dir, 'hang.html');
  writeFileSync(page, '<p>x</p><script>for (;;) {}</script>');
  const before = profiles();
  const child = start(page);
  const code = later(child);
  await new Promise((ok) => setTimeout(ok, 4000));
  child.kill('SIGTERM');
  assert.equal(await code, 2);
  assert.deepEqual(profiles(), before);
  rmSync(dir, { recursive: true, force: true });
});

test('no argument: usage and exit 2', () => {
  assert.equal(run().status, 2);
});
