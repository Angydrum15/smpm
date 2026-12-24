import numpy as np,wave,json
SR=48000;DUR=111.06;N=int(DUR*SR);SW=31.62
def rd(f):
    w=wave.open(f);c=w.getnchannels();assert w.getframerate()==SR;x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768;return x.reshape(-1,c)
v=rd('a_lev2.wav')[:,0];V=np.zeros(N);V[:min(N,len(v))]=v[:N]
A=rd('inst_cdp.wav')[int(23*SR):];B=rd('inst_cam.wav')[int(15*SR):]
def hp(x,fc=250):
    X=np.fft.rfft(x,axis=0);f=np.fft.rfftfreq(len(x),1/SR);H=1/(1+(fc/np.maximum(f,1))**4)
    return np.fft.irfft(X*(H[:,None] if X.ndim>1 else H),len(x),axis=0)
vr=np.sqrt(np.mean(hp(V)[np.abs(V)>0.02]**2))
def gain(m):return vr/np.sqrt(np.mean(hp(m[:SR*60])**2))*10**(-15/20)
M=np.zeros((N,2))
na=int(SW*SR);a=A[:na]*gain(A);M[:na]=a
f0=int((SW-1.6)*SR);M[f0:na]*=np.linspace(1,0,na-f0)[:,None]**1.5
fi=int(.25*SR);M[:fi]*=np.linspace(0,1,fi)[:,None]
b=B[:N-na]*gain(B);fb=int(.03*SR);b[:fb]*=np.linspace(0,1,fb)[:,None];M[na:na+len(b)]=b
fo=int(2.2*SR);M[-fo:]*=np.linspace(1,0,fo)[:,None]
# ---- ducking under voice
Wd=json.load(open('words_wh.json'));D=np.zeros(N)
for d in Wd:
    a=int(max(0,d['s']-0.12)*SR);b=min(N,int((d['e']+0.15)*SR));D[a:b]=1
k=int(.15*SR);D=np.convolve(D,np.ones(k)/k,'same')
M*=(10**(-4*D/20))[:,None]
# ---- riser (2.1 s) + soft boom
rng=np.random.default_rng(7);L=int(2.1*SR);tt=np.arange(L)/SR;R=np.zeros((L,2))
fc=400*(9000/400)**(tt/2.1)
for ch in range(2):
    n=rng.standard_normal(L);y=np.zeros(L);s=0
    al=1-np.exp(-2*np.pi*fc/SR)
    for i in range(L):s+=al[i]*(n[i]-s);y[i]=s
    y2=np.zeros(L);s=0;al2=1-np.exp(-2*np.pi*(fc*0.35)/SR)
    for i in range(L):s+=al2[i]*(y[i]-s);y2[i]=s
    R[:,ch]=y-y2
ph=2*np.pi*np.cumsum(220*(4**(tt/2.1)))/SR;tone=np.sin(ph)*0.25+np.sin(ph*1.5)*0.12
env=(tt/2.1)**2.6;R=(R/np.max(np.abs(R))+tone[:,None]*np.array([.9,1.1]))*env[:,None]
R[-int(.025*SR):]*=np.linspace(1,0,int(.025*SR))[:,None]
Lb=int(1.6*SR);tb=np.arange(Lb)/SR;fr=45+40*np.exp(-tb*9);bo=np.sin(2*np.pi*np.cumsum(fr)/SR)*np.exp(-tb*3.2)
th=rng.standard_normal(Lb)*np.exp(-tb*40);s=0;th2=np.zeros(Lb)
for i in range(Lb):s+=0.08*(th[i]-s);th2[i]=s
tail=rng.standard_normal((Lb,2))*np.exp(-tb*4)[:,None];tl=np.zeros_like(tail);s=np.zeros(2)
for i in range(Lb):s+=0.03*(tail[i]-s);tl[i]=s
Bo=(bo*1.0+th2*2.5)[:,None]*np.array([1,1])+tl*1.2
vp=np.percentile(np.abs(V[np.abs(V)>0.02]),99)
r0=na-L;X=np.zeros((N,2));X[r0:na]+=R/np.max(np.abs(R))*vp*0.42;X[na:na+Lb]+=Bo/np.max(np.abs(Bo))*vp*0.75
# ---- sfx
S=np.load('../ja/sfxlib2.npy',allow_pickle=True).item()
for t,ty,g in json.load(open('sfx.json')):
    if g<=0:continue
    s=S[ty];i=max(0,int(t*SR));j=min(N,i+len(s));pan=((hash((t,ty))%100)/100-.5)*.4
    X[i:j,0]+=s[:j-i]*g*(1-pan)*.34;X[i:j,1]+=s[:j-i]*g*(1+pan)*.34
out=V[:,None]*np.array([1,1])+M+X
out=out/np.max(np.abs(out))*.9
w=wave.open('mix_pre.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out*32767).astype(np.int16).tobytes());w.close()
print('gains',gain(A),gain(B))
