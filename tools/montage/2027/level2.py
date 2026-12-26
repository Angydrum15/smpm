import numpy as np,wave,json
w=wave.open('a_eq.wav');sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
W=json.load(open('words_fin.json'));n=len(x)
T=-17.0
pts=[]
for wd in W:
    a=int(max(0,wd['s']-0.02)*sr);b=int(min(n/sr,wd['e']+0.02)*sr)
    if b-a<sr*0.04:b=a+int(sr*0.04)
    seg=x[a:b];r=np.sqrt(np.mean(seg**2))+1e-9
    # use loud part of word (top 50% frames) to avoid silence bias
    h=int(.02*sr);fr=[np.sqrt(np.mean(seg[i:i+h]**2)) for i in range(0,max(1,len(seg)-h),h)] or [r]
    fr=sorted(fr)[len(fr)//2:];r=np.sqrt(np.mean(np.square(fr)))+1e-9
    g=np.clip(T-20*np.log10(r),-8,18);pts.append(((a+b)/2/sr,g,wd['w']))
tt=np.array([p[0] for p in pts]);gg=np.array([p[1] for p in pts])
# smooth across neighbours lightly
gs=np.convolve(np.pad(gg,1,mode='edge'),[.25,.5,.25],'valid')
G=np.interp(np.arange(n)/sr,tt,gs)
k=int(.05*sr);G=np.convolve(np.pad(G,k,mode='edge'),np.ones(2*k+1)/(2*k+1),'valid')[:n]
y=x*10**(G/20)
o=wave.open('a_lev2_pre.wav','wb');o.setnchannels(1);o.setsampwidth(2);o.setframerate(sr);o.writeframes((np.clip(y*0.5,-1,1)*32767).astype(np.int16).tobytes());o.close()
for p,g in zip(pts,gs):
    if g>8:print(f"{p[0]:.1f} {p[2]} +{g:.1f}")
