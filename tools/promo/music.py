import numpy as np, wave
SR=44100;T=37.2;N=int(SR*T);t=np.arange(N)/SR;mix=np.zeros((N,2))
def f(n):return 440*2**((n-69)/12)
OFF=0.
def add(sig,start,pan=0.,g=1.):
    start=start+OFF
    i=int(start*SR);j=min(N,i+len(sig));s=sig[:j-i]*g;mix[i:j,0]+=s*(1-pan)/1;mix[i:j,1]+=s*(1+pan)/1
def env(n,a,d):x=np.arange(n)/SR;return np.minimum(1,x/a)*np.exp(-x/d)
def pad(notes,start,dur,g=.05,bright=1.):
    n=int(dur*SR);x=np.arange(n)/SR;s=np.zeros(n)
    for m in notes:
        for det in(-.12,0,.12):fr=f(m+det*.1);s+=np.sin(2*np.pi*fr*x)+.3*bright*np.sin(2*np.pi*2*fr*x)
    e=np.minimum(1,x/.6)*np.minimum(1,(dur-x)/.6);add(s*e/len(notes)/3,start,0,g)
def bell(m,start,g=.12,pan=0):
    n=int(1.6*SR);x=np.arange(n)/SR;fr=f(m);s=(np.sin(2*np.pi*fr*x+2*np.sin(2*np.pi*fr*3.5*x)*np.exp(-x*3)))*np.exp(-x*3.2);add(s,start,pan,g)
def kick(start,g=.5):
    n=int(.35*SR);x=np.arange(n)/SR;fr=50+90*np.exp(-x*30);s=np.sin(2*np.pi*np.cumsum(fr)/SR)*np.exp(-x*9);add(s,start,0,g)
rng=np.random.default_rng(1)
def noise(dur):return rng.standard_normal(int(dur*SR))
def hat(start,g=.05):
    s=noise(.06);s=np.diff(s,prepend=0)*np.exp(-np.arange(len(s))/SR*60);add(s,start,.3,g)
def clap(start,g=.12):
    s=noise(.2);s=np.diff(s,prepend=0)*np.exp(-np.arange(len(s))/SR*22);add(s,start,-.2,g)
def whoosh(center,dur=1.2,g=.25):
    n=int(dur*SR);x=np.arange(n)/SR;s=noise(dur);k=np.exp(-((x-dur*.7)/(dur*.25))**2)
    # simple moving lowpass rising
    out=np.zeros(n);y=0
    a=np.clip(.02+.5*(x/dur)**2,0,1)
    for i in range(n):y+=a[i]*(s[i]-y);out[i]=y
    add(out*k,center-dur*.7,0,g)
# intro 0-4.2: shimmer pad + rising bells
pad([60,64,67,71],0,4.6,.06)
for i,m in enumerate([72,76,79,83,84,88]):bell(m,.4+i*.45,.08,(-1)**i*.4)

def boom(st,g=.7):
    n=int(1.1*SR);x=np.arange(n)/SR;fr=34+70*np.exp(-x*14);s=np.tanh(1.8*np.sin(2*np.pi*np.cumsum(fr)/SR))*np.exp(-x*4.2);add(s,st,0,g)
    c=noise(.5);add(np.diff(c,prepend=0)*np.exp(-np.arange(len(c))/SR*11),st,.1,g*.22)
def riser(end,dur=.9,g=.1):
    n=int(dur*SR);x=np.arange(n)/SR;s=np.sin(2*np.pi*np.cumsum(220*2**(x/dur*2.2))/SR)*(x/dur)**2;add(s,end-dur,0,g)
def twinkle(st,g=.07):
    for i,mm in enumerate([84,88,91,96,100]):bell(mm,st+i*.045,g,(-1)**i*.5)
# transitions
for b_ in(4.2,7.8,11.4,19.8,31.6):whoosh(b_+.3,1.2,.3);riser(b_+.25)
boom(1.7,.6);twinkle(1.75)
OFF=7.2
# pro 4.2-12.6: dark cool, beat at 120bpm
pad([57,60,64,67],4.2,4.4,.06,.6);pad([53,57,60,64],8.4,4.4,.06,.6)
b=.5
for k in range(int(8.4/b)):
    st=4.2+k*b;kick(st,.55 if k%2==0 else .35)
    hat(st+b/2)
    if k%4==2:clap(st,.1)
