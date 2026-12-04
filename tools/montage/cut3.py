import numpy as np,wave,json,sys
KEEPS=float(sys.argv[1]);EXTRA=float(sys.argv[2]);out_wav=sys.argv[3]
w=wave.open('vo_raw.wav');sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
hop=int(.01*sr);fr=np.array([np.sqrt(np.mean(x[i:i+hop]**2)) for i in range(0,len(x)-hop,hop)]);db=20*np.log10(fr+1e-9)
sp=db>-40;segs=[];inS=False
for i,v in enumerate(sp):
    if v and not inS:s=i;inS=True
    if not v and inS:segs.append([s,i]);inS=False
if inS:segs.append([s,len(sp)])
m=[]
for a,b in segs:
    if m and a-m[-1][1]<8:m[-1][1]=b
    else:m.append([a,b])
out=[];KEEP=int(KEEPS*sr);mp=[];pos=0
for i,(a,b) in enumerate(m):
    a=max(0,a*hop-int(.04*sr));b=min(len(x),b*hop+int(.06*sr))
    mp.append([a/sr,b/sr,pos/sr]);out.append(x[a:b]);pos+=b-a
    if i<len(m)-1:
        gap=(m[i+1][0]-m[i][1])*hop;g=min(gap,KEEP+int(EXTRA*sr*(gap>.5*sr)));out.append(np.zeros(g));pos+=g
y=np.concatenate(out)
wo=wave.open(out_wav,'wb');wo.setnchannels(1);wo.setsampwidth(2);wo.setframerate(sr);wo.writeframes((np.clip(y,-1,1)*32767).astype(np.int16).tobytes());wo.close()
json.dump(mp,open(out_wav+'.map.json','w'));print(len(x)/sr,len(y)/sr,len(m))
