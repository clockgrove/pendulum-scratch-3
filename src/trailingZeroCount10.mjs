/** How many trailing zero digits the integer `n` has in decimal; 0 has one, and the sign is ignored. Throws a RangeError for a non-integer. */
export function trailingZeroCount10(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("trailingZeroCount10: n must be an integer");
  }
  let x = Math.abs(n);
  if (x === 0) {
    return 1;
  }
  let count = 0;
  while (x % 10 === 0) {
    count += 1;
    x /= 10;
  }
  return count;
}
