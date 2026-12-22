import sys,cv2,numpy as np,pickle,subprocess
cv2.setNumThreads(1)
V=sys.argv[1];mode=sys.argv[2]
FPS=30;OW,OH=1080,1350;FW,FH=1121,1403;S0=OW/FW
L,BG=pickle.load(open('layers/L.pkl','rb'));BG=BG.astype('f4')
clip=np.clip
def ss(a,b,x):
    t=clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def eo(a,b,x,p=4):return 1-(1-clip((x-a)/(b-a),0,1))**p
def back(a,b,x,s=1.6):
    t=clip((x-a)/(b-a),0,1)-1;return t*t*((s+1)*t+s)+1
def pulse(t,t0,d):return np.exp(-(t-t0)/d) if t>=t0 else 0.
def beat(t):return np.exp(-(t%.5)/.13)
lerp=lambda a,b,k:a+(b-a)*k
# ---- lueurs
def blur(a,s):
    k=max(1,int(s/3));h,w=a.shape[:2]
    q=cv2.resize(a,(max(1,w//k),max(1,h//k)),interpolation=cv2.INTER_AREA);return cv2.resize(cv2.GaussianBlur(q,(0,0),s/k),(w,h))
def glow(n,col,sig,pad=60,g=1.):
    q,x,y=L[n];a=cv2.copyMakeBorder(q[...,3],pad*2,pad*2,pad*2,pad*2,cv2.BORDER_CONSTANT)
    b=sum(blur(a,s)*w for s,w in sig);c=np.array(col[::-1],'f4')/255
    # moitié de résolution : lueur douce
    b=cv2.resize(b,None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA)[...,None]*c*g
    L[n+'_g']=(b.astype('f4'),x-pad,y-pad)
glow('date',(255,150,25),((6,.42),(26,.6)));glow('afro',(255,236,240),((6,.75),(20,.6),(55,.5)))
glow('year',(255,205,140),((10,.30),(50,.45)));glow('man',(150,125,120),((14,.16),(40,.18)),pad=70)
for n in('sewa','ah'):glow(n,(255,220,190),((8,.3),(30,.3)))
for n in('nye','time','pin'):glow(n,(255,170,50),((8,.35),(24,.3)))
for n in('dj','addr','dress_'+V,'tag_'+V,'big1_'+V,'big2_'+V):glow(n,(0,0,0),((8,.5),))
YT=clip(L['year'][0][...,2]-L['year'][0][...,0],0,1)      # doré du 7
# lettres de la date
colsum=L['date'][0][...,3].max(0)>.15
runs=[];st=None
for i,v in enumerate(colsum):
    if v and st is None:st=i
    if not v and st is not None:
        if i-st>6:runs.append((st,i))
        st=None
mip={n:cv2.resize(q,(max(1,q.shape[1]//2),max(1,q.shape[0]//2)),interpolation=cv2.INTER_AREA) for n,(q,_,_) in L.items() if not n.endswith('_g')}
class Cam:
    def __init__(s,cx=FW/2,cy=FH/2,z=1.,r=0.):s.cx,s.cy,s.z,s.r=cx,cy,z,r
def warp(src,ps,x0,y0,cam,dx=0,dy=0,sc=1,px=None,py=None,rot=0,border=0):
    """src à ps px par unité flyer ; échelle sc autour de (px,py)"""
    if px is None:px=x0+src.shape[1]/ps/2
    if py is None:py=y0+src.shape[0]/ps/2
    c,s=np.cos(rot),np.sin(rot);A=np.array([[c*sc,-s*sc],[s*sc,c*sc]])
    z=cam.z*S0;cr,sr=np.cos(cam.r),np.sin(cam.r);R=np.array([[cr,-sr],[sr,cr]])*z
    M=R@A/ps;o=R@(A@(np.array([x0,y0])-[px,py])+[px+dx-cam.cx,py+dy-cam.cy])+[OW/2,OH/2]
    o=o+M@[.5,.5]-.5
    h,w=src.shape[:2];C=(M@np.array([[0,w,0,w],[0,0,h,h]]))+o[:,None]
    a0,b0=np.floor(C.min(1)).astype(int)-1;a1,b1=np.ceil(C.max(1)).astype(int)+2
    a0,b0=max(a0,0),max(b0,0);a1,b1=min(a1,OW),min(b1,OH)
    if a1<=a0 or b1<=b0:return None
    d=cv2.warpAffine(src,np.column_stack([M,o-[a0,b0]]),(a1-a0,b1-b0),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE if border else cv2.BORDER_CONSTANT)
    return d,a0,b0
def over(F,n,cam,op=1,tint=None,src=None,add=False,gain=1,**k):
    if op<=.003:return
    q,x,y=L[n]
    if n.endswith('_g'):s,ps=(q if src is None else src),1
    else:
        big=cam.z*k.get('sc',1)>1.15
        s,ps=((q,2) if big else (mip[n],1)) if src is None else src
    r=warp(s,ps,x,y,cam,**k)
    if r is None:return
    d,a,b=r;h,w=d.shape[:2];T=F[b:b+h,a:a+w]
    if add:T+=d[...,:3]*(op*gain)
    else:
        T*=1-d[...,3:]*op;T+=d[...,:3]*op*(gain if tint is None else gain*np.array(tint[::-1],'f4'))
def shade(F,n,cam,op=1,**k): # ombre douce sous le texte
    q,x,y=L[n]
# ombres : canal alpha flou
SH={}
for n in('dj','addr','dress_'+V,'tag_'+V,'nye','time','pin'):
    q,x,y=L[n];p=30;a=cv2.copyMakeBorder(cv2.resize(q[...,3],None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA),p,p,p,p,cv2.BORDER_CONSTANT)
    s=np.zeros(a.shape+(4,),'f4');s[...,3]=clip(blur(a,7)*.75,0,.6);L[n+'_s']=(s,x-p,y-p);mip[n+'_s']=s
# ---- décor vivant
gy,gx=np.mgrid[0:OH//4,0:OW//4].astype('f4');gx=(gx+.5)*4/S0;gy=(gy+.5)*4/S0
def rays(t,ox,oy,a0,spread,col,seed,reach,sp=1.):
    dx,dy=gx-ox,gy-oy;r=np.hypot(dx,dy);th=np.arctan2(dy,dx)-a0;th=(th+np.pi)%(2*np.pi)-np.pi
    n=0
    for i,(f,v) in enumerate(((9,.35),(17,-.5),(31,.8),(53,-1.1))):n=n+np.sin(th*f+seed*(i+1.7)+t*v*sp*2)/(1+.45*i)
    n=clip(n/2.3+.12,0,1)**2.2
    return (n*np.exp(-(th/spread)**2)*np.exp(-r/reach)*ss(0,160,r))[...,None]*np.array(col[::-1],'f4')
def beams(t,I=1.):
    b=beat(t)
    f=rays(t,-120,650,.12,.75,(1.,.42,.08),1.3,620)*(.75+.35*b)+rays(t,90,-120,1.05+.18*np.sin(t*1.1),.42,(1.,.05,.03),4.1,700)*(.9+.3*b)
    f=f+rays(t,1230,180,2.62+.12*np.sin(t*.9+1),.6,(1.,.55,.12),2.2,560)*.85+rays(t,900,-140,2.0+.16*np.sin(t*1.3),.3,(1.,.07,.03),7.7,560)*.7
    return cv2.resize((f*I).astype('f4'),(OW,OH),interpolation=cv2.INTER_CUBIC)
ry=np.arange(FH,dtype='f4')[:,None];rx=np.arange(FW,dtype='f4')[None]
def bgimg(t):
    w=ss(1150,1185,ry)*(1+(ry-1160)/160)      # reflets du sol
    dx=w*(2.6*np.sin(ry/6.5+t*4.2)+1.7*np.sin(ry/2.9-t*6.1))
    m=cv2.remap(BG,(rx+dx).astype('f4'),np.broadcast_to(ry,(FH,FW)).astype('f4'),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
    g=1+.10*np.sin(rx/90+t*1.7)*np.sin(ry/140-t*1.2)+w.clip(0,1)*.18*np.sin(rx/38+t*3.3)
    return m*g[...,None].astype('f4')
# ---- particules
R=np.random.default_rng(3);NP=230
P=dict(x=R.uniform(-60,1180,NP),y=R.uniform(0,1500,NP),z=R.uniform(.35,1,NP)**1.5,s=R.uniform(12,55,NP),f=R.uniform(2,8,NP),p=R.uniform(0,6.28,NP),a=R.uniform(.2,1,NP))
bk=R.random(NP)<.09
NB=520;an=R.uniform(0,2*np.pi,NB);sp=R.gamma(2.2,260,NB);Q=dict(vx=np.cos(an)*sp,vy=np.sin(an)*sp*1.05-120,l=R.uniform(.7,2.0,NB),s=R.uniform(.8,3.4,NB),f=R.uniform(10,30,NB),p=R.uniform(0,6.28,NB),w=R.random(NB)<.3)
G1=np.array([1.,.74,.32],'f4')[::-1];G2=np.array([1.,.93,.8],'f4')[::-1]
def dot(F,x,y,r,c,soft=True):
    R_=int(np.ceil(r*3)) if soft else int(np.ceil(r+2));xi,yi=int(np.floor(x)),int(np.floor(y))
    x0,y0,x1,y1=max(xi-R_,0),max(yi-R_,0),min(xi+R_+1,OW),min(yi+R_+1,OH)
    if x1<=x0 or y1<=y0:return
    d2=(np.arange(x0,x1)-x)[None]**2+(np.arange(y0,y1)-y)[:,None]**2
    k=np.exp(-d2/(r*r*.8)) if soft else ss(r+1.2,r-1.2,np.sqrt(d2))*(.55+.45*np.sqrt(clip(d2/(r*r),0,1)))
    F[y0:y1,x0:x1]+=k[...,None].astype('f4')*c
def dust(F,t,cam,I=1.,front=True):
    for i in range(NP):
        z=P['z'][i]
        if (z>.62)!=front:continue
        y=(P['y'][i]-P['s'][i]*t)%1500-50;x=P['x'][i]+14*np.sin(t*.8+P['p'][i])
        q=cam.z*(.6+.6*z);X=(x-cam.cx)*q*S0+OW/2;Y=(y-cam.cy)*q*S0+OH/2
        tw=.35+.65*max(0,np.sin(t*P['f'][i]+P['p'][i]))**3
        if bk[i]:dot(F,X,Y,(9+16*z)*cam.z**.7,G1*(.055*I*P['a'][i]*(.6+.4*tw)),False)
        else:dot(F,X,Y,(.7+1.6*z)*cam.z**.5,G1*(1.1*I*P['a'][i]*tw))
def burst(F,t,t0,X0,Y0,k=1.,n=NB,g=170):
    u=t-t0
    if u<0 or u>2.1:return
    dr=(1-np.exp(-2.6*u))/2.6
    for i in range(n):
        if u>Q['l'][i]:continue
        x=X0+Q['vx'][i]*dr*1.6*k;y=Y0+Q['vy'][i]*dr*1.6*k+g*u*u*.5
        f=(1-u/Q['l'][i])**.8*(.45+.55*np.sin(u*Q['f'][i]+Q['p'][i])**2)
        dot(F,x,y,Q['s'][i]*(1+.6*np.exp(-u*5)),(G2 if Q['w'][i] else G1)*(1.5*f))
def flare(F,x,y,I,col=(1.,.75,.4),w=520,core=26):
    if I<.01:return
    X=np.arange(OW,dtype='f4')[None]-x;Y=np.arange(OH,dtype='f4')[:,None]-y;c=np.array(col[::-1],'f4')
    k=np.exp(-abs(X)/w*3)*np.exp(-(Y/3.2)**2)*.8+np.exp(-abs(Y)/90*3)*np.exp(-(X/2.2)**2)*.5
    r2=X*X+Y*Y;k=k+np.exp(-r2/(core**2))*.9+.16*np.exp(-np.sqrt(r2)/170)
    F+=(k*I)[...,None]*c
def leak(F,t,I,seed=0):
    if I<.01:return
    k=0
    for i,(c) in enumerate(((1.,.35,.05),(1.,.08,.03),(1.,.7,.25))):
        cx=FW*(.5+.6*np.sin(t*(1.9+i*.6)+seed+i*2.1));cy=FH*(.5+.45*np.cos(t*(1.4+i*.5)+seed*1.7+i))
        k=k+np.exp(-(((gx-cx)/330)**2+((gy-cy)/520)**2))[...,None]*np.array(c[::-1],'f4')
    F+=cv2.resize((k*I).astype('f4'),(OW,OH),interpolation=cv2.INTER_CUBIC)
def band(n,t,t0,d,wid=46,slope=.45,big=False):  # reflet qui balaie un calque
    q=L[n][0] if big else mip[n];ps=2 if big else 1;h,w=q.shape[:2];k=(t-t0)/d
    if k<0 or k>1:return None
    c=lerp(-wid*2-h/ps*slope,w/ps+wid*2,k)
    u=(np.arange(w,dtype='f4')[None]/ps+np.arange(h,dtype='f4')[:,None]/ps*slope-c-h/ps*slope)
    e=np.exp(-(u/wid)**2)[...,None];return (np.dstack([q[...,:3]*e+q[...,3:]*e*.25,q[...,3:]*0]).astype('f4'),ps)
def sweep(F,n,cam,t,t0,d,gain=1.2,col=(1,.85,.55),big=False,**k):
    s=band(n,t,t0,d,big=big)
    if s:over(F,n,cam,1,src=s,add=True,gain=gain*np.array(col[::-1],'f4'),**k)
GL=[(R.uniform(561,601),R.uniform(16,34),R.uniform(0,80),R.uniform(.5,1.2),R.uniform(0,6.28)) for _ in range(46)]
def bubbles(F,cam,t,I=1,dx=0,dy=0,sc=1):
    for x,v,o,r,p in GL:
        y=648-((o+v*t)%74);hw=21-max(0,(y-618))*.45;x=581+clip((x-581)/20,-1,1)*(hw-3)+1.2*np.sin(t*5+p)
        X,Y=x,y
        if sc!=1:X,Y=FW+(x-FW)*sc,FH+(y-FH)*sc
        q=cam.z*S0;dot(F,(X+dx-cam.cx)*q+OW/2,(Y+dy-cam.cy)*q+OH/2,r*q*1.0,G2*(.55*I*ss(574,584,y)))
def bgdraw(F,cam,t,par=.55,gain=1.,blurs=0):
    c=Cam(FW/2+(cam.cx-FW/2)*par,FH/2+(cam.cy-FH/2)*par,1+(cam.z-1)*par+.03,cam.r)
    m=bgimg(t)
    if blurs:m=blur(m,blurs)
    r=warp(m,1,0,0,c,border=1)[0]
    F[:]=r[:OH,:OW]*gain
BO=[(R.uniform(330,900),R.uniform(400,960),R.uniform(16,46),R.uniform(.05,.17),R.uniform(0,6.28),R.random()<.25) for _ in range(34)]
def bokeh(F,t,cam):
    for x,y,r,a,p,red in BO:
        z=cam.z*.75*S0;c=np.array([.05,.12,1.],'f4') if red else G1
        dot(F,(x+10*np.sin(t+p)-cam.cx)*z+OW/2,(y-12*t-cam.cy)*z+OH/2,r*cam.z*.42,c*a*(.65+.35*np.sin(t*2.4+p)),False)
# ---- scènes
def sA(t):  # coupe de champagne en macro
    k=t/1.5;cam=Cam(lerp(612,632,k),lerp(660,668,k),lerp(3.5,2.7,eo(0,1.5,t,2)),lerp(.05,.0,k))
    F=np.zeros((OH,OW,3),'f4');bgdraw(F,cam,t,.7,1.1,14);F+=beams(t+3)*1.15;bokeh(F,t,cam)
    over(F,'man_g',cam,1,add=True);over(F,'man',cam,gain=lerp(.55,1,ss(0,.7,t)));bubbles(F,cam,t,1.3)
    sweep(F,'man',cam,t,.35,1.0,1.1,big=True)
    dust(F,t*1.3,cam,1.4)
    q=cam.z*S0;gx_,gy_=(566-cam.cx)*q+OW/2,(556-cam.cy)*q+OH/2
    flare(F,gx_,gy_,1.15*np.exp(-((t-.55)/.16)**2)+.25*ss(.3,.6,t));leak(F,t,.35*(1-ss(0,.8,t))+.8*ss(1.2,1.5,t),1.)
    return F*ss(-.05,.4,t)
def sB(t):  # regard
    u=t-1.5;cam=Cam(lerp(872,884,u),lerp(712,700,u),lerp(2.2,2.38,eo(0,1,u,2)),lerp(-.035,.01,u))
    F=np.zeros((OH,OW,3),'f4');bgdraw(F,cam,t,.6,1.1,9);F+=beams(t,1.2);dust(F,t,cam,1,False)
    over(F,'man_g',cam,1.3,add=True);over(F,'man',cam);sweep(F,'man',cam,t,1.6,.8,.9,big=True)
    e1,e2=eo(1.6,1.95,t),eo(1.78,2.13,t)
    over(F,'big1_'+V,cam,e1,dx=-40*(1-e1));over(F,'big2_'+V,cam,e2,dx=-40*(1-e2));sweep(F,'big2_'+V,cam,t,2.0,.45,1.)
    q=cam.z*S0;flare(F,(1049-cam.cx)*q+OW/2,(630-cam.cy)*q+OH/2,.95*np.exp(-((u-.5)/.12)**2),w=700,core=14)
    dust(F,t,cam,1.2);leak(F,t,.9*pulse(t,1.5,.16)+.9*ss(2.3,2.5,t),2.2);return F
def sC(t):  # 31 DECEMBRE
    u=t-2.5;cam=Cam(555,218,lerp(2.42,2.58,u),0)
    F=np.zeros((OH,OW,3),'f4');bgdraw(F,Cam(FW/2,600,1.25+.1*u,.04-.05*u),t,1,.75,5);F+=beams(t*1.4,1.5);dust(F,t*1.5,Cam(),1.3,False)
    q,x,y=L['date'];n=len(runs);vis=np.zeros(q.shape[1],'f4')
    for i,(a,b) in enumerate(runs):
        t0=.02+i*.0555;e=back(t0,t0+.26,u,2.2);o=ss(t0,t0+.07,u);vis[a:b]=o
        if o<=0:continue
        g=q[:,max(a-2,0):b+2]
        L['_c']=(g,x+max(a-2,0)/2,y);over(F,'_c',cam,o,src=(g,2),sc=lerp(2.1,1,e),dy=lerp(-26,0,e),rot=lerp((-1)**i*.35,0,e),gain=.84+1.*pulse(u,t0,.10))
    G=cv2.resize(vis[None],(q.shape[1]//2,1))[0];g=L['date_g'][0];mk=blur(np.pad(np.repeat(G[None],40,0),((0,0),(60,60)),mode='edge'),10)[:1]
    mk=cv2.resize(mk,(g.shape[1],1));over(F,'date_g',cam,.6+.3*beat(t),src=(g*mk.T.reshape(1,-1,1)).astype('f4'),add=True)
    sweep(F,'date',cam,t,3.05,.42,.5,col=(1,.6,.15),big=True)
    e=eo(.55,.85,u);cam2=Cam(557,150,1.9,0);L_=L['tag_'+V]
    w=int(330*e)
    if w>2:
        for yy in(OH//2-115,OH//2+118):
            X=abs(np.arange(OW)-OW/2);F[yy:yy+3]+=(ss(w,w*.4,X)*1.0)[None,:,None]*G1
    dust(F,t*1.5,Cam(),1.4);flare(F,OW*(.05+.9*u),OH/2-114,.55*np.sin(np.pi*clip(u,0,1)));leak(F,t,.9*pulse(t,2.5,.15)+.7*ss(3.35,3.5,t),.4);return F
yh,yw=L['year'][0].shape[:2]
YY=np.arange(yh,dtype='f4')[:,None]/2+456;XX=np.arange(yw,dtype='f4')[None]/2+95
def year(F,cam,t,op=1,**k):
    q=L['year'][0];big=cam.z*k.get('sc',1)>1.15
    low=ss(1062,1040,YY+ (1-eo(3.5,3.95,t,3))*0) if t>3.95 else ss(0,26,YY-lerp(1075,800,eo(3.52,3.92,t,3))-XX*.0)
    if t<4: m=low*ss(806,822,YY)
    else:
        fr=lerp(860,420,eo(4.0,4.42,t,2.2))+30*np.sin(XX/34+t*9)*(1-ss(4.2,4.45,t));m=ss(fr-10,fr+34,YY)
        if t>4.5:m=None
    s=q if m is None else q*np.broadcast_to(m,q.shape[:2])[...,None].astype('f4')
    if not big:s=cv2.resize(s,(yw//2,yh//2),interpolation=cv2.INTER_AREA) if m is not None else mip['year']
    gk={**k};x,y=L['year'][1:];gk.setdefault('px',x+yw/4);gk.setdefault('py',y+yh/4)
    if t>=4:over(F,'year_g',cam,op*(.8+.35*beat(t)+.5*pulse(t,4,.25)),add=True,**gk)
    over(F,'year',cam,op,src=(s,2 if big else 1),gain=1+.7*pulse(t,4,.12)*(t>=4),**gk)
    if 4<=t<4.5:  # front incandescent
        e=np.exp(-((YY-fr-6)/12)**2)*q[...,3];h=np.dstack([e*.35,e*.75,e,e*0]).astype('f4');over(F,'year',cam,1.8,src=(h,2),add=True,**gk)
def sD(t):  # 26 -> 27
    u=t-3.5;shake=9*pulse(t,4,.13)*np.sin(t*70)
    z=lerp(1.95,1.82,eo(0,.5,u,2)) if t<4 else 1.42+.12*pulse(t,4,.2)+.05*(t-4)
    cam=Cam(293+shake*.6,lerp(935,925,u*2) if t<4 else lerp(925,765,eo(4,4.3,t,3)),z,.004*shake)
    F=np.zeros((OH,OW,3),'f4');bgdraw(F,Cam(FW/2+30*u,680,1.3+.06*u,-.04+.03*u),t,1,.7+.5*pulse(t,4,.3),5);F+=beams(t*1.5+1,1.2+.6*pulse(t,4,.3))*(1 if t>4 else .5+.3*u)
    dust(F,t*1.6,Cam(),1.3,False);year(F,cam,t)
    sweep(F,'year',cam,t,4.45,.5,1.0,big=True)
    q=z*S0;X=(330-cam.cx)*q+OW/2;Y=(800-cam.cy)*q+OH/2
    if t<4: # étincelles aspirées vers le centre
        for i in range(90):
            r=(1-clip((u-.02-.2*(i%9)/9)/.42,0,1))**1.6*(300+4*(i%80));a=an[i]+u*2.5
            if 0<r<560:dot(F,X+np.cos(a)*r,Y+np.sin(a)*r,1.6+Q['s'][i]*.4,G1*1.1*ss(560,200,r))
        flare(F,X,Y,1.0*ss(3.8,4,t)**2)
    burst(F,t,4.0,X,Y,1.15);flare(F,X,Y-120,1.0*pulse(t,4,.12),w=900,core=50)
    dust(F,t*1.6,Cam(),1.4);leak(F,t,.8*pulse(t,3.5,.15)+.6*pulse(t,4,.2),3.1);return F
AX=L['afro'][0].shape[1]/2
def item(F,n,cam,t,t0,kind='up',g=None,gI=1.,d=.55):
    e=eo(t0,t0+d,t);o=ss(t0,t0+d*.5,t)
    if o<=0:return
    k=dict(up=dict(dy=26*(1-e)),left=dict(dx=-70*(1-e)),pop=dict(sc=lerp(.4,1,back(t0,t0+d,t))),drop=dict(dy=-60*(1-back(t0,t0+d,t))),zoom=dict(sc=lerp(1.35,1,e)))[kind]
    if n+'_s' in L:
        x,y=L[n][1:];over(F,n+'_s',cam,o,**k)
    if n+'_g' in L and g!=0:over(F,n+'_g',cam,o*gI,add=True,**k)
    over(F,n,cam,o,gain=1+1.5*pulse(t,t0+.05,.16),**k)
def sE(t):
    u=t-5;settle=eo(5,6.6,t,3);dr=ss(6,10.5,t)
    cam=Cam(FW/2,FH/2,1+.10*(1-settle)+.012*np.sin(np.pi*dr),.0)
    F=np.zeros((OH,OW,3),'f4');bgdraw(F,cam,t,.8,1+.07*beat(t));F+=beams(t,.62+.5*pulse(t,5,.4));dust(F,t,cam,.9,False)
    em=eo(5.0,5.85,t,4);mk=dict(dx=330*(1-em),sc=1+.10*(1-em)+.010*np.sin(np.pi*dr),px=FW,py=FH)
    over(F,'man_g',cam,em*(1+.35*beat(t)),add=True,**mk);over(F,'man',cam,**mk);bubbles(F,cam,t,1.,dx=mk['dx'],sc=mk['sc'])
    sweep(F,'man',cam,t,7.95,1.1,.55,**mk)
    # l'année vole vers sa place
    ey=eo(5,5.65,t,4);year(F,cam,t,sc=lerp(1.36,1,ey),dx=lerp(262,0,ey),dy=lerp(-85,0,ey))
    sweep(F,'year',cam,t,6.6,.7,.9);sweep(F,'year',cam,t,8.5,.8,.9)
    # logos
    item(F,'sewa',cam,t,5.5,'pop',gI=.5);item(F,'ah',cam,t,5.62,'pop',gI=.5)
    # Afro Luxe : écriture néon
    k=(ss(5.3,6.25,t)*.75+clip((t-5.3)/.95,0,1)*.25);xc=lerp(-40,AX+60,k)
    if t>5.3:
        q,x,y=L['afro'];big=False;h,w=mip['afro'].shape[:2];XA=np.arange(w,dtype='f4')[None]+(np.arange(h,dtype='f4')[:,None]-h/2)*.35
        m=ss(xc+14,xc-14,XA)[...,None];fl=1.
        for a,b,v in((6.28,6.32,.45),(6.38,6.41,.55),(9.0,9.03,.6),(9.08,9.10,.7)):
            if a<=t<b:fl=v
        g=L['afro_g'][0];XG=np.arange(g.shape[1],dtype='f4')[None]-60+(np.arange(g.shape[0],dtype='f4')[:,None]-g.shape[0]/2)*.35
        over(F,'afro_g',cam,fl*(.85+.4*beat(t)+.8*pulse(t,6.4,.3)),src=(g*ss(xc+30,xc-50,XG)[...,None]).astype('f4'),add=True)
        over(F,'afro',cam,.35+.65*fl,src=((mip['afro']*m).astype('f4'),1))
        if k<1:
            e=(np.exp(-((XA-xc)/26)**2)*mip['afro'][...,3]);h_=np.dstack([e*.4,e*.8,e*1.2,e*0]).astype('f4');over(F,'afro',cam,2.,src=(h_,1),add=True)
            r=int(clip(xc,0,w-1));col=mip['afro'][:,max(0,r-3):r+4,3].max(1);ys=np.where(col>.5)[0];yy=ys.mean() if len(ys) else 100
            zz=cam.z*S0;X=(x+xc-cam.cx)*zz+OW/2;Y=(y+yy-cam.cy)*zz+OH/2;flare(F,X,Y,.75*np.sin(np.pi*clip(k,0,1))**.4,w=260,core=16)
            for i in range(60):
                a=((t*2.2+i/60)%1);dot(F,X-a*110*abs(np.cos(an[i])),Y+np.sin(an[i])*60*a+70*a*a,1+Q['s'][i]*.4,G1*(1-a)*1.2)
        sweep(F,'afro',cam,t,8.0,.8,1.2)
    # date
    e=eo(5.45,5.9,t);o=ss(5.45,5.6,t);over(F,'date_g',cam,o*(.7+.35*beat(t)),add=True,sc=lerp(1.6,1,e));over(F,'date',cam,o,sc=lerp(1.6,1,e),gain=1+1.5*pulse(t,5.6,.15));sweep(F,'date',cam,t,8.05,.6,1.2,col=(1,.6,.15))
    item(F,'tag_'+V,cam,t,5.8,'up',0)
    item(F,'nye',cam,t,6.0,'left',gI=.5);item(F,'dj',cam,t,6.25,'zoom',0);item(F,'dress_'+V,cam,t,6.5,'up',0)
    item(F,'time',cam,t,6.75,'zoom',gI=.5+.3*beat(t));item(F,'addr',cam,t,7.0,'left',0)
    e=back(7.0,7.45,t,2.4);b=abs(np.sin(np.pi*(t-7.5)))*7*(t>7.5)*(t<9.5)
    if t>7:
        o=ss(7,7.12,t);over(F,'pin_s',cam,o,dy=-70*(1-e));over(F,'pin_g',cam,o*.6,add=True,dy=-70*(1-e)-b);over(F,'pin',cam,o,dy=-70*(1-e)-b)
    for n,a in(('nye',7.75),('time',8.25),('addr',8.5)):sweep(F,n,cam,t,a,.6,1.1)
    burst(F,t,5.0,OW*.27,OH*.5,1.2,220)
    dust(F,t,cam,1.0);zz=cam.z*S0;flare(F,(568-cam.cx)*zz+OW/2,(556-cam.cy)*zz+OH/2,.55*np.exp(-((t-8.02)/.14)**2)+.4*np.exp(-((t-9.5)/.14)**2),w=240,core=10)
    leak(F,t,.9*pulse(t,5,.2)+.10,5.);return F
def scene(t):
    return sA(t) if t<1.5 else sB(t) if t<2.5 else sC(t) if t<3.5 else sD(t) if t<5 else sE(t)
CUT=((1.5,.8),(2.5,.7),(3.5,.55),(4.0,.75),(5.0,.95))
FAST=((1.5,1.6),(2.5,3.3),(3.5,3.7),(4.0,4.35),(5.0,5.75))
VG=1-.38*clip(((np.arange(OW)[None]/OW-.5)**2+(np.arange(OH)[:,None]/OH-.5)**2)*2-.22,0,1)
def frame(i):
    t=i/FPS*130/120;n=8 if 4<=t<4.3 or 5<=t<5.3 else 4 if any(a<=t<b for a,b in FAST) else 1
    F=sum(scene(t+j/n*.5/FPS) for j in range(n))/n
    fl=sum(I*pulse(t,c,.075) for c,I in CUT)
    b=clip(F-.72,0,1.5);q=cv2.resize(b,(OW//4,OH//4),interpolation=cv2.INTER_AREA)
    bl=cv2.GaussianBlur(q,(0,0),5)*.45+cv2.GaussianBlur(q,(0,0),22)*(.4+.5*min(fl,1))
    F=F+cv2.resize(bl,(OW,OH),interpolation=cv2.INTER_LINEAR)
    F=F*(1+.9*fl)+fl*.42*np.array([.55,.82,1.],'f4')
    if fl>.12:   # aberration chromatique à l'impact
        d=int(round(7*min(fl,1)));F[:,:,2]=np.roll(F[:,:,2],d,1);F[:,:,0]=np.roll(F[:,:,0],-d,1)
    v=1 if t<5 else 1-(1-VG)*0
    F=F*(VG if t<5 else 1)[...,None] if t<5 else F
    F=np.where(F>.86,.86+.14*np.tanh((F-.86)/.14),F)
    g=np.random.default_rng(i).normal(0,.010,(OH//1,OW)).astype('f4')
    F=F+g[...,None]*(1-.6*clip(F.mean(2,keepdims=True),0,1))
    return (clip(F,0,1)*255+.5).astype('u1')
if mode=='still':
    fs=[frame(int(round(float(x)*FPS))) for x in sys.argv[3].split(',')];sc=float(sys.argv[4]);c=int(sys.argv[5])
    fs=[cv2.resize(f,None,fx=sc,fy=sc,interpolation=cv2.INTER_AREA) for f in fs]
    while len(fs)%c:fs.append(fs[0]*0)
    cv2.imwrite(sys.argv[6],cv2.vconcat([cv2.hconcat(fs[j:j+c]) for j in range(0,len(fs),c)]),[cv2.IMWRITE_JPEG_QUALITY,92])
else:
    a,b=int(sys.argv[3]),int(sys.argv[4])
    p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{OW}x{OH}','-r',str(FPS),'-i','-','-c:v','libx264','-qp','0','-preset','ultrafast',sys.argv[5]],stdin=subprocess.PIPE)
    for i in range(a,b):p.stdin.write(frame(i).tobytes())
    p.stdin.close();p.wait()
