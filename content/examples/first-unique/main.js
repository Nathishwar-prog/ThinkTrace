// Trusted reference demonstration; fixed small integer inputs.
const a = [4, 4, 7, 2, 2],
  c = new Map();
for (const x of a) c.set(x, (c.get(x) ?? 0) + 1);
const answer = a.find((x) => c.get(x) === 1);
console.log(answer === undefined ? "none" : answer);
