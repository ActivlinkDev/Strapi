'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');

const CONSENT = require('../content/validate-customer-consent.json')['validate-customer'];
const schema = require('../src/api/validate-customer/content-types/validate-customer/schema.json');
const LANGUAGES = ['en', 'es', 'it', 'fr', 'de', 'nl', 'tr', 'pt'];

test('consent and marketing copy is localized and translated in every seeded language', () => {
  assert.deepEqual(Object.keys(CONSENT).sort(), [...LANGUAGES].sort());
  for (const key of Object.keys(CONSENT.en)) {
    assert.equal(schema.attributes[key]?.pluginOptions?.i18n?.localized, true, `${key} must be localized`);
    for (const lang of LANGUAGES) {
      assert.ok(String(CONSENT[lang][key] || '').trim(), `${lang}.${key} is empty`);
      if (lang !== 'en' && !/^Marketing_Channel_(Email|Phone|Post)$/.test(key)) {
        assert.notEqual(CONSENT[lang][key], CONSENT.en[key], `${lang}.${key} is still English`);
      }
    }
  }
});
