// Shared helpers for the render / test scripts: find Chrome, start a Vite server, run ffmpeg.
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { createServer, preview } from 'vite';

export function findChrome() {
  const c = [
    process.env.CHROME_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
  ].filter(Boolean);
  const hit = c.find((p) => existsSync(p));
  if (!hit) throw new Error('Chrome not found. Set CHROME_PATH.');
  return hit;
}

/** Starts the Vite dev server (render routes enabled) and returns { url, close }. */
export async function startDev(port = 5199) {
  const server = await createServer({ server: { port, host: '127.0.0.1', strictPort: true }, logLevel: 'error' });
  await server.listen();
  return { url: `http://127.0.0.1:${port}`, close: () => server.close() };
}

/**
 * Builds the site with the /__render routes enabled into .render-build/ and serves it statically.
 * Used for long recordings: unlike the dev server it can never hot-reload in the middle of a render.
 */
export async function startRenderServer(port = 4198) {
  const { build } = await import('vite');
  process.env.VITE_ENABLE_RENDER = '1';
  await build({ logLevel: 'error', build: { outDir: '.render-build', emptyOutDir: true } });
  const server = await preview({ build: { outDir: '.render-build' }, preview: { port, host: '127.0.0.1', strictPort: true }, logLevel: 'error' });
  return { url: `http://127.0.0.1:${port}`, close: () => new Promise((r) => server.httpServer.close(r)) };
}

/** Serves the production build in dist/ and returns { url, close }. */
export async function startPreview(port = 4199) {
  const server = await preview({ preview: { port, host: '127.0.0.1', strictPort: true }, logLevel: 'error' });
  return { url: `http://127.0.0.1:${port}`, close: () => new Promise((r) => server.httpServer.close(r)) };
}

export function run(cmd, args, { input } = {}) {
  return new Promise((resolve, reject) => {
    const p = spawn(cmd, args, { stdio: [input ? 'pipe' : 'ignore', 'ignore', 'pipe'] });
    let err = '';
    p.stderr.on('data', (d) => { err += d; });
    p.on('error', reject);
    p.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`${cmd} exited ${code}\n${err.slice(-2000)}`))));
    if (input) input(p.stdin);
  });
}
