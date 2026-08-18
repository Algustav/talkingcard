import assert from "node:assert/strict";
import test from "node:test";

import { loadCards, listCategories } from "../app/lib/cards.js";

test("loads every repository card with a stable path slug", () => {
  const cards = loadCards();
  assert.ok(cards.length >= 18);
  assert.equal(new Set(cards.map((card) => card.slug)).size, cards.length);
  assert.ok(cards.some((card) => card.slug === "homer-epic/10-共同文化"));
});

test("derives categories directly from card metadata", () => {
  assert.ok(listCategories(loadCards()).includes("社会观察"));
});
