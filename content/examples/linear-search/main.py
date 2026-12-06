# Trusted reference demonstration; fixed small inputs.
a = [8,3,5,3]
answer = -1
for i, value in enumerate(a):
    if value == 3:
        answer = i
        break
print(answer)
