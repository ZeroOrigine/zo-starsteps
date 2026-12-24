import json,re,os,collections,sys
T=json.load(open('topics.json'));G=json.load(open('groups.json'))
OLD=json.load(open('old.json'))
TR=set(x.strip() for x in open('trust.txt').read().split(';') if x.strip())
TRX=re.compile(r"\b(librar(y|ies)|museum|gallery|public schools?|zoo|aquarium|NASA|BBC|PBS|National Geographic|Nat Geo|Twinkl|University|Smithsonian)\b")
ADULT=set("TED;TEDx Talks;Vox;Nas Daily;Tom Scott;Discovery".split(';'))
BAD=re.compile(r"\b(compilation|full episode|full movie|live stream|trailer|shorts|react|prank|asmr|gone wrong|kill|horror|scary|sexy?|drunk|beer|wine|tattoo|gun|hot glue|glue gun|cricut|try not to|for adults?|dollar tree|giveaway|vlog|fortnite|minecraft|roblox|poppy|huggy|zombie|god|jesus|bible|gospel|church|prayer|islam|allah|quran|christ(?!mas)|sunday school|vacation bible|dying|die|dies|death|dead(?! sea)|deadl\w+|murder\w*|suicid\w*|drugs?|sex\w*|nude|naked|corpse|torture\w*|genocide|holocaust|slave\w*|terroris\w*|rape|cocaine|alcohol|smok(?:e|ing)|cigar\w*|war crimes?|execut(?:ed|ion)|bloody|serial|weed|porn\w*|casino|gambl\w*|trump|biden|modi|election|abuse\w*|anorexi\w*|cancer|divorce|layoffs?|takes over|end of the world)\b",re.I)
N=lambda s:re.sub(r"\bmaths\b","math",s.lower().replace("colour","color").replace("jewellery","jewelry").replace("practis","practic").replace("neighbour","neighbor").replace("fibre","fiber").replace("centre","center").replace("aeroplane","airplane").replace("tyre","tire").replace("grey","gray"))
STOP=set("what how why the and are for can with your you that this from does into about simple words daily life things same different make made making work works who was were its their have has not our than then they them when where which will get use using kids learn every around really from two old new big own some more very".split())
LGN="spanish french hindi chinese portuguese german japanese arabic italian korean russian tamil bengali punjabi marathi urdu swahili turkish indonesian".split()
def W(t):return {w[:5] for w in re.findall(r"[a-z]+",N(t)) if (len(w)>2) and w not in STOP}
def secs(x):
    p=[int(a) for a in x.split(":")] if re.fullmatch(r"[\d:]+",x or "") else [0];n=0
    for a in p:n=n*60+a
    return n
def views(x):
    d=re.sub(r"\D","",x or "");return int(d or 0)
