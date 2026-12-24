# final build: exact -> own-search related (strict) -> best in same group; writes videos.js
import sys,json,re,os,collections,subprocess;sys.path.insert(0,'/home/claude/yt2');os.chdir('/home/claude/yt2')
from pick import *
from concurrent.futures import ThreadPoolExecutor
out,miss,want,ex=main();C=collections.defaultdict(dict)
for k,i,t,_ in T:C[k][i]=t
S=json.load(open('oe.json'))
def check(ids):
    def oe(v):
        import time
        for _ in range(3):
            r=subprocess.run(["curl","-s","-m","20","-o","/dev/null","-w","%{http_code}",f"https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v={v}&format=json"],capture_output=True).stdout.decode()
            if r in("200","401","403","404","400"):break
            time.sleep(3)
        return v,r
    with ThreadPoolExecutor(6) as p:
        for v,r in p.map(oe,[v for v in ids if S.get(v) not in("200","401","403","404","400")]):S[v]=r
    json.dump(S,open('oe.json','w'))
# drop ones that may not be embedded, take the next candidate
check({v[0] for d in out.values() for v in d.values()})
bad=0
for k in list(out):
    for i in list(out[k]):
        if S.get(out[k][i][0])!="200":
            alt=[x for x in cands(k,i) if trusted(x[2]) and exact(k,C[k][i],x[1])==2 and 35<=secs(x[4])<=1500 and not BAD.search(x[1]) and x[0]!=out[k][i][0]][:4]
            check({x[0] for x in alt});a=next((x for x in alt if S.get(x[0])=="200"),None)
            if a:out[k][i]=a[:3]
            else:del out[k][i];bad+=1
def stem1(t):
    w=[x for x in re.findall(r"[a-z]+",N(t)) if len(x)>2 and x not in STOP and x[:5]];return w[0][:5] if w else ""
KID=set('Peekaboo Kidz;SciShow Kids;Learn Bright;LearningMole;Homeschool Pop;Kids Academy;Scratch Garden;Free School;Happy Learning English;Mystery Science;Art for Kids Hub;Nat Geo Kids;Operation Ouch;Kodable;MocomiKids;Red Ted Art (Maggy Woodley);Easy Peasy and Fun;Simple Everyday Mom;Baker Ross;Numberblocks;PBS KIDS;Kiddopedia;Teaching Without Frills;Twinkl Educational Publishing;Tynker;Smile and Learn - English'.split(';'))
rel=collections.defaultdict(dict);own=grp=0
for k in G:
    use=collections.Counter()
    for n,e,ix in G[k]:
        pool=[(i,out[k][i]) for i in ix if i in out.get(k,{})] or [(i,v) for i,v in out[k].items()]
        for i in ix:
            if i in out[k]:continue
            t=C[k][i];v=None
            if k not in("langs",):
                for x in cands(k,i):
                    if (x[2] in KID or re.search(r'kids|children|dr\.? binocs|basics|for beginners',N(x[1]+' '+x[2])) or k in('craft','history','space')) and trusted(x[2]) and 35<=secs(x[4])<=1500 and not BAD.search(x[1]) and exact(k,t,x[1])>=1 and (k=="craft" or stem1(t) in W(x[1])) and not(x[2]=="Art for Kids Hub" and k not in("art","craft")) and S.get(x[0],"200")=="200":
                        check([x[0]])
                        if S[x[0]]=="200":v=x[:3];break
            if v:own+=1
            else:
                tw=W(t.split(": ")[-1])
                def sc(p):
                    j,y=p;kid=bool(re.search(r"kids|children|dr\.? binocs|songs?\b",N(y[1]+" "+y[2])) or y[2] in KID)
                    return ((2.5 if kid else 0)+3*len(tw&W(C[k][j]))+len(tw&W(y[1]))-1.1*use[y[0]]-(.01*abs(i-j)))
                j,v=max(pool,key=sc);use[v[0]]+=1;grp+=1
            ov=len((W(t.split(': ')[-1]))&(W(v[1])));rel[k][i]=v[:3]+[1 if ov else 2]
V={k:{str(i):(out[k].get(i) or rel[k][i]) for i in range(len(C[k]))} for k in G}
ne=sum(len(out[k]) for k in G);print("exact",ne,"related own",own,"related group",grp,"flags",collections.Counter(v[3] for d in rel.values() for v in d.values()),"dropped",bad,"total",sum(len(v) for v in V.values()),{k:len(out[k]) for k in G})
used={v[0] for d in V.values() for v in d.values()};print("unique videos",len(used),"all embeddable",all(S.get(v)=="200" for v in used),[v for v in used if S.get(v)!="200"][:5])
vids=json.load(open('vids.json'))
open('/home/claude/classes/videos.js','w').write('''/* Star Steps Classes: videos. Checked 2026-12-23 with YouTube's own oEmbed service (exists and may be embedded).
   VIDEOS: keyword picks for free questions. VTOP[subject][topic index]=[youtube id,title,channel,1 if related, 2 if just a bonus video from the same group]. */
window.VIDEOS='''+json.dumps(vids,ensure_ascii=False,separators=(',',':'))+';\nwindow.VTOP='+json.dumps(V,ensure_ascii=False,separators=(',',':'))+';\n')
json.dump([out,rel],open('sel.json','w'),ensure_ascii=False)
