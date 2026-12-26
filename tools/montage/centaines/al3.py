# Whisper (ONNX, base) forced word alignment via cross-attention DTW — numpy + onnxruntime only
import numpy as np,wave,json,re,sys,onnxruntime as ort
MD='/tmp/claude-0/s/858200001799/scratchpad/dl/ws/package/models/Xenova/whisper-small/'
WAV=sys.argv[1];OUT=sys.argv[2]
# ---------- audio 16 kHz
w=wave.open(WAV);sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
if w.getnchannels()>1:x=x.reshape(-1,w.getnchannels()).mean(1)
if sr!=16000:
    n=int(len(x)*16000/sr);x=np.interp(np.arange(n)*sr/16000,np.arange(len(x)),x).astype(np.float32);sr=16000
# ---------- mel (slaney, like librosa/whisper)
def hz2mel(f):
    f=np.asarray(f,float);m=f/(200/3);lo=1000/(200/3);ls=np.log(6.4)/27
    return np.where(f>=1000,lo+np.log(np.maximum(f,1e-9)/1000)/ls,m)
def mel2hz(m):
    m=np.asarray(m,float);lo=1000/(200/3);ls=np.log(6.4)/27
    return np.where(m>=lo,1000*np.exp(ls*(m-lo)),m*(200/3))
