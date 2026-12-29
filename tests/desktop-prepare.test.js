import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, access } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { prepareDesktop } from '../scripts/prepare-desktop.mjs';

test('prepareDesktop copies only desktop runtime assets', async () => {
  const target = await mkdtemp(path.join(tmpdir(), 'rasid-desktop-'));

  await prepareDesktop({
    sourceDir: process.cwd(),
    targetDir: target
  });

  for (const name of [
    'index.html',
    'styles.css',
    'app.js',
    'clipboard.js',
    'shortcuts.js',
    'result-actions.js',
    'calculator.js',
    'results.js',
    'session.js',
    'icon.svg'
  ]) {
    await access(path.join(target, name));
  }

  await assert.rejects(access(path.join(target, 'sw.js')));
  await assert.rejects(access(path.join(target, 'manifest.webmanifest')));

   const html = await readFile(path.join(target, 'index.html'), 'utf8');

  assert.match(html, /راصد/);
  assert.doesNotMatch(html, /manifest\.webmanifest/);
  assert.doesNotMatch(html, /serviceWorker\.register/);
});
