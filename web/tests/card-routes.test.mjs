import assert from "node:assert/strict";
import { access } from "node:fs/promises";
import test from "node:test";

test("defines a catch-all card reading route", async () => {
  await access(new URL("../app/cards/[...slug]/page.tsx", import.meta.url));
  assert.ok(true);
});
