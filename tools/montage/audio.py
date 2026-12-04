import numpy as np,json,wave
SR=48000;rng=np.random.default_rng(7)
def t_(d):return np.arange(int(d*SR))/SR
def env(n,a=.005,r=.2):
    t=np.arange(n)/SR;e=np.minimum(1,t/max(a,1e-4))*np.exp(-t/r);return e
def lp(x,k=.1):
    y=np.zeros_like(x);acc=0.
    for i in range(len(x)):acc+=k*(x[i]-acc);y[i]=acc
    return y
def lpf(x,fc):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);X*=1/(1+(f/fc)**4);return np.fft.irfft(X,len(x))
def hpf(x,fc):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);X*=1/(1+(fc/np.maximum(f,1))**4);return np.fft.irfft(X,len(x))
def bpf(x,lo,hi):return hpf(lpf(x,hi),lo)
def sweep(f0,f1,d,shape=1):
    t=t_(d);f=f0*(f1/f0)**((t/d)**shape);return np.sin(2*np.pi*np.cumsum(f)/SR)
def noise(d):return rng.standard_normal(int(d*SR))
def nrm(x,p=.9):return x/(np.max(np.abs(x))+1e-9)*p
S={}
d=.9;S['boom']=nrm(sweep(120,38,d,.5)*env(int(d*SR),.002,.28)+.5*lpf(noise(d),300)*env(int(d*SR),.001,.08))
d=.5;S['impact']=nrm(sweep(180,50,d,.4)*env(int(d*SR),.001,.12)+.6*bpf(noise(d),200,4000)*env(int(d*SR),.001,.04))
def wh(d,lo,hi,peak=.6):
    n=int(d*SR);t=np.arange(n)/n;e=np.sin(np.pi*np.clip(t/peak,0,1)*.5)**2*np.where(t<peak,1,np.exp(-(t-peak)*8));
    x=noise(d);out=np.zeros(n);seg=2048
    for i in range(0,n,seg):
        c=lo*(hi/lo)**(i/n);out[i:i+seg]=bpf(x[i:i+seg] if len(x[i:i+seg])==seg else np.pad(x[i:i+seg],(0,seg-len(x[i:i+seg]))),c*.6,c*1.6)[:len(out[i:i+seg])]
    return nrm(lpf(out,9000)*e,.8)
S['whoosh']=wh(.55,300,3500,.65);S['whoosh2']=wh(.4,1500,400,.4);S['swish']=wh(.3,800,6000,.5)
d=.18;S['pop']=nrm(sweep(500,1400,d,.3)*env(int(d*SR),.001,.035));S['pop2']=nrm(sweep(700,1900,d,.3)*env(int(d*SR),.001,.03))
d=.6;S['stamp']=nrm(.9*sweep(140,55,d,.3)*env(int(d*SR),.001,.1)+bpf(noise(d),150,2500)*env(int(d*SR),.001,.05))
d=.25;S['flip']=nrm(bpf(noise(d),1000,6000)*env(int(d*SR),.002,.03)+.4*bpf(noise(d),2000,8000)*np.roll(env(int(d*SR),.002,.02),int(.06*SR)))
d=.32;S['paper']=nrm(bpf(noise(d),1500,7000)*env(int(d*SR),.03,.08)*(1+.5*np.sin(2*np.pi*35*t_(d))))
def bell(fs,d,r):
    t=t_(d);x=sum(a*np.sin(2*np.pi*f*t) for f,a in fs);return nrm(x*env(len(t),.002,r))
S['ding']=bell([(1320,1),(2640,.4),(3960,.15)],1.2,.35)
S['shine']=nrm(sum(bell([(f,1)],1.0,.25)*np.pad(np.ones(int(1.0*SR)-int(i*.05*SR)),(int(i*.05*SR),0))[:int(1.0*SR)] for i,f in enumerate([1760,2217,2637,3520,4186])))*.8
S['success']=nrm(np.concatenate([bell([(880,1),(1760,.3)],.12,.1)[:int(.1*SR)],bell([(1318,1),(2636,.3)],.6,.25)]))
S['error']=nrm(np.concatenate([np.sign(np.sin(2*np.pi*220*t_(.13)))*env(int(.13*SR),.002,.1),np.sign(np.sin(2*np.pi*165*t_(.25)))*env(int(.25*SR),.002,.15)])*.5)
S['error']=lpf(S['error'],2500)
d=.06;S['click']=nrm(bpf(noise(d),2000,9000)*env(int(d*SR),.0005,.006))
d=.05;S['key']=nrm(bpf(noise(d),1200,7000)*env(int(d*SR),.0005,.008)+.3*np.sin(2*np.pi*180*t_(d))*env(int(d*SR),.0005,.01))
d=.1;S['tick']=nrm(np.sin(2*np.pi*2400*t_(d))*env(int(d*SR),.0005,.012))
d=.12;S['blip']=nrm(np.sin(2*np.pi*1000*t_(d))*env(int(d*SR),.001,.04))
S['coin']=nrm(np.concatenate([bell([(1975,1)],.08,.05)[:int(.07*SR)],bell([(2637,1),(5274,.3)],.6,.2)]))
d=.35;S['slash']=nrm(wh(d,6000,900,.2)+.5*sweep(2000,300,d)*env(int(d*SR),.001,.05))
d=.8;S['down']=nrm(sweep(600,90,d,1)*env(int(d*SR),.01,.35)*.8)
t=t_(1.0);S['alarm']=nrm(np.sin(2*np.pi*(700+250*np.sign(np.sin(2*np.pi*4*t)))*t)*env(len(t),.01,.5)*.6)
S['alarm']=lpf(S['alarm'],3000)
d=1.4;S['riser']=nrm((wh(d,200,6000,.95)+.3*sweep(150,900,d,1))*np.linspace(.2,1,int(d*SR)))
d=.3;g=noise(d)*(np.sin(2*np.pi*60*t_(d))>0);S['glitch']=nrm(bpf(g,400,6000)*env(int(d*SR),.001,.12)+.4*np.sign(np.sin(2*np.pi*90*t_(d)))*env(int(d*SR),.001,.06))
S['notif']=nrm(np.concatenate([bell([(1568,1),(3136,.2)],.1,.06)[:int(.09*SR)],bell([(2093,1),(4186,.2)],.5,.15)]))
d=.35;S['thud']=nrm(sweep(110,45,d,.3)*env(int(d*SR),.001,.09))
d=1.2;S['confetti']=nrm(sum(np.roll(bpf(noise(.05),2000,8000)*env(int(.05*SR),.001,.01),0) if False else 0 for _ in range(1))+np.zeros(int(d*SR)))
cf=np.zeros(int(1.2*SR))
for i in range(40):
    p=int(rng.uniform(0,1.0)*SR);s=bpf(noise(.04),2500,9000)*env(int(.04*SR),.0005,.008);cf[p:p+len(s)]+=s*rng.uniform(.3,1)*(1-p/len(cf))
S['confetti']=nrm(cf+.3*S['shine'][:len(cf)] if len(S['shine'])>=len(cf) else cf)
np.save('sfxlib.npy',S,allow_pickle=True);print(len(S))
