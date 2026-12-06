# Trusted reference demonstration; fixed small inputs.
counts = {}
for value in [4,2,4,3,2,4]:
    counts[value] = counts.get(value,0)+1
print(counts[4])
