import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('wrangler.jsonc declara os bindings de que o Worker depende', async () => {
  const raw = await readFile(new URL('../wrangler.jsonc', import.meta.url), 'utf8');
  const config = JSON.parse(raw.replace(/^\s*\/\/.*$/gm, ''));
  assert.equal(config.assets.binding, 'ASSETS');
  assert.deepEqual(config.send_email, [{ name: 'EMAIL' }]);
  assert.equal(config.ratelimits[0].name, 'REQUEST_LIMITER');
});
