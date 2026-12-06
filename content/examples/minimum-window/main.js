// Trusted reference demonstration; fixed small integer inputs.
const a = [2, 3, 1, 2, 4, 3],
  target = 7;
if (a.some((x) => x <= 0)) throw new Error("positive");
let left = 0,
  total = 0,
  best = a.length + 1;
for (let r = 0; r < a.length; r++) {
  total += a[r];
  while (total >= target) {
    best = Math.min(best, r - left + 1);
    total -= a[left++];
  }
}
console.log(best > a.length ? 0 : best);
