// Trusted reference demonstration; fixed small integer inputs.
const a = [2, 7, 11, 15],
  target = 9,
  seen = new Map();
let answer = "none";
for (let i = 0; i < a.length; i++) {
  if (seen.has(target - a[i])) {
    answer = `${seen.get(target - a[i])} ${i}`;
    break;
  }
  seen.set(a[i], i);
}
console.log(answer);
