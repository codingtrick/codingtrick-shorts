import asyncio
from playwright.async_api import async_playwright
N='#14202F'; Y='#FFD23F'; R='#E02D3C'; C='#3FC8E8'
def box(v,bg='#fff',col=N,sz=150,fs=70,extra=''):
    return f'<div style="width:{sz}px;height:{sz}px;border:10px solid {N};border-radius:26px;background:{bg};display:flex;align-items:center;justify-content:center;font-size:{fs}px;color:{col};box-shadow:0 10px 0 #D9D2C3;{extra}">{v}</div>'
def row(items,idx=False,hl=None,sz=150,fs=70,gap=16,idxhl=None,red=None):
    bs=''.join(box(v,Y if i==hl else ('#FDE2E4' if i==red else '#fff'),R if i==red else N,sz,fs) for i,v in enumerate(items))
    out=f'<div style="display:flex;gap:{gap}px;padding:22px;border:8px dashed {N};border-radius:36px">{bs}</div>'
    if idx:
        ix=''.join(f'<div style="width:{sz+20}px;text-align:center;font-size:56px;color:{Y if i==idxhl else N};{"-webkit-text-stroke:10px "+N+";paint-order:stroke fill;font-size:90px" if i==idxhl else ""}">{i}</div>' for i in range(len(items)))
        out+=f'<div style="display:flex;gap:{gap-20}px;margin-top:14px;padding-left:20px">{ix}</div>'
    return f'<div style="display:flex;flex-direction:column;align-items:center">{out}</div>'
