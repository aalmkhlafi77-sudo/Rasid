import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import * as session from '../session.js';

test('result sequence restarts only when results and history are both empty', () => {
  const shouldReset = session.shouldResetResultSequence;

  assert.equal(
    typeof shouldReset,
    'function',
    'shouldResetResultSequence must be exported'
  );

  assert.equal(shouldReset(0, 0), true);
  assert.equal(shouldReset(0, 3), false);
  assert.equal(shouldReset(3, 0), false);
  assert.equal(shouldReset(2, 4), false);
});

test('calculator keypad uses conventional left-to-right button order', async () => {
  const css = await readFile(
    new URL('../styles.css', import.meta.url),
    'utf8'
  );

  assert.match(
    css,
    /\.keypad\s*\{[^}]*\bdirection\s*:\s*ltr\s*;/s
  );
});