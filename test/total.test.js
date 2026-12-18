import { test } from "node:test";
import assert from "node:assert/strict";
import { orderTotal } from "../src/total.js";

test("orderTotal rounds once after summing fractional cents", () => {
  const lines = [{ amountCents: 31.5 }, { amountCents: 31.5 }, { amountCents: 31.5 }];
  assert.equal(orderTotal(lines), 95);
});

test("empty cart totals to zero", () => {
  assert.equal(orderTotal([]), 0);
});
