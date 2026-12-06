const s = "abcabcbb",
  last = new Map();
let left = 0,
  best = 0;
for (let r = 0; r < s.length; r++) {
  const c = s[r];
  left = Math.max(left, (last.get(c) ?? -1) + 1);
  best = Math.max(best, r - left + 1);
  last.set(c, r);
}
console.log(best);
