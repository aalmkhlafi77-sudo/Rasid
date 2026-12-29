export async function readClipboardText() {
  const tauriClipboard =
    globalThis.window?.__TAURI__?.clipboardManager;

  if (tauriClipboard?.readText) {
    return tauriClipboard.readText();
  }

  return globalThis.navigator.clipboard.readText();
}
