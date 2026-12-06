# Trusted reference demonstration; fixed small inputs.
a, k = [2,1,5,1,3,2], 3
if not 1 <= k <= len(a): raise ValueError("invalid window")
current = sum(a[:k])
best = current
for right in range(k,len(a)):
    current += a[right]-a[right-k]
    best = max(best,current)
print(best)
