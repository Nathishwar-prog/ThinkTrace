// Trusted reference demonstration; fixed small integer inputs.
const a = [2, 1, 5, 1, 3, 2],
  k = 3;
if (k < 1 || k > a.length) throw new Error("window");
let current = 0;
for (let i = 0; i < k; i++) current += a[i];
let best = current;
for (let r = k; r < a.length; r++) {
  current += a[r] - a[r - k];
  best = Math.max(best, current);
}
console.log(best);
