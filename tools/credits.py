# Bakes the art again while noting every source file opened, then writes who made each one to game/CREDITS.md.
import runpy,csv,re,os,json,sys
from PIL import Image
R='D:/_work/Hightale/'; used=set(); o=Image.open
def spy(f,*a,**k):
    if isinstance(f,str): used.add(os.path.normpath(f).replace('\\','/'))
    return o(f,*a,**k)
Image.open=spy; os.chdir(R+'tools')
for t in('heroes.py','creatures.py','world.py'): runpy.run_path(R+'tools/'+t,run_name='__main__')
json.dump(sorted(used),open(R+'shots/used.json','w'))
rel=[u.split('/vendor/',1)[1] for u in used if '/vendor/' in u]
rows=list(csv.DictReader(open(R+'vendor/lpc/CREDITS.csv',encoding='utf8')))
print(rows[0].keys()); by={}
for r in rows: by[r['filename'].lower().removesuffix('.png')]=r
A,U,L,miss=set(),set(),set(),[]
for f in rel:
    if not f.startswith('lpc/spritesheets/'): continue
    k=f[len('lpc/spritesheets/'):].lower().removesuffix('.png'); q=k; r=None
    while q and not r: r=by.get(q) or next((v for n,v in by.items() if n.startswith(q+'/')),None); q=q.rpartition('/')[0]
    if not r: miss.append(k); continue
    A|={x.strip() for x in r['authors'].split(',')}; U|={x.strip() for x in re.split(r'[,\s]+',r['urls']) if x.startswith('http')}; L|={x.strip() for x in r['licenses'].split(',')}
json.dump(dict(a=sorted(A),u=sorted(U),l=sorted(L),miss=miss,other=sorted(x for x in rel if not x.startswith('lpc/'))),open(R+'shots/cred.json','w'),indent=1)
