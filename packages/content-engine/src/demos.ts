export function windowSteps(a: number[], k: number) {
  if (!Number.isInteger(k) || k < 1 || k > a.length)
    throw new Error("Invalid window size");
  let sum = a.slice(0, k).reduce((s, x) => s + x, 0);
  const steps = [
    {
      left: 0,
      right: k - 1,
      sum,
      outgoing: null as number | null,
      incoming: null as number | null,
    },
  ];
  for (let r = k; r < a.length; r++) {
    sum += a[r] - a[r - k];
    steps.push({
      left: r - k + 1,
      right: r,
      sum,
      outgoing: a[r - k],
      incoming: a[r],
    });
  }
  return steps;
}
export function pairSteps(a: number[], target: number) {
  if (a.some((x, i) => i > 0 && x < a[i - 1]))
    throw new Error("Sorted input required");
  const out: { left: number; right: number; sum: number; reason: string }[] =
    [];
  let l = 0,
    r = a.length - 1;
  while (l < r) {
    const sum = a[l] + a[r];
    out.push({
      left: l,
      right: r,
      sum,
      reason:
        sum === target
          ? "Pair found"
          : sum < target
            ? "Sum too small: move left pointer right"
            : "Sum too large: move right pointer left",
    });
    if (sum === target) break;
    if (sum < target) l++;
    else r--;
  }
  return out;
}
