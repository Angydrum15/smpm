import json
H0=json.loads(open('hits.js').read()[len('window.HITS='):])
hs=[h for h,_ in H0]
FS=[(40.45,42.17),(55.10,56.80),(81.80,83.62),(96.95,98.45)];fsb=[x for f in FS for x in f]
cyc=['zoomin','whip','flash','spin','shake','blur','zoomin','bw','whip','spin','shake','zoomin','flash','whip']
special={31.62:'big',1.96:'burn',63.54:'grad',7.46:'grad',86.14:'burn',37.25:'dust',3.86:'glitch',54.32:'glitch',95.12:'glitch',11.23:'dust',104.48:'grad',106.48:'burn',87.99:'dust',73.01:'flash'}
H=[];i=0
for h in hs:
    if h in special:ty=special[h]
    elif h in fsb:ty='flash'
    else:ty=cyc[i%len(cyc)];i+=1
    H.append([h,ty])
open('hits.js','w').write('window.HITS='+json.dumps(H))
from collections import Counter;print(Counter(t for _,t in H))
C=[0,0.86,1.96,2.67,3.86,5.31,7.46,8.88,11.23,14.45,16.99,18.61,19.53,21.85,23.10,26.93,31.62,37.25,41.59,44.45,54.32,59.07,78.82,84.04,86.14,92.43,95.12,108.6,111.2]
parts=[]
for k in range(len(C)-1):
    a,b=C[k],C[k+1];base=1.0 if k%2==0 else 1.10
    parts.append((a,b,f"({base}+0.03*(t-{a})/{b-a:.3f})"))
e="1.0"
for a,b,x in reversed(parts):e=f"if(lt(t,{b}),{x},{e})"
zt=[];xt=[];yt=[];rt=[];sg=1
for h,ty in H:
    if ty=='zoomin':zt.append(f"if(gte(t,{h}),0.22*exp(-(t-{h})*9),0)")
    elif ty=='whip':zt.append(f"0.28*exp(-pow((t-{h})/0.12,2))");xt.append(f"if(between(t,{h-0.12:.3f},{h+0.12:.3f}),{sg}*300*(t-{h})/0.12,0)");sg=-sg
    elif ty=='spin':zt.append(f"if(gte(t,{h}),0.40*exp(-(t-{h})*8),0)");rt.append(f"if(between(t,{h},{h+0.6:.2f}),{sg}*0.2*exp(-(t-{h})*8),0)");sg=-sg
    elif ty=='shake':zt.append(f"if(gte(t,{h}),0.08*exp(-(t-{h})*7),0)");xt.append(f"if(between(t,{h},{h+0.5:.2f}),34*sin((t-{h})*75)*exp(-(t-{h})*7),0)");yt.append(f"if(between(t,{h},{h+0.5:.2f}),26*cos((t-{h})*63)*exp(-(t-{h})*7),0)")
    elif ty=='big':zt.append(f"if(gte(t,{h}),0.18*exp(-(t-{h})*5),0)");xt.append(f"if(between(t,{h},{h+0.8:.2f}),30*sin((t-{h})*55)*exp(-(t-{h})*6),0)")
    else:zt.append(f"if(gte(t,{h}),0.07*exp(-(t-{h})*7),0)")
Z=f"({e}+{'+'.join(zt)})"
X="+".join(xt);Y="+".join(yt);R="+".join(rt)
open('zexpr.txt','w').write(Z);open('xo.txt','w').write(X);open('yo.txt','w').write(Y);open('rot.txt','w').write(R)
def W(sel,a,b):return "+".join(f"between(t,{h+a:.3f},{h+b:.3f})" for h,ty in H if ty in sel)
open('rotw.txt','w').write(W(['spin'],0,0.6))
open('blur1.txt','w').write(W(['blur'],-0.10,0.10)+"+"+W(['big'],0,0.12)+"+"+W(['zoomin'],0,0.07))
open('blur2.txt','w').write(W(['blur'],-0.20,0.22)+"+"+W(['zoomin'],0,0.16)+"+"+W(['spin'],0,0.12))
open('dblur.txt','w').write(W(['whip'],-0.09,0.09))
open('neg.txt','w').write(W(['glitch'],0.0,0.067))
open('bw.txt','w').write(W(['bw'],0,0.3))
open('rgb.txt','w').write(W(['glitch','big','whip','spin'],-0.05,0.10))
print(len(Z),len(X))
