import numpy as np,onnxruntime as ort,sys
NF=6144;HOP=1024;DF=3072;DT=256;CH=HOP*(DT-1);TR=NF//2;GEN=CH-2*TR
win=np.hanning(NF+1)[:-1].astype(np.float32)
def stft(x):  # x [2,L] -> [2,F,T] complex
    xp=np.pad(x,((0,0),(NF//2,NF//2)),mode='reflect')
    T=1+(xp.shape[1]-NF)//HOP
    idx=np.arange(NF)[None,:]+HOP*np.arange(T)[:,None]
    fr=xp[:,idx]*win
    return np.fft.rfft(fr,axis=-1).transpose(0,2,1)
def istft(S,L):
    fr=np.fft.irfft(S.transpose(0,2,1),n=NF,axis=-1)*win
    T=fr.shape[1];n=NF+HOP*(T-1);out=np.zeros((2,n));ws=np.zeros(n)
    for t in range(T):out[:,t*HOP:t*HOP+NF]+=fr[:,t];ws[t*HOP:t*HOP+NF]+=win**2
    out/=np.maximum(ws,1e-8);return out[:,NF//2:NF//2+L]
so=ort.SessionOptions();so.intra_op_num_threads=4
s=ort.InferenceSession('inst.onnx',so)
def run(w):
    S=stft(w)[:,:DF,:]
    X=np.stack([S[0].real,S[0].imag,S[1].real,S[1].imag])[None].astype(np.float32)
    Y=s.run(None,{'input':X})[0][0]
    Z=np.zeros((2,NF//2+1,DT),complex);Z[0,:DF]=Y[0]+1j*Y[1];Z[1,:DF]=Y[2]+1j*Y[3]
    return istft(Z,CH)
x=np.fromfile('song44.raw',np.float32).reshape(-1,2).T.astype(np.float64)
L=x.shape[1];pad=GEN-L%GEN
xp=np.concatenate([np.zeros((2,TR)),x,np.zeros((2,pad)),np.zeros((2,TR))],1)
outs=[]
for i in range(0,xp.shape[1]-CH+1,GEN):
    w=xp[:,i:i+CH]
    y=(run(w)-run(-w))*.5
    outs.append(y[:,TR:-TR]);print(i//GEN,flush=True,end=' ')
inst=np.concatenate(outs,1)[:,:L]*1.022
inst.T.astype(np.float32).tofile('inst44.raw');print('done',np.abs(inst).max())
