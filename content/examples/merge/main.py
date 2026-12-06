# Trusted reference demonstration; fixed small inputs.
left,right=[1,4,6],[2,3,7]
a=[]
i=j=0
while i<len(left) and j<len(right):
    if left[i]<=right[j]:
        a.append(left[i]);i+=1
    else:
        a.append(right[j]);j+=1
a.extend(left[i:]);a.extend(right[j:])
print(*a)
