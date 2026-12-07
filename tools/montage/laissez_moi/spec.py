import numpy as np,wave,json,sys
from PIL import Image,ImageDraw,ImageFont
wav,t0,t1,out=sys.argv[1],float(sys.argv[2]),float(sys.argv[3]),sys.argv[4];labs=sys.argv[5:]
w=wave.open(wav);sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
hop=int(.005*sr);win=int(.02*sr);a=int(t0*sr);b=int(t1*sr);seg=x[a:b]
nf=(len(seg)-win)//hop;idx=np.arange(win)[None]+hop*np.arange(nf)[:,None]
S=np.abs(np.fft.rfft(seg[idx]*np.hanning(win),axis=1));S=20*np.log10(S+1e-6);S=S[:,:int(win*8000/sr)]
S=np.clip((S-S.max()+70)/70,0,1);img=(255*S.T[::-1]).astype(np.uint8)
im=Image.fromarray(img).resize((int((t1-t0)*400),300)).convert('RGB');W=im.width
can=Image.new('RGB',(W,300+60*len(labs)+30),'white');can.paste(im,(0,0));d=ImageDraw.Draw(can)
f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',15) if True else None
for s in range(int(t0*10),int(t1*10)+1):
    X=(s/10-t0)*400;d.line([(X,300),(X,306 if s%10 else 316)],fill='black')
    if s%10==0:d.text((X+2,302),str(s//10),fill='black',font=f)
cols=['red','blue','green']
for li,lf in enumerate(labs):
    ws=json.load(open(lf.split(':')[0]));sc=float(lf.split(':')[1]) if ':' in lf else 1
    y=320+li*60
    for k,o in enumerate(ws):
        tt=o['s']*sc
        if t0<=tt<=t1:
            X=(tt-t0)*400;d.line([(X,0),(X,300)],fill=cols[li],width=1);d.text((X+2,y+(k%2)*22),o['w'],fill=cols[li],font=f)
can.save(out)
