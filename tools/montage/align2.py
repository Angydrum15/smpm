import numpy as np,wave,re,json
w=wave.open('vo_fast48.wav');sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
hop=int(.01*sr);db=20*np.log10(np.array([np.sqrt(np.mean(x[i:i+hop]**2)) for i in range(0,len(x)-hop,hop)])+1e-9)
sp=db>-38
segs=[];i=0;n=len(sp)
while i<n:
    if sp[i]:
        j=i
        while j<n and (sp[j] or (j+8<n and sp[j:j+8].any())):j+=1
        segs.append((i*.01,j*.01));i=j
    else:i+=1
segs=[s for s in segs if s[1]-s[0]>0.05]
toks=re.split(r'\s+',open('text.txt').read().strip());words=[]
for t in toks:
    if re.search(r'[\wÀ-ÿ0-9+]',t):words.append(t)
    elif words and t!='«':words[-1]+=' '+t
words=[w.replace('«','').strip() for w in words]
NUM={'24':'vingtquatre','31':'trenteetun','2026':'deuxmillevingtsix','iCloud':'aïcloud','Snapchat+':'snapchatplus'}
def wt(w):
    s=re.sub(r"[^\wÀ-ÿ0-9+]","",w);s=NUM.get(s,s);v=sum(1 for c in s.lower() if c in 'aeiouyéèêàâîôûù');return len(s)*0.6+v*0.9+0.6
def pb(w):
    if re.search(r'[.!?…»]$',w):return 2.5
    if re.search(r'[,:;]$',w):return 1.4
    return -0.6
W=np.array([wt(w) for w in words]);cw=np.concatenate([[0],np.cumsum(W)])
S=len(segs);N=len(words)
tot=sum(b-a for a,b in segs);r=tot/W.sum()
INF=1e18;dp=np.full((S+1,N+1),INF);bk=np.zeros((S+1,N+1),int);dp[0,0]=0
for i in range(1,S+1):
    a,b=segs[i-1];d=b-a
    for k in range(0,N+1):
        best=INF;bj=-1
        for j in range(max(0,k-14),k+1):
            if dp[i-1,j]>=INF:continue
            if j==k: c=dp[i-1,j]+3+ d*8
            else:
                e=r*(cw[k]-cw[j]);c=dp[i-1,j]+((d-e)/ (0.25+0.3*e))**2
                if k<N:c-=pb(words[k-1])*1.5
            if c<best:best=c;bj=j
        dp[i,k]=best;bk[i,k]=bj
k=N;assign=[]
for i in range(S,0,-1):
    j=bk[i,k];assign.append((i-1,j,k));k=j
assign.reverse();out=[None]*N
for si,j,k in assign:
    if j==k:continue
    a,b=segs[si];tw=cw[k]-cw[j];acc=a
    for q in range(j,k):
        d=(b-a)*W[q]/tw;out[q]={'w':words[q],'s':round(acc,3),'e':round(acc+d,3)};acc+=d
json.dump(out,open('words.json','w'),ensure_ascii=False)
open('words.js','w').write('window.WW='+json.dumps(out,ensure_ascii=False)+';')
print(S,N,r)
line=''
for o in out:
    line+=f"{o['w']}@{o['s']:.2f} "
    if re.search(r'[.!?…»]$',o['w']):print(line);line=''
print(line)
