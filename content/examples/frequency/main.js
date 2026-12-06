// Trusted reference demonstration; fixed small integer inputs.
const counts = new Map();
for (const x of [4, 2, 4, 3, 2, 4]) counts.set(x, (counts.get(x) ?? 0) + 1);
console.log(counts.get(4));