ALIAS={"hello":r"hello|greeting|hola|bonjour|namaste|ni ?hao|ol[áa]|hallo|konnichiwa|marhaba|ciao|annyeong|privet|vanakkam|jambo|merhaba|halo|hi\b|introduc","color":r"colou?r","family":r"famil","numbers":r"number|count|\d ?(?:to|-) ?\d+","food":r"food|fruit|eat|meal|vegetable","feelings":r"feel|emotion","house":r"house|home|room","polite":r"polite|manners|please|thank|courte","sentences":r"sentence|phrase|convers","alphabet":r"alphabet|abc|letters|script","story":r"story|stories|tale","hobbies":r"hobb|free time|likes","body":r"body|head","school":r"school|classroom"}
def exact(k,t,vt):
    v=N(vt)
    if re.search(r"\bdraw",v) and not re.search(r"draw|sketch|cartoon|shad|art\b|perspec|portrait|line|shape|people|pastel|charcoal",N(t)):return 0
    if k=="craft":
        m=re.match(r"Make a (\w+) from (.+)",t)
        if m:
            mat=m[2].lower();mr={"craft sticks":r"stick|popsicle","toilet rolls":r"toilet|tube|roll","paper plates":r"plate","egg cartons":r"egg (?:carton|box)","old socks":r"sock","pipe cleaners":r"pipe ?clean|chenille","bottle caps":r"(?:bottle ?)?cap|lid","felt":r"felt","clay":r"clay|dough|plasticine","cardboard":r"cardboard|box"}[mat]
            a=re.search(r"\b"+m[1],v);return 2 if a and re.search(mr,v) else 1 if a and re.search(r"craft|make|making|diy|paper|how to",v) else 0
    if k=="langs":
        a,_,b=t.partition(": ");al=a.lower()
        if b and al in LGN:
            if al not in v and not(al=="chinese" and "mandarin" in v):return 0
            bl=N(b);hit=None
            for key,rx in ALIAS.items():
                if re.search(rx if key in("hello",) else r"\b"+key[:5],bl):hit=rx;break
            if hit:return 2 if re.search(hit,v) else 0
            tw=W(b)-{"spani","frenc"};return 2 if tw and len(tw&W(vt))/len(tw)>=.5 else 0
        if a=="Sign Language":
            if not re.search(r"\bsign|asl\b|bsl|deaf|finger ?spell",v):return 0
            tw=W(b)-{"sign","signi","langu","asl"}
            if not tw:return 2
            if "alpha" in tw:return 2 if re.search(r"alphabet|abc|letters",v) else 0
            if "finge" in tw:return 2 if re.search(r"finger ?spell",v) else 0
            if "numbe" in tw:return 2 if "number" in v or "count" in v else 0
            return 2 if len(tw&W(vt))>=1 else 0
        t=b or a
    tw=W(t);ov=len(tw&W(vt))
    if not tw:return 0
    if len(tw)==1:return 2 if ov else 0
    if len(tw)==2:return 2 if ov==2 else 1 if ov else 0
    return 2 if ov>=2 and ov/len(tw)>=.5 else 1 if ov else 0
def trusted(by):return (by in TR or TRX.search(by)) and by not in ADULT
def cands(k,i):
    L=[];seen=set()
    for d in("c","c2"):
        try:
            for x in json.load(open(f"{d}/{k}_{i}.json"))[:16]:
                if x[0] not in seen:seen.add(x[0]);L.append(x)
        except Exception:pass
    return L
def main():
    out={};want=collections.Counter();miss=collections.defaultdict(list);ex={}
    for k,i,t,_ in T:
        o=(OLD.get(k) or {}).get(str(i))
        if o and not BAD.search(o[1]) and o[2] not in ADULT:out.setdefault(k,{})[i]=o[:3];continue
        best=None
        for r,x in enumerate(cands(k,i)):
            id_,vt,by,ch,ln,vw,_b=x;s=secs(ln)
            if not(35<=s<=1500) or BAD.search(vt) or re.search(r"[\u0600-\u06ff\u0900-\u0dff\u4e00-\u9fff\u3040-\u30ff\u0400-\u04ff]{6,}",vt) and k!="langs":continue
            e=exact(k,t,vt)
            if e<2:continue
            if trusted(by):
                sc=20-r-(4 if s>900 else 0)
                if not best or sc>best[0]:best=(sc,[id_,vt,by])
            elif views(vw)>2000:ex.setdefault((k,i),[]).append((by,vt,vw))
        if best:out.setdefault(k,{})[i]=best[1]
        else:miss[k].append(i)
    for (k,i),L in ex.items():
        if i in miss[k]:
            for by in {a[0] for a in L}:want[by]+=1
    return out,miss,want,ex
if __name__=="__main__":
    out,miss,want,ex=main()
    print({k:f"{len(out.get(k,{}))} ok, {len(miss[k])} miss" for k in G},sum(map(len,out.values())))
    print("; ".join(f"{a}|{n}" for a,n in want.most_common(330)))
