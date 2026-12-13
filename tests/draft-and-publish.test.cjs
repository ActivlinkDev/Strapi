'use strict';
// The seed saves each localized single type and then publishes it. A type without
// Draft & Publish has nothing to publish and Strapi answers the publish call with a 500,
// so a seed run reports failure. display-device was such a type; it now has Draft & Publish.
// The two listed below still have it off: turning it on is a separate decision for each.
const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const WITHOUT_DRAFTS = new Set(['device-input', 'display-offer']);

function singleTypes() {
  const api = path.join(__dirname, '..', 'src', 'api');
  const out = {};
  for (const name of fs.readdirSync(api)) {
    const ct = path.join(api, name, 'content-types');
    if (!fs.existsSync(ct)) continue;
    for (const type of fs.readdirSync(ct)) {
      const file = path.join(ct, type, 'schema.json');
      if (!fs.existsSync(file)) continue;
      const schema = JSON.parse(fs.readFileSync(file, 'utf8'));
      if (schema.kind === 'singleType') out[schema.info.singularName] = schema;
    }
  }
  return out;
}

test('display-device has Draft & Publish, so the seed can publish it', () => {
  assert.strictEqual(singleTypes()['display-device'].options.draftAndPublish, true);
});

test('only the listed single types are without Draft & Publish', () => {
  const without = Object.entries(singleTypes())
    .filter(([, s]) => !(s.options && s.options.draftAndPublish))
    .map(([name]) => name)
    .sort();
  assert.deepStrictEqual(without, [...WITHOUT_DRAFTS].sort());
});