def curve(path,label):
    return f'''<div style="display:flex;align-items:center;gap:40px"><svg width="520" height="380" viewBox="0 0 520 380" style="background:#fff;border:10px solid {N};border-radius:30px">
<path d="M60 40 V320 H490" stroke="{N}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="{path}" stroke="{R}" stroke-width="16" fill="none" stroke-linecap="round"/></svg></div>'''
arrow=f'<div style="font-size:110px;color:{N};margin:0 10px">→</div>'
V={
1:("ARRAY",None,row([85,92,78,64,90],idx=True,hl=4)),
2:("BIG-O","notation",f'<div style="display:flex;align-items:flex-end;gap:28px;height:430px">'+''.join(f'<div style="display:flex;flex-direction:column;align-items:center;gap:12px"><div style="width:170px;height:{h}px;background:{c};border:10px solid {N};border-radius:20px"></div><div style="font-size:48px;color:{N}">{t}</div></div>' for h,c,t in [(70,'#7BD389','O(1)'),(150,C,'O(log n)'),(240,Y,'O(n)'),(330,R,'O(n²)')])+'</div>'),
3:("WHY INDEX 0?",None,row(['A','B','C','D'],idx=True,hl=0,idxhl=0,sz=160,fs=76)),
4:("INSERT","into an array",f'<div style="display:flex;flex-direction:column;align-items:center">{box(70,Y)}<div style="font-size:90px;color:{R};line-height:1;margin:6px">▼</div>{row([85,92,"",78,64],sz=140,fs=64)}</div>'),
5:("DELETE","from an array",row([85,92,'✕',64,90],red=2,sz=150,fs=70)),
6:("LINEAR SEARCH",None,f'<div style="display:flex;flex-direction:column;align-items:center"><div style="background:{Y};border:8px solid {N};border-radius:40px;padding:8px 34px;font-size:56px;color:{N};margin-bottom:24px">FIND: 78</div>{row([85,92,78,64,90],idx=True,hl=2)}</div>'),
7:("2D ARRAY",None,'<div style="display:grid;grid-template-columns:repeat(4,120px);gap:14px;padding:22px;border:8px dashed '+N+';border-radius:36px">'+''.join(box(v,Y if v==16 else '#fff',sz=120,fs=52) for v in range(10,22))+'</div>'),
8:("DYNAMIC ARRAY","how it grows",f'<div style="display:flex;flex-direction:column;align-items:center;gap:20px">{row([85,92,78,64],sz=110,fs=50)}<div style="font-size:90px;color:{R};line-height:1">▼ ×2</div>{row([85,92,78,64,"","","",""],sz=90,fs=38,gap=8)}</div>'),
9:("O(1)","constant time",curve("M60 190 H490","")),
10:("O(n)","linear time",curve("M60 320 L490 40","")),
11:("O(n²)","quadratic time",curve("M60 320 Q330 320 420 40","")),
12:("O(log n)","logarithmic time",curve("M60 320 C110 150 220 110 490 90","")),
13:("BEST vs WORST","case",f'<div style="display:flex;flex-direction:column;gap:18px;align-items:center">'+''.join(f'<div style="width:560px;background:{c};border:10px solid {N};border-radius:30px;padding:8px 0;text-align:center;font-size:64px;color:{N};box-shadow:0 10px 0 #D9D2C3">{t}</div>' for c,t in [('#7BD389','BEST'),(Y,'AVERAGE'),(R,'WORST')])+'</div>'),
14:("SPACE","complexity",f'<div style="background:#13203A;border:10px solid {N};border-radius:36px;padding:34px;display:grid;grid-template-columns:repeat(6,90px);gap:12px">'+''.join(f'<div style="height:90px;border:7px solid {C};border-radius:18px;background:{"rgba(63,200,232,.35)" if i<9 else "transparent"}"></div>' for i in range(18))+'</div>'),
15:("STRING",None,row(list('HELLO'),idx=True,sz=150,fs=80)),
16:("REVERSE","a string",f'<div style="display:flex;flex-direction:column;align-items:center;gap:16px">{row(list("hello"),sz=110,fs=62)}<div style="font-size:90px;color:{R};line-height:1">▼</div>{row(list("olleh"),sz=110,fs=62)}</div>'),
}
def html(n,t,sub,vis):
    words=t; fs=230 if len(t)<=6 else (180 if len(t)<=9 else 140)
    subh=f'<div style="font-size:70px;color:{N};margin-top:6px">{sub}</div>' if sub else ''
    return f'''<html><head><style>@font-face{{font-family:I;src:url(Inter-Black.otf)}}*{{box-sizing:border-box}}</style></head><body style="margin:0;width:1080px;height:1920px;background:rgb(244,241,234);font-family:I;position:relative;overflow:hidden">
<div style="position:absolute;top:120px;left:60px;font-size:46px;color:{N};opacity:.75">Coding Trick</div>
<div style="position:absolute;top:250px;right:60px;background:{R};color:#fff;font-size:72px;border:9px solid {N};border-radius:70px;padding:8px 40px;transform:rotate(4deg)">DSA #{n}</div>
<div style="position:absolute;top:420px;left:0;width:1080px;text-align:center">
<div style="font-size:{fs}px;line-height:1.02;color:{Y};-webkit-text-stroke:16px {N};paint-order:stroke fill;letter-spacing:-3px;padding:0 40px">{words}</div>{subh}</div>
<div style="position:absolute;top:{900 if sub or fs<200 else 860}px;left:0;width:1080px;display:flex;justify-content:center">{vis}</div>
<img src="presenter.png" style="position:absolute;left:40px;top:1350px;height:520px">
<div style="position:absolute;left:380px;top:1500px;background:#fff;border:9px solid {N};border-radius:34px;padding:18px 34px;font-size:64px;color:{N};line-height:1.1">Explained in<br><span style="color:{R}">60 seconds</span></div>
</body></html>'''
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1080,'height':1920})
        for n,(t,s,v) in V.items():
            open(f'c{n}.html','w').write(html(n,t,s,v))
            await pg.goto(f'file:///home/claude/covers/c{n}.html'); await pg.wait_for_timeout(150)
            await pg.screenshot(path=f'dsa-{n}-cover.jpg',type='jpeg',quality=90)
        await b.close()
asyncio.run(main())
