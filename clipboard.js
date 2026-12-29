export async function readClipboardText() {
  const tauriClipboard =
    globalThis.window?.__TAURI__?.clipboardManager;

  if (tauriClipboard?.readText) {
    return tauriClipboard.readText();
  }

  return globalThis.navigator.clipboard.readText();
}

export async function writeClipboardText(value) {
  const tauriClipboard = globalThis.window?.__TAURI__?.clipboardManager;
  if (tauriClipboard?.writeText) {
    return tauriClipboard.writeText(String(value));
  }
  return globalThis.navigator.clipboard.writeText(String(value));
}
