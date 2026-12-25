# Which face goes with which line. python tools/moods.py list <script.js>  prints the script with every Ami/Juni line numbered;
# python tools/moods.py set <script.js> <file of "number mood" pairs>  writes them in ("-" is the plain face).
import re,sys
P=re.compile(r'^(\[[^\]]+\] )?(ami|juni)(\.\w+)?(: .*)$')
def main(cmd,f,m=None):
    s=open(f,encoding='utf8',newline='').read(); nl='\r\n' if '\r\n' in s else '\n'; L=s.split(nl); n=0; o=[]; M={}
    if m:
        t=open(m,encoding='utf8').read().split(); M={int(a):b for a,b in zip(t[::2],t[1::2])}
    for l in L:
        q=P.match(l)
        if q:
            n+=1
            if n in M: l=(q[1] or '')+q[2]+('' if M[n]=='-' else '.'+M[n])+q[4]
            o.append(l if m else f'{n} {l}')
        elif m or not re.match(r'^(\[[^\]]+\] )?> |^$|^= |^import|^export|^`;',l): o.append(l)
    if m: open(f,'w',encoding='utf8',newline='').write(nl.join(o)); print(f,len(M),'of',n)
    else: sys.stdout.reconfigure(encoding='utf8'); print('\n'.join(o))
main(*sys.argv[1:])
