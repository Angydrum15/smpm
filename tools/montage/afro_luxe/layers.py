import cv2,numpy as np,os,pickle
from PIL import Image,ImageDraw,ImageFont
from fontTools.ttLib import TTFont
if not os.path.exists('fonts/inter600.ttf'):
    f=TTFont([p for p in __import__('glob').glob('fonts/fontsource-inter-*/package/files/inter-latin-600-normal.woff')][0]);f.flavor=None;f.save('fonts/inter600.ttf')
im=cv2.imread('src/flyer.png');H,W=im.shape[:2]
lz=lambda a:np.clip(cv2.resize(a.astype('f4'),(W*2,H*2),interpolation=cv2.INTER_LANCZOS4),0,255)
if os.path.exists('src/up2.png'):
    up=cv2.imread('src/up2.png').astype('f4')
    up=np.clip(.7*up+.3*lz(im),0,255)   # garde le grain d'origine
else: up=lz(im)
bg=cv2.imread('layers/bg.png').astype('f4');b2=lz(bg)
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
L={}
def add(n,pm,a,x0,y0):  # premult BGRA 0..1 ; x0,y0 en coords flyer
    L[n]=(np.dstack([pm,a]).astype('f4'),x0,y0)
def diff(n,x0,y0,x1,y1,ft=6,fb=6):
    LO=.10 if n=='year' else .04
    I=up[y0*2:y1*2,x0*2:x1*2];B=b2[y0*2:y1*2,x0*2:x1*2]
    a=np.clip(((I-B)/(256-B)),0,1).max(2);a=np.where(a<.6,a*ss(LO,LO+.16,a),a)
    if n=='year':
        yy=np.arange(a.shape[0])[:,None]/2+y0;lo=.12+.30*ss(625,575,yy);a=np.where(a<.75,a*ss(lo,lo+.25,a),a);a=a*ss(.38,.58,(I[...,1]+4)/(I[...,2]+4))
    pm=np.clip(I-B*(1-a[...,None]),0,255)*ss(0,.06,a)[...,None]
    h,w=a.shape;y=np.arange(h)[:,None];x=np.arange(w)[None]
    e=ss(0,ft*2,y+.5)*ss(0,fb*2,h-y-.5)*ss(0,16,x+.5)*ss(0,16,w-x-.5)
    add(n,pm*e[...,None]/255,a*e,x0,y0)
def core(n,x0,y0,x1,y1,lo=.55,hi=.93):
    I=up[y0*2:y1*2,x0*2:x1*2];B=b2[y0*2:y1*2,x0*2:x1*2]
    a=ss(lo,hi,np.clip((I-B)/(256-B),0,1).min(2));add(n,np.repeat(a[...,None],3,2),a,x0,y0)
def key(n,x0,y0,x1,y1,col,lo,hi):
    I=up[y0*2:y1*2,x0*2:x1*2];a=ss(lo,hi,I[...,0]);c=np.array(col[::-1],'f4')/255
    add(n,a[...,None]*c,a,x0,y0)
core('date',335,183,775,253,.5,.9);core('afro',225,250,915,456)
# l'amorce du L dépasse sur la zone de la date : on nettoie
q=L['date'][0];q[(250-183)*2:, (690-335)*2:]=0
q=L['afro'][0];q[:6,:(690-225)*2]=0;q[:6,(735-225)*2:]=0
diff('year',95,456,505,1058,20,1)
diff('sewa',66,20,236,212);diff('ah',905,30,1055,200)
CR=(255,229,158)
key('nye',45,1057,560,1108,CR,70,130);key('dj',145,1114,410,1151,(255,255,255),120,215)
key('time',100,1198,460,1246,CR,80,140);key('pin',55,1272,124,1360,CR,75,135);key('addr',124,1276,485,1365,(255,255,255),120,215)
def text(n,parts,size,cx,base,x=None):
    f=ImageFont.truetype('fonts/inter600.ttf',size*2);w=sum(f.getlength(t) for t,_ in parts)
    x=cx*2-w/2;x0=int(x)//2-6;y0=int(base-size)-4;im_=np.zeros(((int(size*1.5)+8)*2,int(w)+30,4),'f4');px=x-x0*2
    for t,c in parts:
        g=Image.new('L',im_.shape[1::-1]);ImageDraw.Draw(g).text((px,(base-y0)*2),t,font=f,fill=255,anchor='ls');g=np.asarray(g)/255.
        for i in range(3): im_[...,i]+=g*c[2-i]/255
        im_[...,3]+=g;px+=f.getlength(t)
    L[n]=(im_.clip(0,1),x0,y0)
Wt=(255,255,255)
for v,a,b,tg in (('ok','Night','correcte','Night'),('orig','Nigt','correct','Nigt')):
    text('tag_'+v,[(f'One {a}, One Celebration!',Wt)],21.7,557,174)
    text('dress_'+v,[('Dress code: ',CR),(f'Tenue {b} exigée/ être chic',Wt)],22.3,290,1184)
    text('big1_'+v,[(f'One {a},',Wt)],24,786,548);text('big2_'+v,[('One Celebration!',CR)],24,786,577)
a=lz(cv2.imread('layers/manchair_a.png'))[...,0]/255; a=ss(.06,.97,a)
u=up.copy();u[1398*2:]=u[1397*2:1397*2+1]
y0,x0=480,500
# décontamination légère du halo clair
add('man',(u*a[...,None]/255)[y0*2:,x0*2:],a[y0*2:,x0*2:],x0,y0)
pickle.dump((L,bg/255),open('layers/L.pkl','wb'))
c=bg/255
for n,(q,x,y) in L.items():
    if n.endswith('orig') or n.startswith('big'):continue
    s=cv2.resize(q,(q.shape[1]//2,q.shape[0]//2),interpolation=cv2.INTER_AREA);h,w=s.shape[:2];h=min(h,H-y);w=min(w,W-x);s=s[:h,:w]
    c[y:y+h,x:x+w]=c[y:y+h,x:x+w]*(1-s[...,3:])+s[...,:3]
cv2.imwrite('comp.png',(c.clip(0,1)*255).astype('u1'));cv2.imwrite('t.jpg',cv2.hconcat([(c.clip(0,1)*255).astype('u1'),im]))
