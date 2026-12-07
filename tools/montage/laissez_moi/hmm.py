# Flat-start HMM forced aligner (numpy only). Phone classes: V vowel, S sibilant, P plosive, N nasal/liquid, F fricative, _ silence
import numpy as np,wave,re,json,sys
WAV=sys.argv[1];OUT=sys.argv[2] if len(sys.argv)>2 else 'words.json'
w=wave.open(WAV);sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
if w.getnchannels()>1:x=x.reshape(-1,w.getnchannels()).mean(1)
hop=int(.01*sr);win=int(.025*sr);nf=(len(x)-win)//hop
idx=np.arange(win)[None,:]+hop*np.arange(nf)[:,None];Fm=x[idx]*np.hanning(win)
S=np.abs(np.fft.rfft(Fm,axis=1))**2+1e-10;fr=np.fft.rfftfreq(win,1/sr)
def b(a,c):return S[:,(fr>=a)&(fr<c)].sum(1)
tot=S.sum(1);E=10*np.log10(tot);E=E-np.percentile(E,95)
f1=10*np.log10(b(80,350)/tot);f2=10*np.log10(b(350,2000)/tot);f3=10*np.log10(b(2000,4500)/tot);f4=10*np.log10(b(4500,11000)/tot)
cen=np.log((S*fr).sum(1)/tot+1)
dE=np.gradient(np.convolve(E,np.ones(3)/3,'same'))
X=np.stack([E,f1,f2,f3,f4,cen,dE],1)
X=(X-X.mean(0))/X.std(0)
X=np.stack([np.convolve(X[:,i],np.ones(3)/3,'same') for i in range(X.shape[1])],1)
# ---- text -> phone classes
toks=re.split(r'\s+',open('text.txt').read().strip());words=[]
for t in toks:
    if re.search(r'[\wÀ-ÿ0-9+]',t):words.append(t)
    elif words:words[-1]+=' '+t
OV={'icloud':'VPNVP','iphone':'VFVN','whatsapp':'NVPSVP','playstation':'PNVSPVSV','snapchat':'SNVPSVP','capcut':'PVPPVP','xbox':'VPSPVPS','apple':'VPN','store':'SPVN','the':'SV','archange':'VNSVS','airtel':'VNPVN','money':'NVNV','music':'NVSVP','pro':'PNV','roblox':'NVPNVPS','daniella':'PVNVNV','bakota':'PVPVPV','draguage':'PNVPVS','cinq':'SVP','gars':'PV','moi':'NNV','trois':'PNNV','plus':'PNV','dans':'PV','jours':'SVN','tous':'PV','argent':'VNSV','enfant':'VFV','sœur':'SVN','store,':'SPVN','france':'FNVS','chambre':'SVPN','les':'NV','des':'PV','mes':'NV','est':'V','et':'V','fait':'FV','avec':'VFVP','alors':'VNVN','autres':'VPN','déjà':'PVSV','gabonais':'PVPVNV','actuellement':'VPPVVNVNV'}
VOW='aeiouyàâäéèêëîïôöùûüœæ'
def g2p(w):
    s=re.sub(r"[^a-zà-ÿœæ']","",w.lower())
    parts=s.split("'");res=''
    for k,p in enumerate(parts):
        if not p:continue
        if p in OV:res+=OV[p];continue
        if k<len(parts)-1:   # elided prefix: qu' -> P, l' -> N, d' -> P, n' -> N, j' -> S, m' -> N, s' -> S
            res+={'qu':'P','l':'N','d':'P','n':'N','j':'S','m':'N','s':'S','c':'S','t':'P','jusqu':'SVSP'}.get(p,'P');continue
        q=p
        q=re.sub(r'(?<=[^aeiouy])es$','',q);q=re.sub(r'(?<=[^aeiouy])e$','',q) if len(q)>3 else q
        q=re.sub(r'[stdxzp]$','',q) if len(q)>2 else q
        q=re.sub(r'^h','',q);out='';i=0
        while i<len(q):
            c=q[i];nx=q[i+1] if i+1<len(q) else ''
            if q[i:i+2] in('ch','sh'):out+='S';i+=2;continue
            if q[i:i+2]=='qu':out+='P';i+=2;continue
            if q[i:i+2]=='ph':out+='F';i+=2;continue
            if q[i:i+2]=='gn':out+='N';i+=2;continue
            if q[i:i+2]=='gu' and q[i+2:i+3] and q[i+2] in VOW:out+='P';i+=2;continue
            if c in VOW:
                if not out.endswith('V'):out+='V'
                i+=1
                if q[i:i+1] in('n','m') and not (q[i+1:i+2] and q[i+1] in VOW+'nm'):i+=1   # nasal vowel
                continue
            if c=='c':out+='S' if nx in('e','i','y') else 'P'
            elif c=='g':out+='S' if nx in('e','i','y') else 'P'
            elif c in 'sjzç':out+='S' if not out.endswith('S') else ''
            elif c=='x':out+='PS'
            elif c in 'ptbdkq':out+='P' if not out.endswith('P') or c!=q[i-1] else ''
            elif c in 'fv':out+='F'
            elif c in 'mnlrw':out+='N' if not (out.endswith('N') and c==q[i-1]) else ''
            elif c=='h':pass
            i+=1
        res+=out or 'V'
    return res
