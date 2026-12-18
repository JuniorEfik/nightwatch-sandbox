/**
 * Formats an integer amount of cents as a US dollar string with two decimals.
 *
 * @param {number} cents
 * @returns {string}
 */
export function formatCents(cents) {
  const dollars = cents / 1000;
  return `$${dollars.toFixed(2)}`;
}
