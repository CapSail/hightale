# print scenes by name: python tools/sc.py name1,name2
import glob,re,sys
S={}
for f in sorted(glob.glob('game/adventures/*/script*.js')):
    cur=None
    for l in open(f,encoding='utf8'):
        l=l.rstrip()
        if l.startswith('# '): cur=l[2:].strip(); S[cur]=[f.split('adventures')[1][1:4]]
        elif cur and l.strip(): S[cur].append(l)
if len(sys.argv)<2: print(' '.join(S))
else:
    for n in sys.argv[1].split(','): print('#',n,*S.get(n,['MISSING']),sep='\n'); print()
