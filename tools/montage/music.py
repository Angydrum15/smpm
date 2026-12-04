import numpy as np,wave
SR=48000;D=101.5;N=int(D*SR);rng=np.random.default_rng(3)
L=np.zeros(N);R=np.zeros(N)
bpm=106;b=60/bpm;s16=b/4
def add(x,t,g=1,pan=0):
    i=int(t*SR);j=min(N,i+len(x))
    if i>=N or j<=i:return
    L[i:j]+=x[:j-i]*g*(1-max(0,pan));R[i:j]+=x[:j-i]*g*(1+min(0,pan))
def env(n,a,r):t=np.arange(n)/SR;return np.minimum(1,t/a)*np.exp(-t/r)
def lpf(x,fc):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);X*=1/(1+(f/fc)**4);return np.fft.irfft(X,len(x))
def hpf(x,fc):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);X*=1/(1+(fc/np.maximum(f,1))**4);return np.fft.irfft(X,len(x))
def mtof(m):return 440*2**((m-69)/12)
n=int(.45*SR);t=np.arange(n)/SR
KICK=np.sin(2*np.pi*np.cumsum(45+120*np.exp(-t*30))/SR)*env(n,.001,.16);KICK+=.3*np.sin(2*np.pi*np.cumsum(200*np.exp(-t*60))/SR)*env(n,.0005,.01)
n2=int(.25*SR);CLAP=hpf(rng.standard_normal(n2),900)*env(n2,.001,.06)*.6
for k in (1,2):CLAP[int(k*.008*SR):]+=hpf(rng.standard_normal(n2-int(k*.008*SR)),1000)*env(n2-int(k*.008*SR),.001,.01)*.4
n3=int(.07*SR);SHK=hpf(rng.standard_normal(n3),6000)*env(n3,.003,.02)
n4=int(.12*SR);RIM=(np.sin(2*np.pi*1700*np.arange(n4)/SR)*.5+hpf(rng.standard_normal(n4),2000)*.5)*env(n4,.0005,.015)
def logdrum(m,d=.5):
    n=int(d*SR);t=np.arange(n)/SR;f=mtof(m)*(1+.6*np.exp(-t*40));x=np.sin(2*np.pi*np.cumsum(f)/SR);x=np.tanh(2.2*x)*env(n,.002,.18);return lpf(x,900)
def pluck(m,d=.35,br=3000):
    n=int(d*SR);t=np.arange(n)/SR;f=mtof(m);x=sum(np.sin(2*np.pi*f*h*t)/h**1.3 for h in range(1,7));return lpf(x*env(n,.002,.09),br)
def marimba(m,d=.6):
    n=int(d*SR);t=np.arange(n)/SR;f=mtof(m);return (np.sin(2*np.pi*f*t)+.25*np.sin(2*np.pi*f*4*t)*np.exp(-t*30))*env(n,.001,.22)
def pad(ms,d):
    n=int(d*SR);t=np.arange(n)/SR;x=sum(np.sin(2*np.pi*mtof(m)*t*(1+dt))for m in ms for dt in (-.003,.003));e=np.minimum(1,t/.4)*np.minimum(1,(d-t)/.4);return lpf(x*e,1800)/len(ms)
# progression (1 chord per bar): Fmaj7, G, Em7, Am
CH=[[53,57,60,64],[55,59,62,67],[52,55,59,62],[57,60,64,69]];BASS=[41,43,40,45]
bar=4*b;nb=int(D/bar)+1
MEL=[(0,76),(1.5,74),(2.5,72),(3,74),(6,72),(7,69)]  # in 8ths over 2 bars? (beats)
def drop(tt):return (15.75<tt<16.44) or (81.2<tt<81.8) or (98.5<tt)
for k in range(nb):
    t0=k*bar;ci=k%4;intro=t0<1.6
    add(pad(CH[ci],bar+.3),t0,.13)
    for st in range(16):
        tt=t0+st*s16+(0.012 if st%2 else 0)
        if tt>=D-1:continue
        dr=drop(tt)
        if not intro and not dr:
            if st in (0,6,8,14 if k%2 else 11):add(KICK,tt,.9)
            if st in (4,12):add(CLAP,tt,.55)
            if st in (3,7,10,15) and k%2==1:add(RIM,tt,.25,pan=.3)
            if st in (0,3,6,10,12) :add(logdrum(BASS[ci]+(12 if st==10 else 0)),tt,.5)
        add(SHK,tt,(.22 if st%4==2 else .11)*(0.6 if dr else 1),pan=-.25)
        if st in (2,5,10,13) and not dr and k>=2:
            for m in CH[ci][1:]:add(pluck(m+12,.3,2600),tt,.07,pan=.2)
    if k>=4 and k%2==0 and not intro:
        for bt,m in MEL:
            tt=t0+bt*b/2*1.0
            if not drop(tt):add(marimba(m-12 if k%8>=4 else m,.6),tt,.10,pan=-.15)
y=np.stack([L,R],1);y=np.tanh(y*1.1)
fi=int(.8*SR);y[:fi]*=np.linspace(0,1,fi)[:,None];fo=int(2.5*SR);y[-fo:]*=np.linspace(1,0,fo)[:,None]
y=y/np.max(np.abs(y))*.85
w=wave.open('music.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((y*32767).astype(np.int16).tobytes());w.close();print('ok')
