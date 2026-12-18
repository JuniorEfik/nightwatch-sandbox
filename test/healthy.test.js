import { test } from "node:test";
import assert from "node:assert/strict";
import { orderTotal } from "../src/total.js";

test("orderTotal sums whole-cent lines", () => {
  assert.equal(orderTotal([{ amountCents: 500 }, { amountCents: 250 }]), 750);
});
