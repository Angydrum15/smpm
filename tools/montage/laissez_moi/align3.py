# Syllable-nucleus forced alignment (numpy only): text syllables <-> detected vowel peaks
import numpy as np,wave,re,json,sys
w=wave.open('vo_fast.wav');sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
if w.getnchannels()>1:x=x.reshape(-1,w.getnchannels()).mean(1)
hop=int(.01*sr);win=int(.03*sr);nf=(len(x)-win)//hop
F=np.stack([x[i*hop:i*hop+win] for i in range(nf)])*np.hanning(win)
S=np.abs(np.fft.rfft(F,axis=1))**2;fr=np.fft.rfftfreq(win,1/sr)
band=S[:,(fr>300)&(fr<2500)].sum(1);tot=S.sum(1)
eb=10*np.log10(band+1e-10);et=10*np.log10(tot+1e-10)
k=np.ones(5)/5;ebs=np.convolve(eb,k,'same')
ref=np.percentile(et,95);sp=et>ref-35
# silences >= 0.13 s split speech segments
segs=[];i=0
while i<nf:
    if sp[i]:
        j=i
        while j<nf and (sp[j] or (j+13<nf and sp[j:j+13].any())):j+=1
        if j-i>=6:segs.append((i,j))
        i=j
    else:i+=1
# nuclei: local maxima of smoothed band energy, prominent, inside speech
nuc=[]
for i in range(3,nf-3):
    if not sp[i]:continue
    lo,hi=max(0,i-6),min(nf,i+7)
    if ebs[i]<ebs[lo:hi].max():continue
    L=ebs[max(0,i-12):i].min() if i>0 else ebs[i];R=ebs[i+1:i+13].min()
    if ebs[i]-max(L,R)<2.0 and ebs[i]-min(L,R)<4.0:continue
    if ebs[i]<ref-30:continue
    if nuc and i-nuc[-1]<7:
        if ebs[i]>ebs[nuc[-1]]:nuc[-1]=i
        continue
    nuc.append(i)
nuc=np.array(nuc)
# text
toks=re.split(r'\s+',open('text.txt').read().strip());words=[]
for t in toks:
    if re.search(r'[\wÀ-ÿ0-9+]',t):words.append(t)
    elif words:words[-1]+=' '+t
OV={'daniella':4,'apple':2,'xbox':2,'icloud':2,'iphone':2,'whatsapp':2,'playstation':3,'snapchat':2,'capcut':2,'roblox':2,'the':1,'store':1,'pro':1,'music':2,'money':2,'airtel':2,'cinq':1,'gars':1,'moi':1,'trois':1}
def syl(w):
    s=re.sub(r"[^\wÀ-ÿœæ']","",w.lower());base=s.split("'")[-1]
    if base in OV:return OV[base]
    g=re.findall(r"[aeiouyàâäéèêëîïôöùûüœæ]+",s);n=len(g)
    if n>1 and re.search(r"[^aeiouyé]es?$",s):n-=1
    return max(1,n)
SY=np.array([syl(w) for w in words]);cs=np.concatenate([[0],np.cumsum(SY)])
def pb(w):
    if re.search(r'[.!?…»]$',w):return 3.0
    if re.search(r'[,:;]$',w):return 1.6
    return -0.8
segN=[int(((nuc>=a)&(nuc<b)).sum()) for a,b in segs]
M=len(segs);NW=len(words);INF=1e18
dp=np.full((M+1,NW+1),INF);bk=np.zeros((M+1,NW+1),int);dp[0,0]=0
for s in range(1,M+1):
    n=segN[s-1];d=(segs[s-1][1]-segs[s-1][0])/100
    for kk in range(NW+1):
        best=INF;bj=-1
        for j in range(max(0,kk-30),kk+1):
            if dp[s-1,j]>=INF:continue
            if j==kk:c=dp[s-1,j]+4+n*2
            else:
                m=cs[kk]-cs[j];c=dp[s-1,j]+(m-n)**2/(n+3)+((d-m*.17)**2)*.5
                if kk<NW:c-=pb(words[kk-1])*1.2
            if c<best:best=c;bj=j
        dp[s,kk]=best;bk[s,kk]=bj
kk=NW;asg=[]
for s in range(M,0,-1):
    j=bk[s,kk];asg.append((s-1,j,kk));kk=j
asg.reverse();out=[None]*NW
for si,j,kk in asg:
    if j==kk:continue
    a,b=segs[si];nn=nuc[(nuc>=a)&(nuc<b)];m=cs[kk]-cs[j]
    starts=[]
    for q in range(j,kk):
        c=cs[q]-cs[j]
        if q==j:st=a
        elif len(nn)>0:
            pos=c*len(nn)/m;i0=int(np.floor(pos));fr_=pos-i0
            tn=nn[min(i0,len(nn)-1)] if fr_<.5 or i0+1>=len(nn) else nn[i0+1]
            # onset = midpoint between previous nucleus and this one, biased to this one
            pi=np.searchsorted(nn,tn)-1
            st=int(tn-min(9,(tn-nn[pi])*.45)) if pi>=0 else max(a,tn-8)
        else:st=a+(b-a)*c/m
        st=max(st,starts[-1]+5 if starts else a);starts.append(st)
    for q,st in zip(range(j,kk),starts):
        en=starts[q-j+1] if q+1<kk else b
        out[q]={'w':words[q],'s':round(st/100,3),'e':round(en/100,3)}
json.dump(out,open('words.json','w'),ensure_ascii=False)
open('words.js','w').write('window.WW='+json.dumps(out,ensure_ascii=False)+';')
print('segs',M,'nuclei',len(nuc),'syll',int(SY.sum()))
for (a,b),n,(si,j,kk) in zip(segs,segN,asg):print(f'{a/100:6.2f}-{b/100:6.2f} nuc={n:3d} syl={cs[kk]-cs[j]:3d} ',' '.join(words[j:kk]))
