import json,re,difflib,unicodedata,numpy as np
R=sorted(json.load(open('rec1.json'))+json.load(open('rec2.json')),key=lambda w:w['s'])
def nz(s):s=unicodedata.normalize('NFD',s.lower());return re.sub(r'[^a-z0-9]','',s)
# dedupe overlapping passes
D=[]
for w in R:
    if D and nz(D[-1]['w'])==nz(w['w']) and abs(D[-1]['s']-w['s'])<0.2:
        D[-1]['s']=(D[-1]['s']+w['s'])/2;continue
    D.append(dict(w))
R=D
# manual audited anchors
R+= [{'w':'Snapchat','s':17.5},{'w':'Plus','s':17.95},{'w':'CapCut','s':18.55},{'w':'Pro','s':19.2},{'w':'Roblox','s':26.95},{'w':'Xbox','s':27.45},{'w':'bien','s':28.0}]
R=sorted(R,key=lambda w:w['s'])
T=[t for t in open('text.txt').read().split() if re.search(r'[\wÀ-ÿ0-9+]',t)]
a=[nz(w) for w in T];b=[nz(w['w']) for w in R];n,m=len(a),len(b)
def sim(x,y):return difflib.SequenceMatcher(None,x,y).ratio() if x and y else 0
S=np.zeros((n+1,m+1));S[:,0]=-0.4*np.arange(n+1);S[0,:]=-0.3*np.arange(m+1);bt={}
for i in range(1,n+1):
    for j in range(1,m+1):
        s=sim(a[i-1],b[j-1]);mt=S[i-1,j-1]+(s*2-0.8 if s>=0.6 else -1.5)
        c=[(mt,0),(S[i-1,j]-0.4,1),(S[i,j-1]-0.3,2)];S[i,j],bt[i,j]=max(c)
i,j=n,m;anc={}
while i>0 and j>0:
    k=bt[i,j]
    if k==0:
        if sim(a[i-1],b[j-1])>=0.6:anc[i-1]=R[j-1]['s']
        i-=1;j-=1
    elif k==1:i-=1
    else:j-=1
st=[anc.get(k) for k in range(n)];last=-1
for k in range(n):
    if st[k] is not None:
        if st[k]<=last+0.04:st[k]=None
        else:last=st[k]
idx=[k for k in range(n) if st[k] is not None]
for k in range(n):
    if st[k] is None:
        p=max([q for q in idx if q<k],default=None);q2=min([q for q in idx if q>k],default=None)
        if p is None:st[k]=max(0,st[q2]-0.25*(q2-k))
        elif q2 is None:st[k]=st[p]+0.3*(k-p)
        else:
            L=[len(a[z])+2 for z in range(p,q2)];st[k]=st[p]+(st[q2]-st[p])*sum(L[:k-p])/sum(L)
out=[{'w':T[k],'s':round(st[k],3)} for k in range(n)]
for k in range(n):out[k]['e']=round(out[k+1]['s'] if k<n-1 else 33.1,3)
json.dump(out,open('words_fin.json','w'),ensure_ascii=False)
print(len(idx),'/',n);print(' '.join(f"{o['w']}{'*' if k in idx else ''}@{o['s']:.2f}" for k,o in enumerate(out)))
