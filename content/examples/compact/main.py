# Trusted reference demonstration; fixed small inputs.
a=[1,1,2,2,3]
w=0
for x in a:
    if w==0 or a[w-1]!=x:
        a[w]=x
        w+=1
a=a[:w]
print(*a)
