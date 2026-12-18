/**
 * Sums order line totals, given in cents, and returns the total in whole cents.
 * Lines may contain fractional cents (for example from percentage discounts).
 *
 * @param {Array<{ amountCents: number }>} lines
 * @returns {number}
 */
export function orderTotal(lines) {
  return lines
    .map((line) => Math.round(line.amountCents))
    .reduce((sum, value) => sum + value, 0);
}
