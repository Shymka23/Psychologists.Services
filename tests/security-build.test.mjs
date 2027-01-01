import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

test('Gemini server key is never embedded in the client bundle', () => {
  const dist = process.env.TEST_DIST_DIR || 'dist';
  const config = readFileSync('vite.config.ts', 'utf8');
  assert.doesNotMatch(config, /GEMINI_API_KEY|process\.env\.API_KEY/);
  const scripts = readdirSync(join(dist, 'assets')).filter((name) => name.endsWith('.js'));
  assert.ok(scripts.length > 0, 'production JavaScript should exist');
  for (const script of scripts) {
    const code = readFileSync(join(dist, 'assets', script), 'utf8');
    assert.doesNotMatch(code, /security-build-sentinel-never-a-real-token/);
  }
});
