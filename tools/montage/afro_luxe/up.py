import torch,cv2,numpy as np,time,torch.nn as nn,torch.nn.functional as F
torch.set_num_threads(3)
class RDB(nn.Module):
    def __init__(s,n=64,g=32):
        super().__init__()
        for i in range(5): setattr(s,f'conv{i+1}',nn.Conv2d(n+i*g,g if i<4 else n,3,1,1))
    def forward(s,x):
        f=[x]
        for i in range(4): f.append(F.leaky_relu(getattr(s,f'conv{i+1}')(torch.cat(f,1)),.2))
        return s.conv5(torch.cat(f,1))*.2+x
class RRDB(nn.Module):
    def __init__(s): super().__init__(); s.rdb1=RDB();s.rdb2=RDB();s.rdb3=RDB()
    def forward(s,x): return s.rdb3(s.rdb2(s.rdb1(x)))*.2+x
class Net(nn.Module):
    def __init__(s):
        super().__init__(); C=lambda a,b:nn.Conv2d(a,b,3,1,1)
        s.conv_first=C(3,64);s.body=nn.Sequential(*[RRDB() for _ in range(23)]);s.conv_body=C(64,64)
        s.conv_up1=C(64,64);s.conv_up2=C(64,64);s.conv_hr=C(64,64);s.conv_last=C(64,3)
    def forward(s,x):
        l=lambda z:F.leaky_relu(z,.2); f=s.conv_first(x); f=f+s.conv_body(s.body(f))
        f=l(s.conv_up1(F.interpolate(f,scale_factor=2)));f=l(s.conv_up2(F.interpolate(f,scale_factor=2)))
        return s.conv_last(l(s.conv_hr(f)))
n=Net();n.load_state_dict(torch.load('models/esrgan.pth',weights_only=True)['params_ema']);n.eval()
im=cv2.imread('src/flyer.png');H,W=im.shape[:2];out=np.zeros((H*2,W*2,3),'f4')
T=200;P=12;t=time.time()
with torch.inference_mode():
  for y in range(0,H,T):
    for x in range(0,W,T):
      y0,x0=max(0,y-P),max(0,x-P);y1,x1=min(H,y+T+P),min(W,x+T+P)
      i=torch.from_numpy(im[y0:y1,x0:x1,::-1].copy()/255.).float().permute(2,0,1)[None]
      o=n(i)[0].permute(1,2,0).numpy()[:,:,::-1]
      o=cv2.resize(o,((x1-x0)*2,(y1-y0)*2),interpolation=cv2.INTER_AREA)
      ye,xe=min(H,y+T),min(W,x+T)
      out[y*2:ye*2,x*2:xe*2]=o[(y-y0)*2:(ye-y0)*2,(x-x0)*2:(xe-x0)*2]
    print(y,time.time()-t,flush=True)
cv2.imwrite('src/up2.png',(out.clip(0,1)*255).round().astype('u1'))
