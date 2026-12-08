import numpy as np,wave,json
SR=48000;DUR=75.4;N=int(DUR*SR)
def rd(f):
    w=wave.open(f);c=w.getnchannels();x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768;assert w.getframerate()==SR,w.getframerate();return x.reshape(-1,c)
v=rd('vo_fast.wav')[:,0];V=np.zeros(N);V[:len(v)]=v[:N]
m=rd('../vrf/inst.wav');M=np.zeros((N,2));M[:min(N,len(m))]=m[:N]
def hp(x,fc=250):
    X=np.fft.rfft(x,axis=0);f=np.fft.rfftfreq(len(x),1/SR);X*=(1/(1+(fc/np.maximum(f,1))**4))[:,None] if X.ndim>1 else 1/(1+(fc/np.maximum(f,1))**4);return np.fft.irfft(X,len(x),axis=0)
vs=V[np.abs(V)>0.02];vr=np.sqrt(np.mean(hp(V)[np.abs(V)>0.02]**2))
sg=rd('../vrf/song.wav')[:N];sc=float(open('../vrf/inst_scale.txt').read());mr=np.sqrt(np.mean(hp(sg)**2))*sc
G=vr/mr*10**(-14/20);print('music gain',G)
S=np.load('sfxlib2.npy',allow_pickle=True).item();X=np.zeros((N,2))
SUB={'ding':('whs2',.7),'shine':('whs3',.8),'blip':('click',.9),'tick':('click',.7),'notif':('notif',.55),'coin':('coin',.55),'success':('success',.7),
     'whoosh':('whs1',1.35),'whoosh2':('whs2',1.35),'swish':('whs3',1.3),'riser':('riser2',1.1),'pop2':('popup',1.0),'key':('typew',.9),'click':('click',1.3),'boom':('boomdeep',1.45),'impact':('impact',1.15),'alarm':('alarm',.7)}
for t,ty,g in json.load(open('sfx.json')):
    if ty in SUB:ty,gm=SUB[ty];g*=gm
    s=S[ty];i=int(t*SR)
    if i<0:i=0
    j=min(N,i+len(s));pan=((hash((t,ty))%100)/100-.5)*.4
    X[i:j,0]+=s[:j-i]*g*(1-pan)*.40;X[i:j,1]+=s[:j-i]*g*(1+pan)*.40
fo=int(2.0*SR);M[-fo:]*=np.linspace(1,0,fo)[:,None];fi=int(.3*SR);M[:fi]*=np.linspace(0,1,fi)[:,None]
out=V[:,None]*np.array([1,1])+M*G+X
out=out/np.max(np.abs(out))*.9
w=wave.open('mix_pre.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out*32767).astype(np.int16).tobytes());w.close()
