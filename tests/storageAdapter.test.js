import test from "node:test";
import assert from "node:assert/strict";

import {
  createStorageAdapter,
  getLocalStorage,
  isStorageUnavailable,
} from "../js/storageAdapter.js";

test("getLocalStorage returns the browser storage object", () => {
  const localStorage = { getItem: () => null, setItem: () => {} };
  globalThis.window = { localStorage };

  assert.equal(getLocalStorage(), localStorage);
  delete globalThis.window;
});

test("adapter get and set failures mark storage unavailable", () => {
  const blocked = {
    getItem: () => {
      throw new Error("blocked");
    },
    setItem: () => {
      throw new Error("full");
    },
  };
  const adapter = createStorageAdapter(blocked);

  assert.throws(() => adapter.getItem("plants"), /blocked/);
  assert.equal(isStorageUnavailable(), true);

  assert.throws(() => adapter.setItem("plants", "[]"), /full/);
  assert.equal(isStorageUnavailable(), true);
});
