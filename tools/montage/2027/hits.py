import json
H=[(0.88,'zoomin'),(2.06,'whip'),(2.96,'flash'),(4.30,'shake'),(5.67,'zoomin'),(7.21,'whip'),(8.27,'spin'),(8.86,'leak'),(9.90,'shake'),(10.45,'whip'),(11.97,'zoomin'),(12.64,'flash'),(14.39,'leak'),(15.74,'whip'),(17.08,'zoomin'),(17.50,'shake'),(18.55,'spin'),(19.68,'flash'),(20.09,'whip'),(22.50,'zoomin'),(23.79,'shake'),(25.30,'spin'),(26.95,'whip'),(27.45,'zoomin'),(28.73,'leak'),(30.06,'shake'),(30.84,'zoomin'),(31.49,'whip')]
open('hits.js','w').write('window.HITS='+json.dumps([[h,t] for h,t in H]))
# jump-cut base zoom: alternate framing at each hit
C=[0]+[h for h,_ in H]+[33.4];base=[1.0,1.08,1.03,1.1]
e="1.0"
for k in reversed(range(len(C)-1)):
    a,b=C[k],C[k+1];z=base[k%4]
    e=f"if(lt(t,{b}),({z}+0.025*(t-{a})/{max(b-a,0.2):.3f}),{e})"
zt=[];xt=[];yt=[];rt=[];sg=1
for h,ty in H:
    if ty=='zoomin':zt.append(f"if(gte(t,{h}),0.12*exp(-(t-{h})*9),0)")
    elif ty=='whip':zt.append(f"0.14*exp(-pow((t-{h})/0.12,2))");xt.append(f"if(between(t,{h-0.12:.3f},{h+0.12:.3f}),{sg}*260*(t-{h})/0.12,0)");sg=-sg
    elif ty=='spin':zt.append(f"if(gte(t,{h}),0.15*exp(-(t-{h})*8),0)");rt.append(f"if(between(t,{h},{h+0.6:.2f}),{sg}*0.04*exp(-(t-{h})*8),0)");sg=-sg
    elif ty=='shake':zt.append(f"if(gte(t,{h}),0.07*exp(-(t-{h})*7),0)");xt.append(f"if(between(t,{h},{h+0.5:.2f}),30*sin((t-{h})*75)*exp(-(t-{h})*7),0)");yt.append(f"if(between(t,{h},{h+0.5:.2f}),22*cos((t-{h})*63)*exp(-(t-{h})*7),0)")
    else:zt.append(f"if(gte(t,{h}),0.06*exp(-(t-{h})*7),0)")
open('zexpr.txt','w').write(f"({e}+{'+'.join(zt)})");open('xo.txt','w').write('+'.join(xt) or '0');open('yo.txt','w').write('+'.join(yt) or '0');open('rot.txt','w').write('+'.join(rt) or '0')
W=lambda sel,a,b:"+".join(f"between(t,{h+a:.3f},{h+b:.3f})" for h,ty in H if ty in sel) or "0"
open('rotw.txt','w').write(W(['spin'],0,0.6));open('dblur.txt','w').write(W(['whip'],-0.02,0.02));open('rgb.txt','w').write(W(['whip','spin'],-0.04,0.08))
