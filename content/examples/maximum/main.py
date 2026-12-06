# Trusted reference demonstration; fixed small inputs.
a = [-8, -2]
if not a: raise ValueError("nonempty input required")
best = a[0]
for x in a[1:]:
    if x > best: best = x
print(best)
