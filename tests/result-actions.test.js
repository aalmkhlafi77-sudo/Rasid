import test from 'node:test';
import assert from 'node:assert/strict';
import { ResultStore } from '../results.js';
import {
  clearStoredResults,
  deleteSelectedResults
} from '../result-actions.js';

function filledStore(count) {
  const store = new ResultStore();

  for (let index = 1; index <= count; index += 1) {
    store.add(index, String(index));
  }

  return store;
}

test('deleteSelectedResults removes only selected results and preserves numbering when history remains', () => {
  const store = filledStore(4);

  store.toggleSelect('R2');
  store.toggleSelect('R4');

  assert.equal(deleteSelectedResults(store, 4), 2);
  assert.deepEqual(
    store.list().map((item) => item.label),
    ['R1', 'R3']
  );
  assert.equal(store.add(5, '5').label, 'R5');
});

test('deleteSelectedResults resets numbering only when results and history are both empty', () => {
  const store = filledStore(2);

  store.toggleSelect('R1');
  store.toggleSelect('R2');

  assert.equal(deleteSelectedResults(store, 0), 2);
  assert.deepEqual(store.list(), []);
  assert.equal(store.add(3, '3').label, 'R1');
});

test('clearStoredResults clears results without clearing history or current numbering', () => {
  const store = filledStore(3);

  assert.equal(clearStoredResults(store, 2), 3);
  assert.deepEqual(store.list(), []);
  assert.equal(store.add(4, '4').label, 'R4');
});
