# Trusted reference demonstration; fixed small inputs.
a = [2,5,8,12,16,23,38]
low, high, target, answer = 0, len(a)-1, 16, -1
while low <= high:
    mid = low + (high-low)//2
    if a[mid] == target:
        answer = mid
        break
    if a[mid] < target: low = mid+1
    else: high = mid-1
print(answer)
