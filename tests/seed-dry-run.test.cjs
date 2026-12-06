'use strict';
// The seed's --dry-run must read but never write: run it against a fake Strapi and
// record every request it makes.
const { test } = require('node:test');
const assert = require('node:assert');
const http = require('node:http');
const path = require('node:path');
const { execFile } = require('node:child_process');

function fakeStrapi() {
  const seen = [];
  const server = http.createServer((req, res) => {
    seen.push(`${req.method} ${req.url.split('?')[0]}`);
    res.setHeader('Content-Type', 'application/json');
    if (req.url === '/admin/login') return res.end(JSON.stringify({ data: { token: 't' } }));
    if (req.url === '/i18n/locales') return res.end(JSON.stringify([{ code: 'en', isDefault: true }, { code: 'es' }]));
    if (req.method === 'GET') return res.end(JSON.stringify({ data: {} }));
    res.end(JSON.stringify({ data: {} }));
  });
  return { server, seen };
}

function runSeed(port, extra, env = {}) {
  return new Promise((resolve) => {
    execFile(process.execPath, [path.join(__dirname, '..', 'seed-missing-translations.js'), ...extra],
      { env: { ...process.env, STRAPI_URL: `http://127.0.0.1:${port}`, ...env } },
      (err, stdout, stderr) => resolve({ code: err ? err.code : 0, stdout, stderr }));
  });
}

test('--dry-run logs in and reads, but saves and publishes nothing', async () => {
  const { server, seen } = fakeStrapi();
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  try {
    const out = await runSeed(server.address().port, ['--dry-run', '--only=basket'],
      { STRAPI_ADMIN_EMAIL: 'a@example.com', STRAPI_ADMIN_PASSWORD: 'x' });
    assert.strictEqual(out.code, 0, out.stderr);
    assert.match(out.stdout, /\[dry run\] en — would write/);
    const writes = seen.filter((s) => !s.startsWith('GET') && s !== 'POST /admin/login');
    assert.deepStrictEqual(writes, []);
    assert.ok(seen.includes('GET /content-manager/single-types/api::basket.basket'));
  } finally {
    server.close();
  }
});

test('without --dry-run the same run does save and publish', async () => {
  const { server, seen } = fakeStrapi();
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  try {
    const out = await runSeed(server.address().port, ['a@example.com', 'x', '--only=basket']);
    assert.strictEqual(out.code, 0, out.stderr);
    assert.ok(seen.some((s) => s.startsWith('PUT ')));
    assert.ok(seen.some((s) => s.endsWith('/actions/publish')));
  } finally {
    server.close();
  }
});
