# Trusted reference demonstration; fixed small inputs.
a=[3,1,2]
for end in range(len(a)-1,0,-1):
    swapped=False
    for j in range(end):
        if a[j]>a[j+1]:
            a[j],a[j+1]=a[j+1],a[j]
            swapped=True
    if not swapped: break
print(*a)
