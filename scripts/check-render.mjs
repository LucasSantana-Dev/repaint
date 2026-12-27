#!/usr/bin/env node
// Layout checks on a rendered page: node check-render.mjs <url|file.html> [...]
// Exit 0 no defect, 1 defect, 2 could not check. Warnings never change the exit code.
// Needs Node 22+ and an installed Chrome (CHROME=/path overrides). No packages.
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, realpathSync } from 'node:fs';
import { rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const WIDTHS = [320, 375, 768, 1440];
const DEADLINE = 100000; // below the usual 2 min tool timeout

export function findChrome() {
  return [
    process.env.CHROME,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  ].find((p) => p && existsSync(p));
}

// Runs inside the page.
function probe() {
  const shown = (e) => e.checkVisibility({ visibilityProperty: true, opacityProperty: true })
    && e.getBoundingClientRect().width > 1 && e.getBoundingClientRect().height > 1;
  const all = (s) => [...document.querySelectorAll(s)].filter(shown);
  const text = (e) => e.textContent.replace(/\s+/g, ' ').trim();
  const name = (e) => `${e.tagName.toLowerCase()} "${text(e).slice(0, 40)}"`;
  const px = (v) => parseFloat(v) || 0;
  const out = { defects: [], warnings: [] };

  const root = document.documentElement;
  const over = Math.max(root.scrollWidth, document.body.scrollWidth) - root.clientWidth;
  const clipped = [root, document.body].some((e) => ['hidden', 'clip'].includes(getComputedStyle(e).overflowX));
  if (over > 1 && !clipped) out.defects.push(`horizontal scroll of ${over}px`);

  const eyebrows = [];
  for (const h of all('h1, h2, h3')) {
    let el = h;
    while (!el.previousElementSibling && el.parentElement !== document.body) el = el.parentElement;
    const label = el.previousElementSibling;
    if (!label || !shown(label) || label.closest('nav, a, button') || label.querySelector('a, button, img, input')) continue;
    const s = getComputedStyle(label.firstElementChild || label);
    const small = px(s.fontSize) <= 0.6 * px(getComputedStyle(h).fontSize) && px(s.fontSize) <= 16;
    const gap = h.getBoundingClientRect().top - label.getBoundingClientRect().bottom;
    if (small && text(label) && text(label).length <= 40 && !/[.!?:]$/.test(text(label)) && gap >= -2 && gap <= 40) eyebrows.push(label);
  }
  const allowed = Math.ceil(Math.max(1, all('h1, h2').length) / 3);
  if (eyebrows.length > allowed) out.warnings.push(`${eyebrows.length} labels above headings, limit ${allowed}: ${eyebrows.slice(0, 3).map(name).join(', ')}`);

  const textNodes = (e) => {
    const walk = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
    const nodes = [];
    for (let n = walk.nextNode(); n; n = walk.nextNode()) if (n.textContent.trim() && shown(n.parentElement)) nodes.push(n);
    return nodes;
  };
  const wraps = (node) => {
    const range = document.createRange();
    range.selectNodeContents(node);
    const lines = [];
    for (const r of range.getClientRects()) {
      if (!lines.some((l) => r.top < l.bottom - 2 && r.bottom > l.top + 2)) lines.push(r);
    }
    return lines.length > 1;
  };
  for (const e of all('button, [role=button], nav a')) {
    const isLink = e.matches('nav a:not([role=button])');
    // a card used as a button may wrap, and so may a link running inside text
    if (text(e).length > 40 || (isLink && getComputedStyle(e).display === 'inline')) continue;
    if (textNodes(e).some(wraps)) (isLink ? out.warnings : out.defects).push(`label wraps: ${name(e)}`);
  }

  // a label, icon or meta line right above a heading belongs to that heading
  const ownLabel = (prev, h) => eyebrows.includes(prev) || prev.matches('img, svg, picture')
    || (prev.offsetHeight <= 48 && text(prev).length <= 40 && !/[.!?:]$/.test(text(prev))
      && px(getComputedStyle(prev).fontSize) < px(getComputedStyle(h).fontSize));
  const crowded = [];
  for (const h of all('h2, h3, h4')) {
    const prev = h.previousElementSibling;
    const next = h.nextElementSibling;
    if (!prev || !next || !shown(prev) || !shown(next) || ownLabel(prev, h) || h.parentElement.offsetHeight < 200) continue;
    const box = h.getBoundingClientRect();
    const above = box.top - prev.getBoundingClientRect().bottom;
    const below = next.getBoundingClientRect().top - box.bottom;
    if (above >= 0 && below >= 0 && above < 0.75 * below && below - above >= 12) crowded.push(h);
  }
  if (crowded.length > 1) out.defects.push(`${crowded.length} headings sit closer to the block above than to their own: ${name(crowded[0])}`);

  const faded = [...document.querySelectorAll('body *')].filter((e) => e.checkVisibility({ visibilityProperty: true })
    && !e.checkVisibility({ opacityProperty: true }) && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()));
  if (faded.length) out.warnings.push(`${faded.length} texts at opacity 0 were not checked: ${name(faded[0])}`);

  const tracked = all('body *').filter((e) => {
    const own = [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim();
    const s = getComputedStyle(e);
    const caps = s.textTransform === 'uppercase' || (own === own.toUpperCase() && /\p{Lu}{3}/u.test(own));
    return own.length > 2 && caps && px(s.letterSpacing) >= 0.05 * px(s.fontSize);
  });
  if (tracked.length) out.warnings.push(`${tracked.length} spaced-capital texts: ${name(tracked[0])}`);

  const italic = all(':is(h1, h2, h3) *').filter((e) => getComputedStyle(e).fontStyle === 'italic');
  if (italic.length) out.warnings.push(`italic word inside a heading: ${name(italic[0])}`);
  out.url = location.href;
  out.elements = all('body *').length;
  return out;
}

// Runs inside the page: resolves true once there is visible content and the DOM stays still.
function settle() {
  const content = () => [...document.querySelectorAll('body, body *')].some((e) => e.checkVisibility()
    && e.getBoundingClientRect().height > 1
    && (e.matches('img, svg, canvas, video, input') || [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())));
  return document.fonts.ready.then(() => new Promise((done) => {
    const start = Date.now();
    let last = '';
    let still = 0;
    const timer = setInterval(() => {
      const now = document.body.innerHTML;
      still = now === last ? still + 100 : 0;
      last = now;
      const ready = content();
      if ((ready && still >= 500) || Date.now() - start > 10000) {
        clearInterval(timer);
        done(ready);
      }
    }, 100);
  }));
}

const running = new Set(); // cleanups for live browsers, used on signals and deadline

async function connect(chrome, profile) {
  const child = spawn(chrome, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`,
    '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const endpoint = await new Promise((ok, fail) => {
    let log = '';
    const timer = setTimeout(() => fail(new Error('Chrome did not start')), 30000);
    child.stderr.on('data', (d) => {
      log += d;
      const m = log.match(/DevTools listening on (ws:\S+)/);
      if (m) { clearTimeout(timer); ok(m[1]); }
    });
    child.on('error', fail);
    child.on('exit', () => fail(new Error('Chrome exited early')));
  }).catch((e) => { child.kill(); throw e; });

  const alive = () => child.exitCode === null && child.signalCode === null;
  const stop = async () => {
    if (!alive()) return;
    const gone = new Promise((ok) => child.once('exit', ok));
    child.kill();
    const force = setTimeout(() => child.kill('SIGKILL'), 5000);
    await gone;
    clearTimeout(force);
  };
  const pending = new Map();
  const listeners = new Set();
  let id = 0;
  let die;
  const dead = new Promise((_, fail) => { die = () => fail(new Error('Chrome exited')); });
  dead.catch(() => {});
  const lost = () => {
    die();
    for (const p of pending.values()) p.fail(new Error('Chrome exited'));
    pending.clear();
  };
  child.on('exit', lost);

  const ws = new WebSocket(endpoint);
  await new Promise((ok, fail) => {
    ws.onopen = ok;
    ws.onerror = () => fail(new Error('DevTools connection failed'));
  }).catch(async (e) => { await stop(); throw e; });
  ws.onclose = lost;
  ws.onmessage = ({ data }) => {
    const msg = JSON.parse(data);
    if (!msg.id) return listeners.forEach((f) => f(msg));
    const p = pending.get(msg.id);
    pending.delete(msg.id);
    if (!p) return;
    if (msg.error) p.fail(new Error(msg.error.message));
    else p.ok(msg.result);
  };
  const send = (method, params = {}, sessionId) => new Promise((ok, fail) => {
    if (!alive()) return fail(new Error('Chrome exited'));
    pending.set(++id, { ok, fail });
    ws.send(JSON.stringify({ id, method, params, sessionId }));
    setTimeout(() => { if (pending.delete(id)) fail(new Error(`${method} timed out`)); }, 45000).unref();
  });
  const close = async () => {
    if (alive() && ws.readyState === WebSocket.OPEN) {
      // Give Chrome time to close its helper processes before deleting its profile.
      const gone = new Promise((ok) => child.once('exit', ok));
      send('Browser.close').catch(() => {});
      let timer;
      await Promise.race([gone, new Promise((ok) => { timer = setTimeout(ok, 2000); })]);
      clearTimeout(timer);
    }
    ws.close();
    await stop();
  };
  return { send, listeners, close, dead };
}

export async function check(targets, chrome = findChrome()) {
  if (!chrome) throw new Error('Chrome not found, set CHROME=/path/to/chrome');
  const profile = mkdtempSync(join(tmpdir(), 'check-render-'));
  let browser;
  const cleanup = async () => {
    await browser?.close();
    await rm(profile, { recursive: true, force: true, maxRetries: 5 });
  };
  running.add(cleanup);
  try {
    browser = await connect(chrome, profile);
    const results = [];
    for (const target of targets) {
      const url = /^(https?|file):/.test(target) ? target : pathToFileURL(resolve(target)).href;
      for (const width of WIDTHS) {
        const { targetId } = await browser.send('Target.createTarget', { url: 'about:blank' });
        const { sessionId } = await browser.send('Target.attachToTarget', { targetId, flatten: true });
        const send = (m, p) => browser.send(m, p, sessionId);
        const errors = [];
        let loaded;
        const load = new Promise((ok) => { loaded = ok; });
        const documents = new Map(); // loaderId -> HTTP status
        const listen = (msg) => {
          if (msg.sessionId !== sessionId) return;
          if (msg.method === 'Network.responseReceived' && msg.params.type === 'Document') {
            documents.set(msg.params.loaderId, msg.params.response.status);
          }
          if (msg.method === 'Page.loadEventFired') loaded();
          if (msg.method === 'Runtime.exceptionThrown') {
            const d = msg.params.exceptionDetails;
            errors.push((d.exception?.description || d.text).split('\n')[0]);
          }
        };
        browser.listeners.add(listen);
        await send('Page.enable');
        await send('Runtime.enable');
        await send('Network.enable');
        await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: width < 768 });
        const nav = await send('Page.navigate', { url });
        if (nav.errorText) throw new Error(`${target}: ${nav.errorText}`);
        await Promise.race([load, browser.dead,
          new Promise((_, fail) => setTimeout(() => fail(new Error(`${target}: load timed out`)), 45000).unref())]);
        const status = documents.get(nav.loaderId);
        if (status >= 400) throw new Error(`${target}: HTTP ${status}`);
        const inPage = async (fn) => {
          const { result, exceptionDetails } = await send('Runtime.evaluate', {
            expression: `(${fn})()`, awaitPromise: true, returnByValue: true,
          });
          if (exceptionDetails) throw new Error(`${target}: probe failed: ${exceptionDetails.exception?.description}`);
          return result.value;
        };
        if (!(await inPage(settle))) throw new Error(`${target}: no visible content after 10 s`);
        const found = await inPage(probe);
        browser.listeners.delete(listen);
        await browser.send('Target.closeTarget', { targetId });
        found.defects.push(...errors.map((e) => `page error: ${e}`));
        results.push({ target, width, ...found });
      }
    }
    return results;
  } finally {
    running.delete(cleanup);
    await cleanup();
  }
}

// realpath: the skills folder is often reached through a symlink
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) {
  const targets = process.argv.slice(2);
  if (!targets.length) {
    console.error('usage: check-render.mjs <url|file.html> [...]');
    process.exit(2);
  }
  let stopping = false;
  const abort = async (why) => {
    if (stopping) return;
    stopping = true;
    console.error(`not checked: ${why}`);
    await Promise.allSettled([...running].map((c) => c()));
    process.exit(2);
  };
  for (const s of ['SIGINT', 'SIGTERM', 'SIGHUP']) process.on(s, () => abort(s));
  setTimeout(() => abort(`over ${DEADLINE / 1000} s, run fewer targets at once`), DEADLINE).unref();
  try {
    const results = await check(targets);
    for (const r of results) {
      console.log(`seen   ${r.width}px ${r.url}: ${r.elements} visible elements`);
      for (const d of r.defects) console.log(`DEFECT ${r.width}px ${r.target}: ${d}`);
      for (const w of r.warnings) console.log(`warn   ${r.width}px ${r.target}: ${w}`);
    }
    const n = results.reduce((t, r) => t + r.defects.length, 0);
    console.log(`${n} defect(s) at ${WIDTHS.join('/')}px`);
    process.exitCode = n ? 1 : 0;
  } catch (e) {
    if (!stopping) console.error(`not checked: ${e.message}`);
    process.exitCode = 2;
  }
}
