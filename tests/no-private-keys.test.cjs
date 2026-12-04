'use strict';
// F7: a private SSH key was committed at the repo root. Fail if any tracked file holds one.
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');

test('no tracked file contains a private key', () => {
  const files = execFileSync('git', ['ls-files', '-z'], { cwd: root }).toString().split('\0').filter(Boolean);
  const offenders = files.filter((file) => {
    const full = path.join(root, file);
    if (!fs.existsSync(full) || fs.statSync(full).size > 2_000_000) return false;
    return /-----BEGIN [A-Z ]*PRIVATE KEY-----/.test(fs.readFileSync(full, 'latin1'));
  });
  assert.deepEqual(offenders, []);
});
