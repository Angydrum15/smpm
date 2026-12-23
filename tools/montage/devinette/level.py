import numpy as np,wave
w=wave.open('a_dn.wav');sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
h=int(.05*sr);n=len(x)//h
r=np.array([np.sqrt(np.mean(x[i*h:(i+1)*h]**2)) for i in range(n)])+1e-9
# speech level: RMS over 1.2 s window of only active frames
db=20*np.log10(r);act=db>-42
L=np.zeros(n);W=12
for i in range(n):
    a,b=max(0,i-W),min(n,i+W+1);m=act[a:b]
    L[i]=10*np.log10(np.mean(r[a:b][m]**2)) if m.sum()>3 else np.nan
# fill nans by nearest
idx=np.arange(n);good=~np.isnan(L);L=np.interp(idx,idx[good],L[good])
T=-16.0;g=np.clip(T-L,-6,14)
# smooth gain (≈0.6 s)
k=np.ones(13)/13;g=np.convolve(np.pad(g,6,mode='edge'),k,'valid')
G=10**(np.interp(np.arange(len(x)),idx*h+h/2,g)/20)
y=x*G
# soft limiter
y=np.tanh(y*1.4)/1.4*0.98
o=wave.open('a_lev.wav','wb');o.setnchannels(1);o.setsampwidth(2);o.setframerate(sr);o.writeframes((np.clip(y,-1,1)*32767).astype(np.int16).tobytes());o.close()
for t in range(0,111,5):print(f'{t}:{g[int(t/0.05)] if t/0.05<n else 0:+.1f}',end=' ')
