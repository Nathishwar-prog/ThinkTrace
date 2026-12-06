s="abcabcbb" # ASCII contract
last={}
left=best=0
for right,ch in enumerate(s):
    left=max(left,last.get(ch,-1)+1)
    best=max(best,right-left+1)
    last[ch]=right
print(best)
