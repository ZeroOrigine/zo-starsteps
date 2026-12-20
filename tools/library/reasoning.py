#!/usr/bin/env python3
"""Library v41: add real photos + "How do we know?" + "The discovery" pages to every book.
Inputs (kept beside this file): reasoning_text.py (X: how/story text), reasoning_photos.json
(per photo: file, cap, w, h, by, lic, page). Idempotent: strips its own page kinds first.
Run from repo root: python3 tools/library/reasoning.py"""
import json,os,re,sys,glob,datetime
H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H)
from reasoning_text import X
PH=json.load(open(H+'/reasoning_photos.json'))
L='library/';MINE=('photo','how','story','credits')
def words(s):return len(str(s).split())
def two(t):
    s=re.split(r'(?<=[.!?])\s+',t.strip());m=(len(s)+1)//2
    return [' '.join(s[:m]),' '.join(s[m:])] if len(s)>2 else [t]
def img(bid,n):
    k=f"{bid}-{n}";m=PH.get(k)
    if not m or not m.get('lic') or not os.path.exists(f"{L}img/{k}.webp"):return None
    return {"f":k,"cap":m['cap'],"w":m['w'],"h":m['h']}
cat=[];cred=[]
for f in sorted(glob.glob(L+'books/*.json')):
    b=json.load(open(f));bid=b['id'];P=[p for p in b['pages'] if p['k'] not in MINE];x=X[bid]
    im=[img(bid,n) for n in (1,2,3,4)]
    gal=[i for i in im[:2] if i]
    how={"k":"how","h":x['how'][0],"p":two(x['how'][1])};
    if im[2]:how['img']=im[2]
    st={"k":"story","h":x['story'][0],"p":two(x['story'][1])}
    if im[3]:st['img']=im[3]
    chs=[i for i,p in enumerate(P) if p['k']=='ch']
    wi=next(i for i,p in enumerate(P) if p['k']=='words')
    P.insert(wi,st)                              # the discovery story: just before the glossary
    mid=chs[len(chs)//2]+1;P.insert(mid,how)       # how do we know: mid-book, after a chapter
    if gal:P.insert(chs[1]+1,{"k":"photo","h":"See it for real","imgs":gal})
    used=[i for i in im if i]
    if used:
        P.append({"k":"credits","items":[{"cap":i['cap'],"by":PH[i['f']]['by'],"lic":PH[i['f']]['lic']} for i in used]})
        cred+= [(b['title'],i['f'],PH[i['f']]) for i in used]
    b['pages']=P;json.dump(b,open(f,'w'),ensure_ascii=False,separators=(',',':'))
    tw=sum(words(' '.join(p.get('p') or []))+words(p.get('h',''))+words(p.get('fact',''))+words(' '.join(p.get('steps') or [])) for p in P)
    cat.append({"id":bid,"title":b['title'],"subtitle":b['subtitle'],"grade":b['grade'],"subject":b['subject'],"minutes":b['minutes'],"pages":len(P)+3,"words":tw,"cover":b['cover'],"chapters":sum(p['k']=='ch' for p in P),"quizzes":sum(p['k']=='quiz' for p in P),"photos":len(used)})
cat.sort(key=lambda b:(b['grade'],b['title']))
json.dump({"built":datetime.date.today().isoformat(),"books":cat},open(L+'catalog.json','w'),ensure_ascii=False,separators=(',',':'))
e=lambda s:str(s).replace('&','&amp;').replace('<','&lt;').replace('>','&gt;').replace('"','&quot;')
rows=''.join(f'<tr><td>{e(t)}</td><td>{e(m["cap"])}</td><td>{e(m["by"])}</td><td>{e(m["lic"])}</td><td><a href="{e(m["page"])}" rel="noopener nofollow">source</a></td></tr>' for t,k,m in cred)
open(L+'credits.html','w').write('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Photo credits | Star Steps Library</title><style>body{font:15px/1.5 system-ui,sans-serif;margin:24px auto;max-width:900px;padding:0 16px;color:#222}table{border-collapse:collapse;width:100%}td,th{border-bottom:1px solid #ddd;padding:6px 8px;text-align:left;vertical-align:top;font-size:13px}</style><h1>Photo credits</h1><p>The photographs in the Star Steps Library come from Wikimedia Commons. Each is used under the licence shown. Photos were resized and cropped to fit the page. <a href="/library/">Back to the Library</a></p><table><tr><th>Book</th><th>Photo</th><th>Author</th><th>Licence</th><th></th></tr>'+rows+'</table></html>')
print(len(cat),'books',sum(b['pages'] for b in cat),'pages',sum(b['words'] for b in cat),'words',len(cred),'photos')
