import sys,subprocess,os
from PIL import Image
T=open('snap/T').read().strip().split(',');G="eq=contrast=1.08:saturation=1.12:gamma=1.02:gamma_b=0.98,colorbalance=rs=-0.03:bs=0.03:rh=0.02:bh=-0.02,curves=all='0/0.02 0.5/0.5 1/0.98',vignette=angle=PI/5"
W,H=360,640;c=8;r=(len(T)+c-1)//c;sh=Image.new('RGB',(W*c,H*r))
for i,t in enumerate(T):
    f=f'snap/b_{t}.png'
    if not os.path.exists(f):subprocess.run(['ffmpeg','-v','error','-y','-ss',t,'-i','in/v1.mp4','-frames:v','1','-vf',G+',scale=1080:1920',f])
    b=Image.open(f).convert('RGBA');o=Image.open(f'snap/s_{float(t):.2f}.png').convert('RGBA');b.alpha_composite(o)
    sh.paste(b.convert('RGB').resize((W,H)),(W*(i%c),H*(i//c)))
sh.save('sh/ov.jpg',quality=88)
