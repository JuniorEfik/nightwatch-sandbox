import { test } from "node:test";
import assert from "node:assert/strict";
import { formatCents } from "../src/format.js";

test("formatCents renders whole dollars and cents", () => {
  assert.equal(formatCents(1999), "$19.99");
});

test("formatCents renders zero", () => {
  assert.equal(formatCents(0), "$0.00");
});
