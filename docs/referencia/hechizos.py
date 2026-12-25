# Receta de referencia de hechizos.png: seis hechizos en sus cuatro rangos (r = 0 a 3). Se porta a src/dibujo/hechizos.ts.
# Uso: python3 hechizos.py <carpeta de superpowers-asset-packs>   (necesita pillow y numpy)
from PIL import Image, ImageDraw
import numpy as np, math, random, sys
B=sys.argv[1].rstrip('/')+'/rpg-battle-system/'
def H(h,a=255): return tuple(int(h[i:i+2],16) for i in (1,3,5))+(a,)
def limpio(im):
    A=np.array(im.convert('RGBA')); A[A[...,3]<128]=0; A[A[...,3]>=128,3]=255; return Image.fromarray(A)
def mitad(im):
    A=np.array(im).astype(int); h,w=A.shape[0]//2*2,A.shape[1]//2*2; O=np.zeros((h//2,w//2,4),np.uint8)
    for y in range(h//2):
        for x in range(w//2):
            v=[tuple(p) for p in A[y*2:y*2+2,x*2:x*2+2].reshape(-1,4) if p[3]]
            if len(v)<2: continue
            o=[p for p in v if sum(p[:3])<60]; O[y,x]=o[0] if len(o)>1 else max(v,key=[p for p in v].count) if not [p for p in v if p not in o] else max([p for p in v if p not in o],key=v.count)
    return Image.fromarray(O)
def epx(im):   # Scale2x: duplica el tamaño redondeando las diagonales
    A=np.array(im); P=np.pad(A,((1,1),(1,1),(0,0)),'edge'); C=P[1:-1,1:-1]; N,S,W,E=P[:-2,1:-1],P[2:,1:-1],P[1:-1,:-2],P[1:-1,2:]
    q=lambda a,b:(a==b).all(-1)[...,None]; O=np.zeros((A.shape[0]*2,A.shape[1]*2,4),np.uint8)
    O[0::2,0::2]=np.where(q(W,N)&~q(W,S)&~q(N,E),N,C); O[0::2,1::2]=np.where(q(N,E)&~q(N,W)&~q(E,S),E,C); O[1::2,0::2]=np.where(q(S,W)&~q(S,E)&~q(W,N),W,C); O[1::2,1::2]=np.where(q(E,S)&~q(E,N)&~q(S,W),S,C); return Image.fromarray(O)
# --- dibujo de efectos
def nuevo(w,h): return Image.new('RGBA',(w,h))
def aro(im,cx,cy,r,c,g=1,achat=1,cortes=0,fase=0):
    px=im.load(); n=int(r*8)
    for i in range(n):
        a=i/n*6.2832
        if cortes and (a*cortes/6.2832+fase)%1>.62: continue
        for q in range(g):
            x=int(round(cx+(r-q)*math.cos(a))); y=int(round(cy+(r-q)*achat*math.sin(a)))
            if 0<=x<im.width and 0<=y<im.height: px[x,y]=H(c) if isinstance(c,str) else c
def brillo(im,cx,cy,r,c,pasos=4,achat=1,a0=36):
    for i in range(pasos):
        k=nuevo(*im.size); R=r*(1-i/pasos*.75); ImageDraw.Draw(k).ellipse((cx-R,cy-R*achat,cx+R,cy+R*achat),fill=H(c,a0)); im.alpha_composite(k)
def pegar(im,o,cx,cy): 
    x,y=int(cx-o.width/2),int(cy-o.height/2); im.alpha_composite(o.crop((max(0,-x),max(0,-y),o.width,o.height)),(max(0,x),max(0,y)))
def chispas(im,cx,cy,r0,r1,n,cols,R,g=1):
    d=ImageDraw.Draw(im)
    for _ in range(n):
        a=R.random()*6.283; r=R.uniform(r0,r1); x,y=cx+r*math.cos(a),cy+r*math.sin(a); k=R.choice([0,g,g]); d.rectangle((x,y,x+k,y+k),fill=H(R.choice(cols)))
def poli(im,p,rampa,borde='#0d0b1a'):   # polígono con sombra, base y luz
    d=ImageDraw.Draw(im)
    if borde: d.polygon(p,fill=H(borde)); d.line(list(p)+[p[0]],fill=H(borde),width=3)
    d.polygon(p,fill=H(rampa[1])); cx=sum(a for a,_ in p)/len(p); cy=sum(b for _,b in p)/len(p)
    d.polygon([p[0],(cx,cy)]+[p[-1]],fill=H(rampa[2])); d.polygon([p[len(p)//2],(cx,cy),p[1]],fill=H(rampa[0]))
def cristal(im,x,y,l,ang,w=None,rampa=('#2f8fd0','#8fe6fb','#ffffff')):
    w=w or l*.22; c,s=math.cos(ang),math.sin(ang); f=lambda u,v:(x+u*c-v*s,y+u*s+v*c); poli(im,[f(l,0),f(l*.55,w),f(-l*.12,w*.6),f(-l*.12,-w*.6),f(l*.55,-w)],rampa)
def rayo(im,a,b,R,g,cols,ramas=0,desvio=.16):
    n=max(3,int(math.dist(a,b)/16)); p=[a]; nx,ny=-(b[1]-a[1]),b[0]-a[0]
    for i in range(1,n): t=i/n; k=R.uniform(-desvio,desvio)*(1 if n<8 else .55); p.append((a[0]+(b[0]-a[0])*t+nx*k,a[1]+(b[1]-a[1])*t+ny*k))
    p.append(b); d=ImageDraw.Draw(im)
    for c,w in zip(cols,(g+4,g+1,max(1,g-2))): d.line(p,fill=H(c),width=w,joint='curve')
    for _ in range(ramas): q=R.choice(p[1:-1]); an=math.atan2(b[1]-a[1],b[0]-a[0])+R.choice([-1,1])*R.uniform(.5,1); L=R.uniform(18,34); rayo(im,q,(q[0]+L*math.cos(an),q[1]+L*math.sin(an)),R,max(1,g-3),cols)
    return p
def runas(im,cx,cy,r,c,n,achat=1):
    d=ImageDraw.Draw(im); G=[[(0,0),(0,4),(3,4)],[(0,4),(2,0),(4,4)],[(0,0),(4,0),(2,4)],[(0,2),(4,2)],[(2,0),(2,4),(4,2)],[(0,0),(4,4)]]
    for i in range(n): a=i/n*6.283; x,y=cx+r*math.cos(a)-2,cy+r*achat*math.sin(a)-2; d.line([(x+u,y+v) for u,v in G[i%6]],fill=H(c))
FUEGO=['#ffd766','#ff8a30','#e0402a','#fff3b8']; HIELO=['#73eff7','#ffffff','#4aa8e8']; RAYO=['#fff3b8','#ffffff','#73c4ff']; LUZ=['#ffffff','#fff3b8','#ffc94d']; SOM=['#d25cf0','#ff7ad9','#6a2fb0','#ffffff']
fx=lambda n,w,i: limpio(Image.open(B+f'fx/{n}.png').crop((i*w,0,i*w+w,999)).crop((0,0,w,Image.open(B+f'fx/{n}.png').height)))
def orbe_fuego(r):
    R=random.Random(r); im=nuevo([90,130,170,250][r],[60,80,110,170][r]); w,h=im.size; cy=h/2
    bola=fx('9',79,1); 
    if r==0: b=mitad(bola); brillo(im,w*.6,cy,17,'#ff8a30'); pegar(im,b,w*.52,cy); chispas(im,w*.25,cy,2,14,6,FUEGO,R)
    if r==1: brillo(im,w*.6,cy,30,'#ff8a30'); pegar(im,bola,w*.52,cy); chispas(im,w*.22,cy,2,22,12,FUEGO,R)
    if r==2:
        brillo(im,w*.62,cy,48,'#ff7a28')
        for dy in (-22,22): pegar(im,mitad(bola),w*.36,cy+dy)
        pegar(im,bola,w*.55,cy); pegar(im,mitad(bola),w*.84,cy); aro(im,w*.66,cy,44,'#ffc94d',2,1,7); aro(im,w*.66,cy,50,'#ff8a30',1,1,11,.4); chispas(im,w*.2,cy,4,34,22,FUEGO,R)
    if r==3:
        brillo(im,w*.6,cy,82,'#ff6a20',5); big=epx(bola); 
        for a in (0,1,2,3,4): q=a*1.2566+.3; pegar(im,mitad(bola),w*.6+72*math.cos(q),cy+62*math.sin(q))
        pegar(im,big,w*.48,cy); aro(im,w*.6,cy,60,'#ffc94d',2,1,0); aro(im,w*.6,cy,54,'#ff8a30',1,1,12); runas(im,w*.6,cy,66,'#fff3b8',16); chispas(im,w*.18,cy,4,46,46,FUEGO,R,2)
    return im
def nova_hielo(r):
    R=random.Random(r+9); T=[64,130,176,250][r]; im=nuevo(T,T); cx=cy=T/2; a=fx('1-b',112,3); b=fx('1-b',112,4)
    brillo(im,cx,cy,T*.45,'#4aa8e8',4)
    if r==0: pegar(im,mitad(a),cx,cy)
    if r==1:
        for i in range(6): q=i*1.047; cristal(im,cx+22*math.cos(q),cy+22*math.sin(q),20,q)
        pegar(im,b,cx,cy)
    if r==2:
        for i in range(10): q=i*.628+.2; cristal(im,cx+38*math.cos(q),cy+38*math.sin(q),36 if i%2 else 26,q)
        pegar(im,b,cx,cy); aro(im,cx,cy,82,'#73eff7',2,1,14); chispas(im,cx,cy,50,84,26,HIELO,R)
    if r==3:
        aro(im,cx,cy,120,'#ffffff',2); aro(im,cx,cy,114,'#4aa8e8',2,1,24); runas(im,cx,cy,106,'#d6f6ff',22)
        for i in range(16): q=i*.3927; cristal(im,cx+56*math.cos(q),cy+56*math.sin(q),46 if i%2 else 30,q)
        pegar(im,b,cx,cy)
        for i in range(8): q=i*.785+.39; cristal(im,cx+10*math.cos(q),cy+10*math.sin(q),24,q)
        chispas(im,cx,cy,60,118,60,HIELO,R,2)
    return im
def haz_rayo(r,largo=None):
    R=random.Random(r+4); L=largo or [80,130,190,250][r]; im=nuevo(L,[36,56,84,130][r]); cy=im.height/2; C=['#3a6fe0','#73c4ff','#ffffff']
    if r==0: rayo(im,(4,cy),(L-6,cy),R,3,C)
    if r==1: rayo(im,(4,cy),(L-10,cy),R,5,C,3); aro(im,L-14,cy,9,'#ffffff',2)
    if r==2:
        brillo(im,L/2,cy,L*.5,'#3a6fe0',2,.22); rayo(im,(4,cy-8),(L-16,cy),R,5,C,2); rayo(im,(4,cy+8),(L-16,cy),R,6,C,4); pegar(im,mitad(fx('2',140,1)),L-26,cy); chispas(im,L-24,cy,8,34,18,RAYO,R)
    if r==3:
        for c,w,a in (('#3a6fe0',46,70),('#5a94f5',34,110),('#73c4ff',22,170),('#d6f0ff',13,255),('#ffffff',7,255)): k=nuevo(*im.size); ImageDraw.Draw(k).rounded_rectangle((8,cy-w/2,L-30,cy+w/2),w//2,fill=H(c,a)); im.alpha_composite(k)
        for s in (-1,1): rayo(im,(6,cy+s*18),(L-26,cy+s*12),R,4,C,4)
        for x in (52,104,156): aro(im,x,cy,26,'#d6f0ff',1,1.5)
        pegar(im,fx('2',140,1),L-44,cy-4); chispas(im,L-40,cy,12,56,40,RAYO,R,2)
    return im
def huella_tierra(r):
    R=random.Random(r+2); T=[66,112,156,220][r]; im=nuevo(T,T); c=T/2; d=ImageDraw.Draw(im); q=c-[4,6,8,10][r]; s=(lambda q:q.crop(q.getbbox()))(fx('8-b' if r<3 else '8',193,9)); m=mitad(s); mm=mitad(m)
    for k,a in ((1,60),(.8,60),(.5,70)): e=nuevo(T,T); ImageDraw.Draw(e).ellipse((c-q*k,c-q*k,c+q*k,c+q*k),fill=H('#1a0d14',a)); im.alpha_composite(e)
    for k in range([6,9,12,16][r]):
        a=k*6.283/[6,9,12,16][r]+R.uniform(-.15,.15); l=q*R.uniform(.8,.98); p=[(c,c),(c+l*.5*math.cos(a+.16),c+l*.5*math.sin(a+.16)),(c+l*math.cos(a),c+l*math.sin(a))]; d.line(p,fill=H('#2a1420'),width=2+(r>1))
        if r>1: d.line(p,fill=H('#ff8a30' if r==3 else '#8f5030'))
    n,pz,dist=[(3,mm,.42),(5,mm,.62),(6,m,.62),(9,m,.68)][r]
    for k in sorted(range(n),key=lambda k:math.sin(k*6.283/n-1.2)): a=k*6.283/n-1.2; pegar(im,pz if k%2 or r<2 else pz.transpose(0),c+q*dist*math.cos(a),c+q*dist*math.sin(a)-2)
    if r==1: pegar(im,m,c,c-3)
    if r==3: pegar(im,s,c,c-8)
    if r>=1: aro(im,c,c,q,['','#c98f5a','#f0c48a','#ffc94d'][r],1+(r>1),1,[0,12,16,0][r])
    if r==3: aro(im,c,c,q-7,'#ff8a30',1,1,24); runas(im,c,c,q-13,'#ffe08a',20)
    if r>1: chispas(im,c,c,q*.2,q*.95,[0,0,18,44][r],['#c98f5a','#ffc94d','#8f5030'],R,2)
    return im
def guardian_luz(r):
    T=[44,84,130,220][r]; im=nuevo(T,T); c=T/2; R=random.Random(r); d=ImageDraw.Draw(im); n=[0,8,12,16][r]; k=[7,12,17,26][r]; brillo(im,c,c,T*.48,'#ffc94d',5,1,30)
    for i in range(n):
        a=i/n*6.283; l=k+[0,14,26,48][r]*(1 if i%2==0 else .6); w=.13 if r>1 else .16; d.polygon([(c+l*math.cos(a),c+l*math.sin(a)),(c+k*math.cos(a+w*1.6),c+k*math.sin(a+w*1.6)),(c+k*math.cos(a-w*1.6),c+k*math.sin(a-w*1.6))],fill=H('#ffc94d' if i%2 else '#fff3b8'))
    if r>=2:
        for s in (-1,1):
            for q in range(3): x0=c+s*k*.7; poli(im,[(x0,c-2+q*7),(c+s*(k+(38-q*9)*(1+(r>2)*.75)),c-(22-q*13)*(1+(r>2)*.6)),(c+s*(k+(28-q*6)*(1+(r>2)*.75)),c+(q*8)),(x0,c+6+q*7)],('#e0b050','#fff3b8','#ffffff'))
    for q,col in ((k+2,'#0d0b1a'),(k,'#f0a93a'),(k-2,'#ffd766'),(k*.62,'#ffffff')): d.ellipse((c-q,c-q,c+q,c+q),fill=H(col))
    if r>=1: aro(im,c,c,k+[0,18,30,58][r],'#fff3b8',1+(r>2),.4)
    if r==3: aro(im,c,c,104,'#ffc94d',2); runas(im,c,c,96,'#fff3b8',18); chispas(im,c,c,40,100,34,LUZ,R,2)
    return im
def nova_sombra(r):
    T=[60,116,170,250][r]; im=nuevo(T,T); c=cy=T/2; R=random.Random(r+7); lu=fx('4-b',102,2); lu1=fx('4-b',102,1); brillo(im,c,cy,T*.46,'#4a1a86',5,1,60); d=ImageDraw.Draw(im)
    if r==0: pegar(im,mitad(lu1),c,cy)
    if r==1: pegar(im,lu,c,cy); d.ellipse((c-13,cy-13,c+13,cy+13),fill=H('#0d0b1a')); aro(im,c,cy,14,'#ff7ad9',1)
    if r>=2:
        for i in range([0,0,3,5][r]): q=lu1.rotate(i*[0,0,120,72][r],0); m=[0,0,24,62][r]; pegar(im,q,c+m*math.cos(i*6.283/[1,1,3,5][r]-1.2),cy+m*math.sin(i*6.283/[1,1,3,5][r]-1.2))
        k=[0,0,30,46][r]; d.ellipse((c-k,cy-k,c+k,cy+k),fill=H('#0d0b1a')); aro(im,c,cy,k+1,'#ffffff',1); aro(im,c,cy,k+4,'#ff7ad9',3); aro(im,c,cy,k+8,'#8a2fd0',2,1,9); chispas(im,c,cy,k,T*.46,[0,0,24,60][r],SOM,R,2)
        if r==3: aro(im,c,cy,112,'#d25cf0',2); runas(im,c,cy,104,'#ffc9f4',22)
    return im
HECHIZOS=[('Orbe de Fuego',orbe_fuego),('Nova de Hielo',nova_hielo),('Haz de Rayo',haz_rayo),('Huella de Tierra',huella_tierra),('Guardián de Luz',guardian_luz),('Nova de Sombra',nova_sombra)]
if __name__=='__main__':
    for n,f in HECHIZOS:
        for r in range(4): f(r).save(f"{n.replace(' ','_')}_{r+1}.png")
