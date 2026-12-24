import json,re,os,time,subprocess,sys,urllib.parse
from concurrent.futures import ThreadPoolExecutor
T=json.load(open('topics.json'))
HINT={"ai":"artificial intelligence","code":"coding","space":"space","money":"money","sci":"science","math":"math","animals":"animal facts","earth":"earth science","body":"human body","history":"history","art":"art","words":"english"}
LG="Spanish French Hindi Chinese Portuguese German Japanese Arabic Italian Korean Russian Tamil Bengali Punjabi Marathi Urdu Swahili Turkish Indonesian".split()
import pick
_,MISS,_,_=pick.main()
H2={"ai":["Crash Course AI","LearningMole AI for kids","TED-Ed robots"],"code":["coding for kids Kodable CodeMonkey","Crash Course Computer Science","Tynker Code.org"],"space":["SciShow Space","Star Walk","NASA"],"money":["LearningMole financial education","Easy Peasy Finance","Two Cents"],"sci":["SciShow Kids","Peekaboo Kidz"],"math":["Math with Mr J","Khan Academy"],"animals":["Animal Fact Files","Nat Geo Kids"],"earth":["National Geographic","Learn Bright"],"body":["Operation Ouch","KidsHealth"],"history":["Simple History","TED-Ed"],"art":["Art for Kids Hub","The Met","wikiHow"],"words":["Teaching Without Frills","BBC Learning English","EasyTeaching"]}
def q(k,t):
    n=sum(map(ord,t));core=re.sub(r" in simple words|\(.*?\)|, simply","",t)
    if k=="craft":
        m=re.match(r"Make a (.+) from (.+)",t);c=["Easy Peasy and Fun","Red Ted Art","Simple Everyday Mom","Baker Ross"][n%4]
        return f"{m[2]} {m[1]} craft {c}" if m else f"{core} {c}"
    if k=="langs":
        a,_,b=t.partition(": ")
        if b and a in LG:return f"{a} {b.replace('introducing yourself','introduce yourself my name is')} vocabulary lesson beginners"
        if a=="Sign Language":return f"ASL signs {b} Learn How to Sign"
        return f"{b or a} language explained TED-Ed"
    h=H2[k];return f"{core} {h[n%len(h)]}"
def run(x):
    k,i,t,_=x;f=f"c2/{k}_{i}.json"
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
order=[x for x in T if x[1] in set(MISS[x[0]])]
print(len(order),flush=True)
with ThreadPoolExecutor(5) as p:list(p.map(run,order))
print("done",len(os.listdir("c2")),flush=True)
