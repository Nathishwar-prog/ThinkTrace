// Trusted reference demonstration; fixed small integer inputs.
const a = [1, 2, 3, 4, 5];
for (let l = 0, r = a.length - 1; l < r; l++, r--) [a[l], a[r]] = [a[r], a[l]];
console.log(a.join(" "));
