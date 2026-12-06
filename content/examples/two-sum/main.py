# Trusted reference demonstration; fixed small inputs.
a,target = [2,7,11,15],9
seen = {}
for i,x in enumerate(a):
    if target-x in seen:
        print(seen[target-x],i)
        break
    seen[x] = i
else: print("none")
