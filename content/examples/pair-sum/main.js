// Trusted reference demonstration; fixed small integer inputs.
const a = [1, 2, 4, 7, 11],
  target = 9;
let l = 0,
  r = a.length - 1;
while (l < r) {
  const s = a[l] + a[r];
  if (s === target) break;
  if (s < target) l++;
  else r--;
}
console.log(l < r ? `${l} ${r}` : "none");