def melfb(n_mels=80,n_fft=400,sr=16000):
    fft=np.linspace(0,sr/2,n_fft//2+1);mp=mel2hz(np.linspace(hz2mel(0),hz2mel(sr/2),n_mels+2))
    fd=np.diff(mp);ramps=mp[:,None]-fft[None,:];W=np.zeros((n_mels,n_fft//2+1))
    for i in range(n_mels):
        lower=-ramps[i]/fd[i];upper=ramps[i+2]/fd[i+1];W[i]=np.maximum(0,np.minimum(lower,upper))
    W*=(2.0/(mp[2:n_mels+2]-mp[:n_mels]))[:,None];return W
FB=melfb()
def logmel(a):
    a=np.pad(a,(0,max(0,480000-len(a))))[:480000]
    p=np.pad(a,(200,200),mode='reflect');win=np.hanning(401)[:-1]
    idx=np.arange(400)[None]+160*np.arange(3001)[:,None];F=np.fft.rfft(p[idx]*win,axis=1)
    mag=(np.abs(F)**2)[:-1].T;mel=FB@mag;l=np.log10(np.maximum(mel,1e-10));l=np.maximum(l,l.max()-8);return ((l+4)/4).astype(np.float32)[None]
# ---------- tokenizer (GPT-2 byte BPE)
def b2u():
    bs=list(range(ord('!'),ord('~')+1))+list(range(ord('¡'),ord('¬')+1))+list(range(ord('®'),ord('ÿ')+1));cs=bs[:];n=0
    for b in range(256):
        if b not in bs:bs.append(b);cs.append(256+n);n+=1
    return dict(zip(bs,map(chr,cs)))
B2U=b2u();VOC=json.load(open(MD+'vocab.json'));MER=open(MD+'merges.txt',encoding='utf8').read().split('\n')[1:]
RANK={tuple(m.split()):i for i,m in enumerate(MER) if m.strip()}
def bpe(tok):
    wd=list(tok)
    while len(wd)>1:
        pairs=[(RANK.get((wd[i],wd[i+1]),1e12),i) for i in range(len(wd)-1)];r,i=min(pairs)
        if r>=1e12:break
        a,b=wd[i],wd[i+1];nw=[];j=0
        while j<len(wd):
            if j<len(wd)-1 and wd[j]==a and wd[j+1]==b:nw.append(a+b);j+=2
            else:nw.append(wd[j]);j+=1
        wd=nw
    return wd
PAT=re.compile(r"""'s|'t|'re|'ve|'m|'ll|'d| ?[^\W\d_]+| ?\d+| ?[^\s\w]+|\s+(?!\S)|\s+""")
def enc(s):
    ids=[]
    for p in PAT.findall(s):
        u=''.join(B2U[b] for b in p.encode('utf8'));ids+= [VOC[t] for t in bpe(u)]
    return ids

E=ort.InferenceSession(MD+'onnx/encoder_model_quantized.onnx',providers=['CPUExecutionProvider'])
D=ort.InferenceSession(MD+'onnx/decoder_model_merged_quantized.onnx',providers=['CPUExecutionProvider'])
HEADS=[[5,3],[5,9],[8,0],[8,4],[8,7],[8,8],[9,0],[9,7],[9,9],[10,5]]
SOT=[50258,50265,50359,50363];EOT=50257
def medfilt(a,w=7):
    p=w//2;ap=np.pad(a,[(0,0)]*(a.ndim-1)+[(p,p)],mode='reflect');return np.median(np.stack([ap[...,i:i+a.shape[-1]] for i in range(w)]),0)
def dtw(C):
    N,M=C.shape;cost=np.full((N+1,M+1),np.inf);cost[0,:]=0;tr=np.zeros((N+1,M+1),np.int8)
    for i in range(1,N+1):
        for j in range(1,M+1):
            c0,c1,c2=cost[i-1,j-1],cost[i-1,j],cost[i,j-1]
            if c0<=c1 and c0<=c2:cost[i,j]=C[i-1,j-1]+c0;tr[i,j]=0
            elif c1<=c2:cost[i,j]=C[i-1,j-1]+c1;tr[i,j]=1
            else:cost[i,j]=C[i-1,j-1]+c2;tr[i,j]=2
    return cost,tr
def align(audio,words,t0):
    feats=logmel(audio);H=E.run(['last_hidden_state'],{'input_features':feats})[0]
    toks=[];wb=[0]
    for wd in words:toks+=enc(' '+wd);wb.append(len(toks))
    ids=np.array([SOT+toks+[EOT]],np.int64)
    feed={'input_ids':ids,'encoder_hidden_states':H,'use_cache_branch':np.array([False])}
    for L in range(12):
        for k in ('decoder','encoder'):
            for v in ('key','value'):feed[f'past_key_values.{L}.{k}.{v}']=np.zeros((1,12,0,64),np.float32)
    outs=D.run(None,feed);names=[o.name for o in D.get_outputs()]
    CA=[outs[names.index(f'cross_attentions.{L}')] for L in range(12)]
    nfr=min(1500,int(np.ceil(len(audio)/16000*50)))
    Wt=np.stack([CA[l][0,h,:,:nfr] for l,h in HEADS])
    sd=Wt.std(axis=-2,keepdims=True);mu=Wt.mean(axis=-2,keepdims=True);Wt=(Wt-mu)/(sd+1e-9)
    Wt=medfilt(Wt,7);Mx=Wt.mean(0)[len(SOT):-1]
    cost,tr=dtw(-Mx.astype(np.float64))
    N,M=Mx.shape;j=int(np.argmin(cost[N,1:]))+1;jend=j;i=N;path=[]
    while i>0 and j>0:
        path.append((i-1,j-1));t=tr[i,j]
        if t==0:i-=1;j-=1
        elif t==1:i-=1
        else:j-=1
    path=path[::-1];first={}
    for ti,fj in path:
        if ti not in first:first[ti]=fj
    tt=np.array([first.get(k,0) for k in range(N)])/50.0
    res=[]
    for wi in range(len(words)):
        s=tt[wb[wi]];e=tt[wb[wi+1]] if wb[wi+1]<N else jend/50.0
        res.append({'w':words[wi],'s':round(t0+s,3),'e':round(t0+e,3)})
    return res

INV={v:k for k,v in VOC.items()};U2B={v:k for k,v in B2U.items()}
def dec(ids):return bytes([U2B[c] for i in ids if i in INV for c in INV[i]]).decode('utf8','ignore')
def run(H,ids):
    feed={'input_ids':np.array([ids],np.int64),'encoder_hidden_states':H,'use_cache_branch':np.array([False])}
    for L in range(12):
        for k in ('decoder','encoder'):
            for v in ('key','value'):feed[f'past_key_values.{L}.{k}.{v}']=np.zeros((1,12,0,64),np.float32)
    return D.run(None,feed)
def transcribe_align(audio,t0):
    feats=logmel(audio);H=E.run(['last_hidden_state'],{'input_features':feats})[0]
    ids=list(SOT)
    for _ in range(60):
        lg=run(H,ids)[0][0,-1];lg[50257+1:]=-1e9;n=int(np.argmax(lg))
        if n==EOT:break
        ids.append(n)
    toks=ids[len(SOT):]
    if not toks:return []
    outs=run(H,ids+[EOT]);names=[o.name for o in D.get_outputs()]
    CA=[outs[names.index(f'cross_attentions.{L}')] for L in range(12)]
    nfr=min(1500,int(np.ceil(len(audio)/16000*50)))
    Wt=np.stack([CA[l][0,h,:,:nfr] for l,h in HEADS])
    sd=Wt.std(axis=-2,keepdims=True);mu=Wt.mean(axis=-2,keepdims=True);Wt=(Wt-mu)/(sd+1e-9)
    Wt=medfilt(Wt,7);Mx=Wt.mean(0)[len(SOT):-1]
    cost,tr=dtw(-Mx.astype(np.float64))
    N,M=Mx.shape;j=int(np.argmin(cost[N,1:]))+1;i=N;path=[]
    while i>0 and j>0:
        path.append((i-1,j-1));t=tr[i,j]
        if t==0:i-=1;j-=1
        elif t==1:i-=1
        else:j-=1
    first={}
    for ti,fj in path[::-1]:
        if ti not in first:first[ti]=fj
    # group tokens into words (token text starting with space = new word)
    words=[];cur=None
    for k,tk in enumerate(toks):
        txt=dec([tk])
        if cur is None or txt.startswith(' '):
            if cur:words.append(cur)
            cur={'w':txt.strip(),'s':t0+first.get(k,0)/50}
        else:cur['w']+=txt
    if cur:words.append(cur)
    return words
CUTS=[0,0.97,1.70,3.12,4.37,6.62,8.25,9.10,11.16,12.16,13.73,17.11,20.12,21.38,23.68,26.31,28.14,29.42,30.67,32.37,35.12,37.30,38.57,41.0]
REC=[]
for k in range(len(CUTS)-1):
    a,b=CUTS[k],CUTS[k+1]
    A=max(0,a-0.15);B=min(len(x)/sr,b+0.15)
    ws=transcribe_align(x[int(A*sr):int(B*sr)],A)
    ws=[w for w in ws if a-0.1<=w['s']<b+0.05]
    print(f'{a:.2f}-{b:.2f}',' '.join(f"{w['w']}@{w['s']:.2f}" for w in ws),flush=True)
    REC+=ws
json.dump(REC,open('rec_words.json','w'),ensure_ascii=False)
