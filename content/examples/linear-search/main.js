// Trusted reference demonstration; fixed small integer inputs.
const a = [8, 3, 5, 3];
let answer = -1;
for (let i = 0; i < a.length; i++)
  if (a[i] === 3) {
    answer = i;
    break;
  }
console.log(answer);
