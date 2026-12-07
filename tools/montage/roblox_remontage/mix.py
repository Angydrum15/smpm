import numpy as np,wave,json
SR=48000;DUR=37.2;N=int(DUR*SR)
w=wave.open('a16.wav');A=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float).reshape(-1,2)/32768
O=np.zeros((N,2));O[:min(N,len(A))]=A[:N]
S=np.load('../casier/sfxlib2.npy',allow_pickle=True).item();X=np.zeros((N,2))
SUB={'shine':('whs3',.8),'tick':('click',.7),'notif':('notif',.55),'coin':('coin',.55),'success':('success',.7),'riser':('riser2',1.1),'click':('click',1.2),'impact':('impact',1.1)}
for t,ty,g in json.load(open('sfx.json')):
    if ty in SUB:ty,gm=SUB[ty];g*=gm
    s=S[ty];i=max(0,int(t*SR));j=min(N,i+len(s));pan=((hash((t,ty))%100)/100-.5)*.4
    X[i:j,0]+=s[:j-i]*g*(1-pan)*.17;X[i:j,1]+=s[:j-i]*g*(1+pan)*.34
out=O+X;out=out/np.max(np.abs(out))*.9
w=wave.open('mix_pre.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out*32767).astype(np.int16).tobytes());w.close()
