import json,re
W=json.load(open('words_wh.json'))
last=-1;ws=[]
for w in W:
    s=max(w['s']-0.06,last+0.02,0);last=s
    ws.append({'w':w['w'],'s':round(s,3),'e':w['e']})
KW=set('''devinette incapable 10 Gabonais intelligents trouver triche toucher valeur pieds Gabon bouche joie garçon clé portes fermées commentaire tague amis capables réponse contexte téléphone loin vocaux inoubliables vie téléphones iPhone message toujours pire espace saturé photos vidéos applications problème fais solution Apple carte digitale Store stockage iPhone Music Snapchat CapCut d'autres bancaire PlayStation jouent GTA choix Roblox Robux facile Archange référence gabonais WhatsApp l'écran Instagram Airtel joué devinette cadeau argent Libreville Port-Gentil Oyem Mouila réponse'''.split())
ACC=set("Gabonais Gabon Apple iPhone Store PlayStation GTA Roblox Robux Archange WhatsApp Instagram Airtel cadeau digitale saturé gabonais Music Snapchat CapCut 10".split())
def clean(x):
    x=x.replace('«','').replace('»','').strip()
    keepq='?' in x
    x=re.sub(r'[.,!:;…]+$','',x).replace(' ?','').replace('?','').strip()
    x=re.sub(r'[.,!:;]+$','',x)
    return x,keepq
G=[];cur=[]
for i,w in enumerate(ws):
    cur.append(i)
    nxt=ws[i+1] if i+1<len(ws) else None
    brk=re.search(r'[.,!?:;]$',w['w']) or len(cur)>=6 or (nxt and nxt['s']-w['e']>0.45) or nxt is None
    if len(cur)<=1 and nxt and not re.search(r'[.!?]$',w['w']) and len(w['w'])<4: brk=False
    if brk:G.append(cur);cur=[]
out=[];style=0;merged={'Apple Music':1,'Snapchat plus':1,'CapCut Pro':1,'Archange The Store':1,'GTA 6':1,'Airtel Money':1,'Apple Store':1,'10 ans':1,'qui est-ce':1,'carte cadeau':1,'Ne t\'en fais pas':1}
for g in G:
    toks=[clean(ws[i]['w'])+(i,) for i in g]
    # merge brand bigrams
    m=[];k=0
    while k<len(toks):
        hit=False
        for n in (3,2):
            ph=' '.join(t[0] for t in toks[k:k+n])
            if ph in merged:m.append((ph,False,toks[k][2]));k+=n;hit=True;break
        if not hit:m.append(toks[k]);k+=1
    cand=[j for j,t in enumerate(m) if t[0].split()[0] in KW or t[0] in merged or t[0]=='10 %']
    if cand: kj=max(cand,key=lambda j:(m[j][0] in merged or m[j][0].split()[0] in ACC, len(m[j][0])))
    else: kj=max(range(len(m)),key=lambda j:len(m[j][0]))
    OV={'tout.':'tout'}
    for j,t in enumerate(m):
        if ws[t[2]]['w'] in OV and len(m)<=5: kj=j
    q=any(t[1] for t in m)
    acc=m[kj][0].split()[0] in ACC or m[kj][0] in merged or m[kj][0]=='10 %'
    st='acc' if acc else ['b','i','b','b','i'][style%5];style+=1
    words=[{'w':t[0],'s':ws[t[2]]['s']} for t in m]
    out.append({'pre':words[:kj],'kw':words[kj],'post':words[kj+1:],'q':q,'st':st,'s':words[0]['s'],'e':ws[g[-1]]['e']})
for a,b in zip(out,out[1:]):a['e']=min(max(a['e']+0.25,a['e']),b['s'])
out[-1]['e']=111.1
open('groups.js','w').write('window.GR='+json.dumps(out,ensure_ascii=False))
for o in out:print(f"{o['s']:6.2f} {' '.join(w['w'] for w in o['pre'])} [{o['kw']['w']}|{o['st']}] {' '.join(w['w'] for w in o['post'])}{'?' if o['q'] else ''}")
