import numpy as np
from scipy.signal import fftconvolve,butter,sosfilt
from scipy.io import wavfile
sr=48000;D=10.5;N=int(sr*D);rng=np.random.default_rng(7);out={k:np.zeros((N+sr*4,2)) for k in('dry','duck','wet')}
def T(d):return np.arange(int(sr*d))/sr
def bp(x,lo,hi,o=2):return sosfilt(butter(o,[lo,hi],'band',fs=sr,output='sos'),x)
def lp(x,f):return sosfilt(butter(2,f,'low',fs=sr,output='sos'),x)
def hp(x,f):return sosfilt(butter(2,f,'high',fs=sr,output='sos'),x)
def put(x,t,g=1,pan=0,wet=0,bus='dry'):
    i=int(t*sr);st=x if x.ndim==2 else np.stack([x*np.cos((pan+1)*np.pi/4),x*np.sin((pan+1)*np.pi/4)],1)*1.2
    n=min(len(st),len(out[bus])-i);out[bus][i:i+n]+=st[:n]*g;out['wet'][i:i+n]+=st[:n]*g*wet
def kick():
    t=T(.38);return np.tanh(1.8*np.sin(2*np.pi*(48*t+ 95*.028*(1-np.exp(-t/.028))))*np.exp(-t/.13))+bp(rng.normal(size=len(t)),2000,7000)*np.exp(-t/.003)*.25
def clap():
    t=T(.25);n=bp(rng.normal(size=len(t)),900,4500);e=sum(np.where(t>d,np.exp(-(t-d)/.01),0) for d in(0,.011,.022))*.5+np.where(t>.03,np.exp(-(t-.03)/.06),0);return n*e
def shk(d=.04):t=T(.1);return hp(rng.normal(size=len(t)),6500)*np.minimum(t/.012,1)*np.exp(-t/d)
def conga(f,d=.12):t=T(.35);return np.sin(2*np.pi*(f*t+f*.25*.02*(1-np.exp(-t/.02))))*np.exp(-t/d)+bp(rng.normal(size=len(t)),800,3000)*np.exp(-t/.006)*.3
def log(f,d=.4):
    t=T(d);p=2*np.pi*(f*t+f*.9*.03*(1-np.exp(-t/.03)));return np.tanh(2.2*(np.sin(p)+.35*np.sin(2*p)*np.exp(-t/.08)))*np.exp(-t/(d*.45))*np.minimum(t/.003,1)*np.minimum((d-t)/.02,1)
def mar(f):t=T(.9);return (np.sin(2*np.pi*f*t)*np.exp(-t/.28)+.35*np.sin(2*np.pi*3.93*f*t)*np.exp(-t/.05)+.15*np.sin(2*np.pi*2*f*t)*np.exp(-t/.15))*np.minimum(t/.002,1)
def ep(fs,d):
    t=T(d+.3);s=0
    for f in fs:
        for dt in(-.0015,.0015):s=s+np.sin(2*np.pi*f*(1+dt)*t+.9*np.exp(-t/.35)*np.sin(2*np.pi*f*2*t))
    return s/len(fs)*np.minimum(t/.01,1)*np.exp(-t/1.2)*np.minimum((d+.3-t)/.25,1)
def pad(fs,d):
    t=T(d);s=0
    for f in fs:
        for dt in(-.004,0,.0035):s=s+2*((f*(1+dt)*t+rng.random())%1)-1
    return lp(s/len(fs)/3,1400)*np.minimum(t/.6,1)*np.minimum((d-t)/.4,1)
def riser(d):
    t=T(d);n=rng.normal(size=(len(t),2));o=np.zeros_like(n)
    for lo,hi,c in((300,900,.2),(900,2500,.5),(2500,6000,.75),(6000,14000,.95)):
        for c_ in(0,1):o[:,c_]+=bp(n[:,c_],lo,hi)*np.exp(-((t/d-c)/.3)**2)
    return o*((t/d)**2)[:,None]
def boom():t=T(2.2);return np.tanh(1.6*np.sin(2*np.pi*(34*t+70*.09*(1-np.exp(-t/.09))))*np.exp(-t/.6))
def crash():t=T(2.4);return hp(rng.normal(size=(len(t),2)).T,3500).T*np.exp(-t/.6)[:,None]*.5
def ting(f=2350):t=T(2.2);return sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-t/d) for r,a,d in((1,1,.7),(2.32,.6,.4),(4.25,.35,.2),(1.006,.6,.6)))*np.minimum(t/.001,1)
def whoosh(d=.5):t=T(d);return bp(rng.normal(size=(len(t),2)).T,500,5000).T*(np.sin(np.pi*t/d)**2)[:,None]
def spark(d,n):
    for _ in range(n):put(np.sin(2*np.pi*rng.uniform(3500,9000)*T(.15))*np.exp(-T(.15)/.03),d[0]+rng.random()**1.5*(d[1]-d[0]),.035*rng.random()+.01,rng.uniform(-.9,.9),.6)
