/** Whether the positive integer `n` equals the sum of its proper divisors. Throws a RangeError unless `n` is a positive integer. */
export function isPerfectNumber(n) {
  if (!Number.isInteger(n) || n < 1) {
    throw new RangeError("isPerfectNumber: n must be a positive integer");
  }
  if (n === 1) {
    return false;
  }
  let sum = 1;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) {
      sum += i;
      const pair = n / i;
      if (pair !== i) {
        sum += pair;
      }
    }
  }
  return sum === n;
}