for i,m in enumerate([45,45,52,45,41,41,48,41]):  # bass
    n=int(1.0*SR);x=np.arange(n)/SR;s=np.tanh(2*np.sin(2*np.pi*f(m)*x))*env(n,.01,.5);add(s,4.2+i*1.05,0,.12)
for i in range(4):bell(76+[0,3,5,7][i],6.8+i*.5,.07,.3)
# super 12.6-24.4: bright major, bells arpeggio
chords=[[60,64,67,72],[65,69,72,76],[67,71,74,79],[64,67,71,76]]
for c,ch in enumerate(chords):pad(ch,12.6+c*2.95,3.2,.06,1.2)
arp=[0,1,2,3,2,1]
for k in range(int(11.8/.25)):
    ch=chords[min(3,int(k*.25/2.95))];bell(ch[arp[k%6]]+12,12.6+k*.25,.05,(-1)**k*.5)
for k in range(int(11.8/b)):
    st=12.6+k*b;kick(st,.45 if k%2==0 else .25);hat(st+b/2,.04)
    if k%4==2:clap(st,.1)
for i,m in enumerate([84,88,91,96]):bell(m,12.85+i*.5,.09)   # write-on sparkle

for h in(4.7,5.2,5.7):boom(h,.6)
for h in(7.2,7.7,8.2,8.7):twinkle(h,.04)
twinkle(14.95,.08);boom(14.95,.4)
for k in range(5):boom(15.95+k*1.6,.35);twinkle(15.95+k*1.6,.06)
OFF=-20.2
# music maker 24.4-28: plays the blocks on screen
PAT=["0000000100000010","0000010000010001","0010100000100100","1001001010000000","0100000101001000","1000100010001000","0000100000001000","1000100010001000"]
pad([48,55],24.4,3.7,.03,.4)
for i in range(6):bell(84+[0,2,4,7,9,12][i],24.55+i*.1,.03)
for c in range(16):
    st=24.4+.9+c*.15
    for rr,row in enumerate(PAT):
        if row[c]=="1":
            if rr<6:bell([84,81,79,76,74,72][rr],st,.13,(c-8)/16)
            elif rr==6:clap(st,.14)
            else:kick(st,.5)
# drawing pad 28-31.6: soft pencil, then Pip cheers at 30.1
pad([65,69,72,76],28.0,2.2,.05);pad([67,71,74,79],30.1,1.7,.06,1.2)
for i in range(9):
    s_=noise(.16);s_=np.convolve(s_,np.ones(6)/6,'same')*np.sin(np.pi*np.arange(len(s_))/len(s_));add(s_,28.2+i*.21,-.3,.035)
for i,mm in enumerate([79,83,86,91,95]):bell(mm,30.1+i*.07,.12,(-1)**i*.4)
clap(30.1,.15);clap(30.35,.12);clap(30.6,.1)

boom(30.1,.45)
OFF=0.
# end 31.6-37.2
pad([60,64,67,71,74],31.6,5.6,.08,1.)
kick(31.6,.6)
for i,m in enumerate([72,79,84,88,91]):bell(m,32.6+i*.35,.1,(-1)**i*.3)

boom(32.55,.7)
for k in range(9):kick(32.6+k*.5,.32);hat(32.85+k*.5,.04)
for i in range(4):
    st=32.5+i*.42;c=noise(.7);add(np.diff(c,prepend=0)*np.exp(-np.arange(len(c))/SR*7),st,(-1)**i*.5,.05);twinkle(st+.05,.04)
# master
mix/=np.percentile(np.abs(mix),99.7);mix=np.tanh(mix*1.15);mix/=np.max(np.abs(mix))*1.1
fade=np.minimum(1,(T-t)/1.2);mix*=fade[:,None]
w=wave.open("music.wav","wb");w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype(np.int16).tobytes());w.close()
print("ok")
