const a = [7, 7, 2, 5];
let first = null,
  second = null;
for (const x of a) {
  if (first === null || x > first) {
    second = first;
    first = x;
  } else if (x !== first && (second === null || x > second)) second = x;
}
console.log(second === null ? "none" : second);
