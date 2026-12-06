// Trusted reference demonstration; fixed small integer inputs.
const a = [2, 5, 8, 12, 16, 23, 38];
let low = 0,
  high = a.length - 1,
  target = 16,
  answer = -1;
while (low <= high) {
  const mid = low + Math.floor((high - low) / 2);
  if (a[mid] === target) {
    answer = mid;
    break;
  }
  if (a[mid] < target) low = mid + 1;
  else high = mid - 1;
}
console.log(answer);
