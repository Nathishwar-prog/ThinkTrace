// Trusted reference demonstration; fixed small integer inputs.
const a = [1, 2, 2, 4];
let low = 0,
  high = a.length,
  target = 2;
while (low < high) {
  const mid = low + Math.floor((high - low) / 2);
  if (a[mid] < target) low = mid + 1;
  else high = mid;
}
console.log(low);
