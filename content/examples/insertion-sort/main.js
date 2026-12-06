// Trusted reference demonstration; fixed small integer inputs.
const a = [2, 5, 3, 1];
for (let i = 1; i < a.length; i++) {
  const key = a[i];
  let j = i - 1;
  while (j >= 0 && a[j] > key) {
    a[j + 1] = a[j];
    j--;
  }
  a[j + 1] = key;
}
console.log(a.join(" "));
