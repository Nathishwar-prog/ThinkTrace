# Trusted reference demonstration; fixed small inputs.
a = [4,4,7,2,2]
counts = {}
for x in a: counts[x] = counts.get(x,0)+1
for x in a:
    if counts[x] == 1:
        print(x)
        break
else: print("none")
