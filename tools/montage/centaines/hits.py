import json
C0=[0.97,1.70,3.12,4.37,6.62,8.25,9.10,11.16,12.16,13.73,17.11,20.12,21.38,23.68,26.31,28.14,29.42,30.67,32.37,35.12,37.30,38.57]
extra=[14.9,18.3]
hs=sorted(C0+extra)
cyc=['zoomin','whip','flash','spin','shake','zoomin','whip','blur','spin','flash','shake','bw','whip','zoomin','spin','grad','shake','whip','flash','zoomin','spin','whip','shake','zoomin']
H=[[h,cyc[i%len(cyc)]] for i,h in enumerate(hs)]
open('hits.js','w').write('window.HITS='+json.dumps(H))
C=[0]+C0+[41.1]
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
    else:zt.append(f"if(gte(t,{h}),0.07*exp(-(t-{h})*7),0)")
# extra punch on hero slams
for s in [0.76,4.26,5.76,7.62,11.48,12.28,13.2,19.1,22.12,25.66,29.05,29.78,30.2,31.5,35.3,37.45]:zt.append(f"if(gte(t,{s}),0.05*exp(-(t-{s})*10),0)")
Z=f"({e}+{'+'.join(zt)})"
open('zexpr.txt','w').write(Z);open('xo.txt','w').write("+".join(xt) or "0");open('yo.txt','w').write("+".join(yt) or "0");open('rot.txt','w').write("+".join(rt) or "0")
def W(sel,a,b):return "+".join(f"between(t,{h+a:.3f},{h+b:.3f})" for h,ty in H if ty in sel) or "0"
open('rotw.txt','w').write(W(['spin'],0,0.6))
open('blur1.txt','w').write(W(['blur'],-0.10,0.10)+"+"+W(['zoomin'],0,0.07))
open('blur2.txt','w').write(W(['blur'],-0.20,0.22)+"+"+W(['zoomin'],0,0.16)+"+"+W(['spin'],0,0.12))
open('dblur.txt','w').write(W(['whip'],-0.09,0.09))
open('bw.txt','w').write(W(['bw'],0,0.3))
open('rgb.txt','w').write(W(['whip','spin'],-0.05,0.10))
from collections import Counter;print(Counter(t for _,t in H))
