import sys; sys.path.insert(0,'D:/_work/Hightale/tools')
from dolls import *
JH=['#2b0f10','#5a2214','#8c3a1c','#b5512a','#d4743c','#f0a05c']; AH=['#0d0a10','#1a1218','#2a1b20','#3d2829','#563a36','#7a564a']
JS=['#271920','#6b3422','#9c5a38','#c07f52','#d99e6e','#efc08f']; AS=['#271920','#9a4b3e','#c98560','#e6ac80','#f6d0a4','#fde6cb']
def cloth(p,a,c=None):
    f=S+p+'/'+a+'.png'; g=S+p+'/'+a+'/'+(c or '')+'.png'
    return Image.open(f if os.path.exists(f) else g).convert('RGBA') if os.path.exists(f) or os.path.exists(g) else None
miss=set()
def cell(im,c,r): return im.crop((c*64,r*64,c*64+64,r*64+64))
def widen(c,k):
    o=c.copy()
    for y in range(35,62):
        t=2 if 37<=y<=56 else 1
        if y>56: t=1
        L=c.crop((0,y,31,y+1)); M=c.crop((31,y,33,y+1)); R=c.crop((33,y,64,y+1)); row=Image.new('RGBA',(64,1))
        row.paste(L,(-t,0)); row.paste(R,(33+t,0)); row.paste(M.resize((2+2*t,1),0),(31-t,0)); o.paste(row,(0,y))
    return o
EYE={(0x2b,0x3d,0x4f):1}
def brown(im):
    q=im.load()
    for y in range(im.height):
        for x in range(im.width):
            r,g,b,a=q[x,y]
            if a and b>r+12: 
                l=(r+g+b)/3; q[x,y]=((58,32,22) if l<75 else (110,64,36) if l<125 else (70,38,28) if g>150 and r<120 else (176,120,74))+(a,)
    return im
def doll(who,anim,col,row,face='neutral'):
    sk,hc,hr=(JS,JH,'curly_long') if who=='j' else (AS,AH,'xlong_wavy')
    c=Image.new('RGBA',(64,64)); body=Image.new('RGBA',(64,64))
    def put(t,im,n):
        if im is None: miss.add((who,anim,n)); return
        t.alpha_composite(cell(im,min(col,im.width//64-1),min(row,im.height//64-1)))
    bg=load(f'hair/{hr}/adult/bg',anim)
    if bg: put(c,ramp(bg,HAIR,hc),'hairbg')
    put(body,ramp(load('body/bodies/female',anim),SKIN,sk),'body')
    if who=='j':
        im=load('torso/clothes/longsleeve/longsleeve2_scoop/female',anim); put(body,im and recol(im,['#4a3a30','#9c8468','#cdb795','#e9dabb','#faf1da']),'shirt')
        im=cloth('torso/aprons/overalls/female',anim,'forest'); put(body,im and recol(im,['#16200f','#2a3a1e','#3f5630','#567040','#6d8a50']),'overalls')
        body=widen(body,1.17)
    else:
        im=load('legs/skirts/belle/thin',anim) or load('legs/skirts/plain/thin',anim); put(body,im and recol(im,['#1c0a14','#4a1020','#6f1a2a','#8f2838','#b54550']),'skirt')
        im=cloth('dress/bodice/female',anim,'maroon') or recol(load('torso/clothes/sleeveless/sleeveless2_scoop/female',anim) or load('torso/clothes/sleeveless/tanktop/female',anim),['#281820','#400b1f','#682121','#832121','#ae424a']); put(body,im,'bodice')
    c.alpha_composite(body); head=Image.new('RGBA',(64,64)); H=load('head/heads/human/female',anim); put(head,H and ramp(H,SKIN,sk),'head'); hb=head.getbbox() or (22,10,42,34)
    F=load(f'head/faces/female/{face}',anim); put(head,F and brown(ramp(F,SKIN,sk)),'face'); c.alpha_composite(head)
    fg=load(f"hair/{'wavy' if who=='a' else hr}/adult/fg",anim) or load(f'hair/{hr}/adult',anim); put(c,fg and ramp(fg,HAIR,hc),'hair')
    x0,y0,x1,y1=hb; d=ImageDraw.Draw(c); px=lambda x,y,k:d.point((x,y),fill=k)
    if row!=0:
        if who=='a':
            for x in range(x0+6,x1-6): px(x,y1-1,'#120c14')
            for (x,y) in ((x1-3,y0+4),(x1-6,y0+1),(x1-1,y0+8)):
                for dx,dy in((0,-1),(-1,0),(1,0),(0,1)): px(x+dx,y+dy,'#f59ab0')
                px(x,y,'#ffe08a')
        else:
            x,y=(x1-5,y0+2)
            for dx,dy in((0,-1),(-1,0),(1,0),(0,1)): px(x+dx,y+dy,'#fff3f3')
            px(x,y,'#f3b04a'); px(x+2,y+1,'#6da04b')
            by=y1+5
            if row==2:
                d.rectangle((28,by,29,by+1),fill='#e0a92c'); d.rectangle((34,by+1,35,by+2),fill='#b8402a')
            else: d.rectangle((32 if row==3 else 30,by,33 if row==3 else 31,by+1),fill='#e0a92c')
    return c
if __name__=='__main__':
    shots=[('idle',0,2,'happy'),('idle',0,3,'happy'),('spellcast',4,2,'neutral'),('slash',3,3,'anger'),('walk',2,3,'neutral'),('emote',1,2,'happy'),('hurt',2,0,'neutral')]
    W=1080; o=Image.new('RGB',(W,1900),'#3f5a3a'); d=ImageDraw.Draw(o); f=ImageFont.truetype('C:/Windows/Fonts/segoeuib.ttf',44); g=ImageFont.truetype('C:/Windows/Fonts/segoeui.ttf',28)
    d.text((40,30),'Juni and Ami, first try (free art)',font=f,fill='white')
    for w,x in(('j',90),('a',520)):
        c=doll(w,'idle',0,2,'neutral').crop((9,6,55,63)).resize((460,570),0); o.paste(c,(x,110),c)
    a=doll('j','idle',0,3,'happy');b=doll('a','idle',0,1,'happy')
    for i,(n,col,row,fc) in enumerate(shots[1:]):
        for r,w in enumerate('ja'):
            rr={3:1}.get(row,row) if w=='a' else row
            c=doll(w,n,col,rr,fc).resize((320,320),0); o.paste(c,(int(i*172)-60+10,730+r*330),c)
        d.text((i*172+40,1400),n,font=g,fill='white')
    for k,(w,im) in enumerate((('j',a),('a',b))):
        c=im.resize((448,448),0); o.paste(c,(230+k*170,1450),c)
    o.save('D:/_work/Hightale/shots/juni-ami-first.png'); print(miss)
