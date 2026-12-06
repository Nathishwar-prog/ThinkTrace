# Trusted reference demonstration; fixed small inputs.
a, target = [1,2,4,7,11], 9
left,right = 0,len(a)-1
while left < right:
    total = a[left]+a[right]
    if total == target:
        print(left,right)
        break
    if total < target: left += 1
    else: right -= 1
else: print("none")
