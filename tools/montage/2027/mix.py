import numpy as np,wave,json
SR=48000;DUR=33.2;N=int(DUR*SR)
def rd(f):
    w=wave.open(f);c=w.getnchannels();assert w.getframerate()==SR;x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768;return x.reshape(-1,c)
v=rd('a_lev3.wav')[:,0];V=np.zeros(N);V[:min(N,len(v))]=v[:N]
A=rd('inst.wav')[int(8.83*SR):]
def hp(x,fc=250):
    X=np.fft.rfft(x,axis=0);f=np.fft.rfftfreq(len(x),1/SR);H=1/(1+(fc/np.maximum(f,1))**4)
    return np.fft.irfft(X*(H[:,None] if X.ndim>1 else H),len(x),axis=0)
vr=np.sqrt(np.mean(hp(V)[np.abs(V)>0.02]**2))
g=vr/np.sqrt(np.mean(hp(A[:SR*33])**2))*10**(-7.5/20)
M=np.zeros((N,2));a=A[:N]*g;M[:len(a)]=a
fi=int(.2*SR);M[:fi]*=np.linspace(0,1,fi)[:,None];fo=int(1.5*SR);M[-fo:]*=np.linspace(1,0,fo)[:,None]
Wd=json.load(open('words_fin.json'));D=np.zeros(N)
for d in Wd:
    i=int(max(0,d['s']-0.1)*SR);j=min(N,int((d['e']+0.12)*SR));D[i:j]=1
k=int(.12*SR);D=np.convolve(D,np.ones(k)/k,'same');M*=(10**(-6*D/20))[:,None]
S=np.load('../ja/sfxlib2.npy',allow_pickle=True).item();X=np.zeros((N,2))
for t,ty,gg in json.load(open('sfx.json')):
    s=S[ty];i=max(0,int(t*SR));j=min(N,i+len(s));pan=((hash((t,ty))%100)/100-.5)*.4
    X[i:j,0]+=s[:j-i]*gg*(1-pan)*.48;X[i:j,1]+=s[:j-i]*gg*(1+pan)*.48
X*=(10**(-4*D/20))[:,None]
out=V[:,None]*np.array([1,1])+M+X;out=out*0.7
print('peak',np.max(np.abs(out)))
for nm,sig in [('voice',V[:,None]*.7),('music',M*.7),('sfx',X*.7)]:
    act=D>0.5;print(nm,'dB during words',round(20*np.log10(np.sqrt(np.mean(sig[act]**2))+1e-9),1),'outside',round(20*np.log10(np.sqrt(np.mean(sig[~act]**2))+1e-9),1))
out=np.clip(out,-1,1)
w=wave.open('mix_pre.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out*32767).astype(np.int16).tobytes());w.close();print('g',g)
def st(sig,w=int(.05*SR)):
    p=(sig**2).mean(1) if sig.ndim>1 else sig**2;n=len(p)//w;return 10*np.log10(p[:n*w].reshape(n,w).mean(1)+1e-12)
v=st(V);xs=st(X);mm=st(M)
print('voice 50ms p90',round(np.percentile(v,90),1),'sfx 50ms p99',round(np.percentile(xs,99),1),'max',round(xs.max(),1),'music p90',round(np.percentile(mm,90),1))
