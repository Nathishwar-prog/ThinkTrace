# Trusted reference demonstration; fixed small inputs.
a, target = [2,3,1,2,4,3], 7
if target <= 0 or any(x <= 0 for x in a): raise ValueError("positive inputs required")
left, total, best = 0, 0, len(a)+1
for right,x in enumerate(a):
    total += x
    while total >= target:
        best = min(best,right-left+1)
        total -= a[left]
        left += 1
print(0 if best > len(a) else best)
