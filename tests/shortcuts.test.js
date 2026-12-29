import test from 'node:test';
import assert from 'node:assert/strict';

import { getShortcutAction } from '../shortcuts.js';

const event = (overrides = {}) => ({
  key: '',
  code: '',
  ctrlKey: false,
  metaKey: false,
  ...overrides
});

test('Ctrl shortcuts use physical key codes with non-Latin keyboard layouts', () => {
  assert.equal(
    getShortcutAction(event({ ctrlKey: true, code: 'KeyV', key: 'ر' })),
    'paste'
  );
  assert.equal(
    getShortcutAction(event({ ctrlKey: true, code: 'KeyC', key: 'ؤ' })),
    'copy'
  );
  assert.equal(
    getShortcutAction(event({ ctrlKey: true, code: 'KeyZ', key: 'ئ' })),
    'undo'
  );
  assert.equal(
    getShortcutAction(event({ ctrlKey: true, code: 'KeyY', key: 'غ' })),
    'redo'
  );
});

test('plain keys and unrelated Ctrl keys are not treated as Rasid shortcuts', () => {
  assert.equal(
    getShortcutAction(event({ code: 'KeyV', key: 'ر' })),
    null
  );
  assert.equal(
    getShortcutAction(event({ ctrlKey: true, code: 'KeyA', key: 'ش' })),
    null
  );
});
