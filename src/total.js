/**
 * Sums order line totals, given in cents, and returns the total in whole cents.
 * Lines may contain fractional cents (for example from percentage discounts).
 *
 * @param {Array<{ amountCents: number }>} lines
 * @returns {number}
 */
export function orderTotal(lines) {
  const sum = lines.reduce((sum, line) => sum + line.amountCents, 0);
  return Math.round(sum);
}