m=lambda n:440*2**((n-69)/12)
Am=[57,60,64,67,71];F=[53,57,60,64,67];G=[55,59,62,64,69]
put(pad([m(x) for x in Am],5.05),0,.20,bus='duck',wet=.4)
put(riser(1.5),0,.16);put(ting(),.35,.10,-.2,.8);put(ting(2950),.42,.05,.2,.8);spark((.4,1.5),14)
t=T(1.5)
put(boom(),1.5,.75);put(crash(),1.5,.13,wet=.2)
put(whoosh(.45),2.25,.3);put(boom(),2.5,.5)
for i in range(9):put(conga([330,392,440][i%3],.06),2.5+i*.0555,.16,(i%3-1)*.4,.3)   # lettres
put(riser(1.0),3.0,.28);put(boom(),4.0,.95);put(crash(),4.0,.24,wet=.3);spark((4,5),45);put(ting(1760),4,.09,0,.9)
put(whoosh(.6),4.65,.4);put(riser(.5),4.5,.18);put(boom(),5.0,.8);put(crash(),5.0,.22,wet=.2)
K=kick();kt=[]
for b in range(21):
    t0=b*.5
    if (1.5<=t0<3.5) or (t0>=5 and t0<=10): put(K,t0,.62);kt.append(t0)
    if (t0>=5 and b%2==1 and t0<10) : put(clap(),t0,.26,0,.25)
for s in range(12,80):
    t0=s*.125
    if 3.5<=t0<5:continue
    put(shk(.03 if s%4 else .05),t0+(.012 if s%2 else 0),(.10,.055,.13,.06)[s%4]*(1 if t0>=5 else .7),.3)
for bar in(5,7,9):
    for st,f,g in((3,220,.2),(6,330,.16),(7,294,.13),(10,220,.2),(11,262,.13),(14,330,.17),(15,392,.1)):
        if bar+st*.125<10:put(conga(f),bar+st*.125,g,-.35,.2)
for t0,ch,rt in((5,Am,33),(6,F,29),(7,G,31),(8,Am,33),(9,F,29)):
    for s,d in((0,.3),(3,.25),(6,.2)):
        put(ep([m(x) for x in ch],d),t0+s*.125,.17,.1,.35,'duck')
    put(pad([m(x+12) for x in ch],1.0),t0,.10,bus='duck',wet=.3)
    for s,o,d,g in((1.5,12,.22,.7),(3,12,.35,1),(5,12,.2,.7),(6,19,.2,.7),(7,12,.3,.9)):
        put(log(m(rt+o),d),t0+s*.125,.30*g,0,.03)
mel=[76,None,79,76,None,74,72,None,76,None,81,79,None,76,74,None]
for i in range(40):
    n=mel[i%16]
    if n and 5+i*.125<9.9:put(mar(m(n)),5+i*.125,.15,.35*np.sin(i),.45,'duck')
spark((5.3,6.3),25);spark((8,8.6),18);put(ting(),8.0,.05,.2,.8)
for x in(Am,):put(ep([m(q) for q in x],1.2),10,.22,0,.6)
put(boom(),10,.6);put(ting(1760),10,.05,0,.9)
duck=np.ones(N+sr*4)
for k in kt:
    i=int(k*sr);e=1-.65*np.exp(-T(.45)/.11);duck[i:i+len(e)]=np.minimum(duck[i:i+len(e)],e)
ir=rng.normal(size=(int(sr*1.6),2))*np.exp(-T(1.6)/.38)[:,None];ir=hp(lp(ir.T,7000),250).T;ir/=np.sqrt((ir**2).sum(0))
w=np.stack([fftconvolve(out['wet'][:,c],ir[:,c]) for c in(0,1)],1)[:N+sr*4]
x=(out['dry']+out['duck']*duck[:,None]+w*.55*duck[:,None])[:N]
x[-int(.35*sr):]*=np.linspace(1,0,int(.35*sr))[:,None]**1.5
x=np.tanh(x/np.percentile(abs(x),99.7)*.95);x*=.93/abs(x).max()
wavfile.write('music.wav',sr,(x*32767).astype('i2'))
for a in range(0,21):s=x[int(a*.5*sr):int((a*.5+.5)*sr)];print(a*.5,round(20*np.log10(np.sqrt((s**2).mean())+1e-9),1),end=' | ')
