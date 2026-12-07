import numpy as np
SR=48000;rng=np.random.default_rng(7)
S=np.load('../vrf/sfxlib.npy',allow_pickle=True).item()
def filt(x,lo=None,hi=None,order=4):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);g=np.ones_like(f)
    if hi:g*=1/np.sqrt(1+(f/hi)**(2*order))
    if lo:g*=1/np.sqrt(1+(lo/np.maximum(f,1))**(2*order))
    return np.fft.irfft(X*g,len(x))
def norm(x,p):return x/np.max(np.abs(x))*p
pk=lambda k:np.max(np.abs(S[k]))
t=lambda d:np.arange(int(d*SR))/SR
# deep boom: pitched-down original + sub sweep
b=S['boom'];idx=np.arange(0,len(b)-1,0.62);bd=np.interp(idx,np.arange(len(b)),b);bd=filt(bd,hi=700)
tt=t(1.6);f=32+40*np.exp(-tt*5);sub=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*2.6)*np.minimum(1,tt/.004)
L=max(len(bd),len(sub));o=np.zeros(L);o[:len(bd)]+=norm(bd,1);o[:len(sub)]+=sub*1.1
S['boomdeep']=norm(np.tanh(o*1.3),pk('boom')*1.05)
# soft whooshes: bandpassed noise with sweep + bell envelope
def whsoft(d,f0,f1,seed):
    r=np.random.default_rng(seed);n=r.standard_normal(int(d*SR));tt=t(d);env=np.sin(np.pi*np.clip(tt/d,0,1))**2.2
    out=np.zeros_like(n);seg=2048
    for i in range(0,len(n),seg//2):
        c=n[i:i+seg]
        if len(c)<64:break
        fc=f0*(f1/f0)**((i/len(n)));w=np.hanning(len(c));y=filt(c*w,lo=fc*.5,hi=fc*1.6,order=2);out[i:i+len(c)]+=y
    return norm(out*env,pk('whoosh')*.9)
S['whs1']=whsoft(.55,400,2200,1);S['whs2']=whsoft(.42,1800,500,2);S['whs3']=whsoft(.7,300,1500,3)
# riser 1.0s (ends at +1.0)
tt=t(1.1);f=180*(5.5**(tt/1.1));tone=np.sin(2*np.pi*np.cumsum(f)/SR)*.35+np.sin(2*np.pi*np.cumsum(f*1.5)/SR)*.15
n=rng.standard_normal(len(tt));nz=filt(n,lo=800,hi=6000)*.5
env=(tt/1.1)**2.2;env[-int(.03*SR):]*=np.linspace(1,0,int(.03*SR))
S['riser2']=norm((tone+nz)*env,pk('riser') if 'riser' in S else .5)
# pop-up blip
tt=t(.09);f=500+900*(tt/.09);S['popup']=norm(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*35)+filt(rng.standard_normal(len(tt)),lo=2000)*np.exp(-tt*200)*.4,pk('pop')*.9)
# camera shutter
def burst(d,lo,hi,dec):tt=t(d);return filt(rng.standard_normal(len(tt)),lo=lo,hi=hi)*np.exp(-tt*dec)
sh=np.zeros(int(.25*SR));a=burst(.05,1500,9000,90);sh[:len(a)]+=a;c=burst(.07,800,6000,60);sh[int(.09*SR):int(.09*SR)+len(c)]+=c*.8
S['shutter']=norm(sh,pk('click')*1.1)
# typewriter key
tw=burst(.06,1200,7000,120);th=np.sin(2*np.pi*140*t(.06))*np.exp(-t(.06)*80)*.6;S['typew']=norm(tw+th,pk('key')*1.2)
# scan sweep
tt=t(.6);f=900+500*np.sin(tt*14);S['scan']=norm(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*tt/.6)**2*.6,pk('blip')*.8)
np.save('sfxlib2.npy',S,allow_pickle=True);print(sorted(S))
