# Trusted reference demonstration; fixed small inputs.
a = [1,2,2,4]
low, high, target = 0, len(a), 2
while low < high:
    mid = low + (high-low)//2
    if a[mid] < target: low = mid+1
    else: high = mid
print(low)
