// Trusted reference demonstration; fixed small integer inputs.
const a = [-8, -2];
if (!a.length) throw new Error("nonempty");
let best = a[0];
for (const x of a) if (x > best) best = x;
console.log(best);
