import json,re,os,time,subprocess,sys,urllib.parse
from concurrent.futures import ThreadPoolExecutor
T=json.load(open('topics.json'))
HINT={"ai":"artificial intelligence","code":"coding","space":"space","money":"money","sci":"science","math":"math","animals":"animal facts","earth":"earth science","body":"human body","history":"history","art":"art","words":"english"}
LG="Spanish French Hindi Chinese Portuguese German Japanese Arabic Italian Korean Russian Tamil Bengali Punjabi Marathi Urdu Swahili Turkish Indonesian".split()
def q(k,t):
    if k=="craft":
        m=re.match(r"Make a (.+) from (.+)",t)
        return f"how to make {m[1]} craft from {m[2]} for kids" if m else f"{t} craft for kids"
    if k=="langs":
        if ":" in t:
            a,b=t.split(":",1);b=b.strip()
            if a in LG: return f"learn {a} {b} for kids"
            if a=="Sign Language": return f"sign language {b} for kids"
            if a=="Tips": return f"{b} language learning tips kids"
        return f"{t} for kids languages"
    w=HINT[k];tl=t.lower()
    return f"{t} for kids" if any(x[:4] in tl for x in w.split()) else f"{t} {w} for kids"
def run(x):
    k,i,t,_=x;f=f"c/{k}_{i}.json"
    if os.path.exists(f):return
    u="https://www.youtube.com/results?search_query="+urllib.parse.quote_plus(q(k,t))+"&sp=EgIQAQ%253D%253D&hl=en&gl=US"
    for a in range(3):
        h=subprocess.run(["curl","-s","-m","25","--compressed","-A","Mozilla/5.0","-H","Accept-Language: en",u],capture_output=True).stdout.decode("utf8","ignore")
        m=re.search(r'var ytInitialData = (\{.*?\});</script>',h,re.S)
        if m:break
        time.sleep(4*(a+1))
    else:print("fail",k,i,flush=True);return
    out=[]
    def w(o):
        if isinstance(o,dict):
            v=o.get('videoRenderer')
            if v:
                try:out.append([v['videoId'],"".join(r['text'] for r in v['title']['runs']),v['ownerText']['runs'][0]['text'],v['ownerText']['runs'][0]['navigationEndpoint']['browseEndpoint']['browseId'],v.get('lengthText',{}).get('simpleText',''),v.get('viewCountText',{}).get('simpleText',''),"V" if v.get('ownerBadges') else ""])
                except Exception:pass
            for y in o.values():w(y)
        elif isinstance(o,list):
            for y in o:w(y)
    w(json.loads(m[1]));json.dump(out[:20],open(f,"w"));time.sleep(.3)
order=[x for x in T if x[0] in("craft","langs")]+[x for x in T if x[0] not in("craft","langs") and not x[3]]
print(len(order),flush=True)
with ThreadPoolExecutor(5) as p:list(p.map(run,order))
print("done",len(os.listdir("c")),flush=True)
