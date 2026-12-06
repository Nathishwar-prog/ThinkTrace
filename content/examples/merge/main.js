// Trusted reference demonstration; fixed small integer inputs.
const l = [1, 4, 6],
  r = [2, 3, 7],
  a = [];
let i = 0,
  j = 0;
while (i < l.length && j < r.length) a.push(l[i] <= r[j] ? l[i++] : r[j++]);
while (i < l.length) a.push(l[i++]);
while (j < r.length) a.push(r[j++]);
console.log(a.join(" "));
