const s = "level";
let l = 0,
  r = s.length - 1,
  ok = true;
while (l < r) {
  if (s[l] !== s[r]) {
    ok = false;
    break;
  }
  l++;
  r--;
}
console.log(ok ? 1 : 0);
