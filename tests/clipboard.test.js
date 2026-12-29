import test from 'node:test';
import assert from 'node:assert/strict';

const originalWindowDescriptor =
  Object.getOwnPropertyDescriptor(globalThis, 'window');
const originalNavigatorDescriptor =
  Object.getOwnPropertyDescriptor(globalThis, 'navigator');

function restoreGlobal(name, descriptor) {
  if (descriptor) {
    Object.defineProperty(globalThis, name, descriptor);
    return;
  }

  delete globalThis[name];
}

function setClipboardEnvironment({ tauriReadText, browserReadText }) {
  Object.defineProperty(globalThis, 'window', {
    value: tauriReadText
      ? {
          __TAURI__: {
            clipboardManager: {
              readText: tauriReadText
            }
          }
        }
      : {},
    configurable: true
  });

  Object.defineProperty(globalThis, 'navigator', {
    value: browserReadText
      ? {
          clipboard: {
            readText: browserReadText
          }
        }
      : {},
    configurable: true
  });
}

async function importClipboardModule() {
  return import(`../clipboard.js?cache=${Date.now()}`);
}

test.afterEach(() => {
  restoreGlobal('window', originalWindowDescriptor);
  restoreGlobal('navigator', originalNavigatorDescriptor);
});

test('readClipboardText prefers Tauri clipboard manager and returns raw text', async () => {
  setClipboardEnvironment({
    tauriReadText: async () => ' 250 ',
    browserReadText: async () => {
      throw new Error('browser clipboard should not be used in Tauri');
    }
  });

  const { readClipboardText } = await importClipboardModule();

  assert.equal(await readClipboardText(), ' 250 ');
});

test('readClipboardText falls back to browser clipboard outside Tauri', async () => {
  setClipboardEnvironment({
    tauriReadText: null,
    browserReadText: async () => '125'
  });

  const { readClipboardText } = await importClipboardModule();

  assert.equal(await readClipboardText(), '125');
});
