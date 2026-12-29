import { shouldResetResultSequence } from './session.js';

function removeLabels(store, labels, historyLength) {
  for (const label of labels) {
    store.remove(label);
  }

  if (shouldResetResultSequence(store.list().length, historyLength)) {
    store.clear();
  }

  return labels.length;
}

export function deleteSelectedResults(store, historyLength) {
  const labels = store.getSelected().map((item) => item.label);

  return removeLabels(store, labels, historyLength);
}

export function clearStoredResults(store, historyLength) {
  const labels = store.list().map((item) => item.label);

  return removeLabels(store, labels, historyLength);
}
