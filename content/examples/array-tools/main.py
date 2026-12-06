a=[7,7,2,5]
first=second=None
for x in a:
    if first is None or x>first:
        second,first=first,x
    elif x!=first and (second is None or x>second): second=x
print("none" if second is None else second)
