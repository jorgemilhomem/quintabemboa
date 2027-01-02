import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('wrangler.jsonc declara os bindings de que o Worker depende', async () => {
  const raw = await readFile(new URL('../wrangler.jsonc', import.meta.url), 'utf8');
  const config = JSON.parse(raw.replace(/^\s*\/\/.*$/gm, ''));
  assert.equal(config.assets.binding, 'ASSETS');
  assert.equal(config.send_email, undefined, 'o envio é pelo Resend, não pelo binding send_email');
  assert.deepEqual(config.vars, {
    OWNER_EMAIL: 'info@quintabemboa.com',
    MAIL_FROM: 'info@quintabemboa.com',
  });
  assert.equal(config.ratelimits[0].name, 'REQUEST_LIMITER');
});

test('wrangler.jsonc não tem chaves nem segredos', async () => {
  const raw = await readFile(new URL('../wrangler.jsonc', import.meta.url), 'utf8');
  assert.doesNotMatch(raw, /re_[A-Za-z0-9_]{8,}/);
});