PH=[g2p(w) for w in words]
for i,w in enumerate(words):
    if w=='plus,' and i>0 and words[i-1].lower()=='snapchat':PH[i]='PNVS'
# ---- state graph: per phone, MIN substates; optional silence after each word
MIN={'V':3,'S':3,'P':2,'N':2,'F':3,'_':2}
cls=[];wstart=[];last=[];isil=[]
for wi,p in enumerate(PH):
    wstart.append(len(cls))
    for c in p:
        for m in range(MIN[c]):cls.append(c);last.append(m==MIN[c]-1);isil.append(False)
    # optional silence
    for m in range(MIN['_']):cls.append('_');last.append(m==MIN['_']-1);isil.append(True)
C='VSPNF_';ci=np.array([C.index(c) for c in cls]);last=np.array(last);isil=np.array(isil);NS=len(cls)
wend_sil=np.array([wstart[i+1]-MIN['_'] if i+1<len(wstart) else NS-MIN['_'] for i in range(len(PH))])
# skip edges: from last real state of word (index wend_sil-1) directly to next word start (or end)
skip_from=wend_sil-1;skip_to=np.array(wstart[1:]+[NS])
pun=np.array([3.0 if re.search(r'[.!?…]$',w) else 1.5 if re.search(r'[,;:]$',w) else 0.0 for w in words])
# ---- init class means (heuristic in normalized feature space: E,f1,f2,f3,f4,cen,dE)
MU=np.array([[ .7, .2, .8,-.3,-.6,-.4, 0],   # V
             [ -.1,-.9,-.9, .5,1.6,1.4, 0],  # S
             [-1.0, .1,-.3, .2, .4, .4, .6], # P
             [ .2, .9, .1,-.6,-.6,-.7, 0],   # N
             [ -.6,-.4,-.5, .4, .9, .9, 0],  # F
             [-2.0, 0, 0, 0, 0, 0, 0]])     # _
VAR=np.ones_like(MU)*.8
def emis():
    d=((X[:,None,:]-MU[None])**2/VAR[None]).sum(2)+np.log(VAR).sum(1)[None]
    return -.5*d   # (T, classes)
LS=np.where(isil,-.05,-.22)
first_sil=isil&~np.concatenate([[False],isil[:-1]])
LA=np.where(first_sil,0.0,-1.2)
_k=0
for _i in np.where(first_sil)[0]:LA[_i]=-3.0+1.6*pun[_k];_k+=1
def viterbi(LL):
    T=len(X);NEG=-1e18
    em=LL[:,ci]   # T x NS
    D=np.full(NS,NEG);D[0]=em[0,0];BP=np.zeros((T,NS),np.int32)
    selfok=last.copy()
    sk_bonus=np.where(pun>0,-pun,0.0)   # skipping silence after punctuation costs
    for t in range(1,T):
        stay=np.where(selfok,D+LS,NEG);adv=np.concatenate([[NEG],D[:-1]])+LA
        cand=np.stack([stay,adv]);arg=np.argmax(cand,0);best=cand.max(0)
        bp=np.where(arg==0,np.arange(NS),np.arange(NS)-1)
        # skip edges (word end -> next word start, skipping silence)
        for a_,b_,pb in zip(skip_from,skip_to,sk_bonus):
            if b_<NS and D[a_]+pb>best[b_]:best[b_]=D[a_]+pb;bp[b_]=a_
        D=best+em[t];BP[t]=bp
    # end in final silence last state or last real state
    s=NS-1 if D[NS-1]>D[skip_from[-1]] else skip_from[-1]
    path=np.zeros(T,np.int32)
    for t in range(T-1,-1,-1):path[t]=s;s=BP[t,s]
    return path
for it in range(8):
    path=viterbi(emis())
    lab=ci[path]
    for k in range(6):
        sel=X[lab==k]
        if len(sel)>20:MU[k]=.5*MU[k]+.5*sel.mean(0);VAR[k]=np.maximum(.15,.5*VAR[k]+.5*sel.var(0))
    print('iter',it,[int((lab==k).sum()) for k in range(6)],file=sys.stderr)
ws=np.array(wstart);out=[]
for wi,w in enumerate(words):
    t0=np.argmax(path>=ws[wi]);out.append({'w':w,'s':round(t0/100,3)})
for i,o in enumerate(out):
    # word end = first frame in its silence or next word start
    e=np.argmax(path>=wend_sil[i]);n=np.argmax(path>=ws[i+1]) if i+1<len(words) else len(path)
    o['e']=round(min(e if e>0 else n,n)/100,3)
json.dump(out,open(OUT,'w'),ensure_ascii=False)
line=''
for o in out:
    line+=f"{o['w']}@{o['s']:.2f} "
    if re.search(r'[.!?…,]$',o['w']):print(line);line=''
print(line)
