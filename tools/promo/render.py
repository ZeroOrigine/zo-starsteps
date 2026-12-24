import sys,asyncio,base64,os,time
from playwright.async_api import async_playwright
FPS=30
async def main():
  os.makedirs("fr",exist_ok=True)
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=await b.new_page(viewport={"width":1920,"height":1080})
    await pg.goto("http://localhost:8770/film.html?film=1");await pg.wait_for_function("window.ready===true",timeout=90000)
    n=int(37.2*FPS);t0=time.time()
    for i in range(int(sys.argv[1]),int(sys.argv[2]) if len(sys.argv)>2 else n,2):
      d=await pg.evaluate(f"shot({i/FPS:.5f},.92)");open(f"fr/{i:04d}.jpg","wb").write(base64.b64decode(d.split(",")[1]))
      if (i//2)%60==0:print(i,round(time.time()-t0),flush=True)
    print("done",round(time.time()-t0),flush=True);await b.close()
asyncio.run(main())
