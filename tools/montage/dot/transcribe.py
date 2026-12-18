import sys,re,json,numpy as np
ARG=sys.argv[:];sys.argv=[sys.argv[0],sys.argv[1],'/dev/null','/dev/null']
src=open('/tmp/claude-0/s/858200001799/scratchpad/pan/wal.py').read().split('# ---------- models')[0]
exec(src)
exec(open('/tmp/claude-0/s/858200001799/scratchpad/pan/wal.py').read().split('# ---------- models')[1].split('def medfilt')[0])
INV={v:k for k,v in VOC.items()};U2B={v:k for k,v in B2U.items()}
def dec(ids):return bytes([U2B[c] for i in ids if i in INV for c in INV[i]]).decode('utf8','replace')
def run(seg):
    H=E.run(['last_hidden_state'],{'input_features':logmel(seg)})[0];ids=SOT[:]
    for step in range(220):
        feed={'input_ids':np.array([ids],np.int64),'encoder_hidden_states':H,'use_cache_branch':np.array([False])}
        for L in range(6):
            for k in ('decoder','encoder'):
                for v in ('key','value'):feed[f'past_key_values.{L}.{k}.{v}']=np.zeros((1,8,0,64),np.float32)
        lg=D.run(['logits'],feed)[0][0,-1];lg[50358:]=-1e9;lg[50257+1:50364]=-1e9
        n=int(lg.argmax())
        if n==EOT:break
        ids.append(n)
    return dec(ids[len(SOT):])
T=len(x)/16000;t=float(ARG[2]) if len(ARG)>2 else 0;out=[]
while t<T:
    s=run(x[int(t*16000):int((t+28)*16000)]);print(f'[{t:.0f}] {s}',flush=True);t+=28
