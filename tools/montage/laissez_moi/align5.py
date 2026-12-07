import numpy as np,re,json
exec(open('align3.py').read().split('# text')[0])
exec('import re\n'+open('align3.py').read().split('# text')[1].split('def pb')[0])
K=len(nuc);L=int(SY.sum());T=nf/100
# syllable clock: cumulative nuclei count (scaled), smoothed
t=np.arange(nf)/100;cnt=np.searchsorted(nuc,np.arange(nf),side='right').astype(float)*L/K
# only advance during speech: build piecewise-linear between nuclei for continuity
pts_t=np.concatenate([[0],nuc/100,[T]]);pts_s=np.concatenate([[0],np.arange(1,K+1)*L/K,[L]])
pts_s=pts_s-0.5*L/K;pts_s[0]=0;pts_s[-1]=L
s_lin=np.interp(t,pts_t,pts_s)
w_=int(sys.argv[1]) if len(sys.argv)>1 else 40
ker=np.hanning(2*w_+1);ker/=ker.sum();s_sm=np.convolve(np.pad(s_lin,w_,mode='edge'),ker,'valid')
s_sm=np.maximum.accumulate(s_sm)
cs=np.concatenate([[0],np.cumsum(SY)])
starts=[]
for wi in range(len(words)):
    tt=np.interp(cs[wi]+.05,s_sm,t)   # time where the word's first syllable begins
    # snap to speech onset near a nucleus: find nucleus nearest to tt+0.08, onset = 0.08 before it
    k=np.argmin(np.abs(nuc/100-(tt+.08)));tn=nuc[k]/100
    st=tn-.08 if abs(tn-.08-tt)<.09 else tt
    if starts:st=max(st,starts[-1]+.06)
    starts.append(round(max(0,st),3))
out=[{'w':w,'s':starts[i],'e':starts[i+1] if i+1<len(words) else round(T-.05,3)} for i,w in enumerate(words)]
json.dump(out,open('words.json','w'),ensure_ascii=False);open('words.js','w').write('window.WW='+json.dumps(out,ensure_ascii=False)+';')
old=json.load(open('words_old.json'));line=''
for o,p in zip(out,old):
    line+=f"{o['w']}@{o['s']:.2f}({o['s']-p['s']:+.2f}) "
    if re.search(r'[.!?…,]$',o['w']):print(line);line=''
print(line)
