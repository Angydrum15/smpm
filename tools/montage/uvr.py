import numpy as np,wave,onnxruntime as ort,sys,time
NF=6144;HOP=1024;DF=3072;DT=256
sess=ort.InferenceSession('../models/UVR_MDXNET_Main.onnx',providers=['CPUExecutionProvider'])
w=wave.open('song44.wav');sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,2).astype(np.float32).T/32768
win=(0.5-0.5*np.cos(2*np.pi*np.arange(NF)/NF)).astype(np.float32)
def stft(a):  # a: (2,L) -> (2,F,T) center=True reflect
    p=np.pad(a,((0,0),(NF//2,NF//2)),mode='reflect');T=1+(p.shape[1]-NF)//HOP
    idx=np.arange(NF)[None,:]+HOP*np.arange(T)[:,None]
    return np.stack([np.fft.rfft(p[c][idx]*win,axis=1).T for c in range(2)])
def istft(S,L):
    out=[]
    for c in range(2):
        fr=np.fft.irfft(S[c].T,NF,axis=1)*win;T=fr.shape[0];n=NF+HOP*(T-1)
        y=np.zeros(n,np.float32);ws=np.zeros(n,np.float32)
        for i in range(T):y[i*HOP:i*HOP+NF]+=fr[i];ws[i*HOP:i*HOP+NF]+=win**2
        y=y/np.maximum(ws,1e-8);out.append(y[NF//2:NF//2+L])
    return np.stack(out)
chunk=HOP*(DT-1);trim=NF//2;gen=chunk-2*trim
L=x.shape[1];pad=gen-L%gen
xp=np.concatenate([np.zeros((2,trim),np.float32),x,np.zeros((2,pad+trim),np.float32)],1)
voc=np.zeros_like(xp)
def run(seg):
    S=stft(seg)[:,:DF,:];inp=np.stack([S[0].real,S[0].imag,S[1].real,S[1].imag])[None].astype(np.float32);o=sess.run(None,{'input':inp})[0][0]
    Sv=np.zeros((2,NF//2+1,DT),np.complex64);Sv[0,:DF]=o[0]+1j*o[1];Sv[1,:DF]=o[2]+1j*o[3];return istft(Sv,chunk)
t0=time.time()
for i in range(0,xp.shape[1]-chunk+1,gen):
    seg=xp[:,i:i+chunk];y=(run(seg)-run(-seg))/2;voc[:,i+trim:i+chunk-trim]=y[:,trim:-trim]
voc=voc[:,trim:trim+L]
print('time',time.time()-t0)
def wr(f,a):
    a=np.clip(a.T,-1,1);wo=wave.open(f,'wb');wo.setnchannels(2);wo.setsampwidth(2);wo.setframerate(sr);wo.writeframes((a*32767).astype(np.int16).tobytes());wo.close()
ib=x-voc;sc=0.95/max(1e-9,np.abs(ib).max());open('inst_scale.txt','w').write(str(sc));wr('uvr_stemA.wav',voc*sc);wr('uvr_stemB.wav',ib*sc)
