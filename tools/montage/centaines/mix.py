import numpy as np,wave,json
SR=48000;DUR=40.99;N=int(DUR*SR)
def rd(f):
    w=wave.open(f);c=w.getnchannels();assert w.getframerate()==SR;x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768;return x.reshape(-1,c)
v=rd('a_lev2.wav')[:,0];V=np.zeros(N);V[:min(N,len(v))]=v[:N]
A=rd('inst.wav')[int(45*SR):]
def hp(x,fc=250):
    X=np.fft.rfft(x,axis=0);f=np.fft.rfftfreq(len(x),1/SR);H=1/(1+(fc/np.maximum(f,1))**4)
    return np.fft.irfft(X*(H[:,None] if X.ndim>1 else H),len(x),axis=0)
vr=np.sqrt(np.mean(hp(V)[np.abs(V)>0.02]**2))
g=vr/np.sqrt(np.mean(hp(A[:SR*40])**2))*10**(-14/20)
M=np.zeros((N,2));a=A[:N]*g;M[:len(a)]=a
fi=int(.2*SR);M[:fi]*=np.linspace(0,1,fi)[:,None];fo=int(1.5*SR);M[-fo:]*=np.linspace(1,0,fo)[:,None]
Wd=json.load(open('words_wh.json'));D=np.zeros(N)
for d in Wd:
    i=int(max(0,d['s']-0.1)*SR);j=min(N,int((d['e']+0.12)*SR));D[i:j]=1
k=int(.12*SR);D=np.convolve(D,np.ones(k)/k,'same');M*=(10**(-4*D/20))[:,None]
S=np.load('../ja/sfxlib2.npy',allow_pickle=True).item();X=np.zeros((N,2))
for t,ty,gg in json.load(open('sfx.json')):
    s=S[ty];i=max(0,int(t*SR));j=min(N,i+len(s));pan=((hash((t,ty))%100)/100-.5)*.4
    X[i:j,0]+=s[:j-i]*gg*(1-pan)*.40;X[i:j,1]+=s[:j-i]*gg*(1+pan)*.40
out=V[:,None]*np.array([1,1])+M+X;out=out/np.max(np.abs(out))*.9
w=wave.open('mix_pre.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out*32767).astype(np.int16).tobytes());w.close();print('g',g)
