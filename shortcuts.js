const CTRL_SHORTCUTS = new Map([
  ['KeyC', 'copy'],
  ['KeyV', 'paste'],
  ['KeyZ', 'undo'],
  ['KeyY', 'redo']
]);

export function getShortcutAction(event) {
  if (!event.ctrlKey && !event.metaKey) {
    return null;
  }

  return CTRL_SHORTCUTS.get(event.code) ?? null;
}
