// Trusted reference demonstration; fixed small integer inputs.
const a = [1, 1, 2, 2, 3];
let w = 0;
for (const x of a) if (w === 0 || a[w - 1] !== x) a[w++] = x;
a.length = w;
console.log(a.join(" "));
