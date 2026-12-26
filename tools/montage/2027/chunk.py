import json,re
W=json.load(open('words_fin.json'))
KW=re.compile(r'^(gabon|gabonais|2027|icloud|saturé|gta|robux|iphone|stockage|apple|snapchat|capcut|music|tiktok|airtel|money|archange|store|playstation|xbox|roblox|centaines|ami|carte|cartes|bancaire|référence|absolument|abonnements|jeux|applications|solde|booster|vague|information|bisous|courant)',re.I)
FN=set("au aux de des du le la les à ta ton un une et que tu ce cette vos votre ne il y a sur par chez en pour si te ou the qui".split())
ws=[{'w':w['w'].replace(' ?','?').replace(' !','!'),'s':round(w['s'],3)} for w in W]
P=lambda w:re.search(r'[.,!?]$',w['w'])
ch=[];cur=[];i=0
while i<len(ws):
    cur.append(i);w=ws[i];txt=' '.join(ws[j]['w'] for j in cur)
    gap=i<len(ws)-1 and ws[i+1]['s']-w['s']>0.7
    if P(w) or gap or i==len(ws)-1:ch.append(cur);cur=[]
    elif len(cur)>=5 or len(txt)>22:
        ext=None
        for d in (1,2,3):
            if i+d<len(ws) and P(ws[i+d]) and len(txt+' '+' '.join(ws[i+k]['w'] for k in range(1,d+1)))<=34:ext=d;break
        if ext: pass
        else:
            while len(cur)>2 and ws[cur[-1]]['w'].lower() in FN:cur.pop()
            ch.append(cur);i=cur[-1];cur=[]
    i+=1
C=[]
for c in ch:
    n=len(c);k={1:1,2:1,3:2,4:2,5:3,6:3,7:3}[n]
    C.append({'s':ws[c[0]]['s'],'lead':[ws[j] for j in c[:n-k]],'key':[ws[j] for j in c[n-k:]],'lime':any(KW.match(ws[j]['w']) for j in c[n-k:])})
for a,b in zip(C,C[1:]):a['e']=b['s']
C[-1]['e']=33.2
assert sum(len(c['lead'])+len(c['key']) for c in C)==len(ws)
open('words.js','w').write('window.CH='+json.dumps(C,ensure_ascii=False))
print(len(C));print(' | '.join(' '.join(w['w'] for w in c['lead'])+' / '+' '.join(w['w'] for w in c['key']) for c in C))
