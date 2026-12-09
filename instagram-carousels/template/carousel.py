"""Coding Trick Instagram carousel maker. Usage: python3 carousel.py spec.json outdir
spec = {"tag":"DSA CHEAT SHEET","title":"BIG-O","subtitle":"time complexity in 1 minute",
 "slides":[{"heading":"O(1) constant","body":["Same work for any input size"],"code":"arr[3]  # one jump","color":"green"}],
 "question":"Which one is binary search?"}"""
import asyncio, json, sys, html as H
from pathlib import Path
from playwright.async_api import async_playwright
N='#14202F'; Y='#FFD23F'; R='#E02D3C'; CY='#3FC8E8'; G='#7BD389'; BG='rgb(244,241,234)'
COL={'green':G,'yellow':Y,'red':R,'cyan':CY,'white':'#fff'}
HERE=Path(__file__).resolve().parent
def page(inner,i,total):
    return f'''<html><head><style>@font-face{{font-family:I;src:url({HERE}/Inter-Black.otf)}}*{{box-sizing:border-box}}
body{{margin:0;width:1080px;height:1350px;background:{BG};font-family:I;position:relative;overflow:hidden;color:{N}}}</style></head><body>
<div style="position:absolute;top:50px;left:60px;font-size:40px;opacity:.75">Coding Trick</div>
<div style="position:absolute;top:50px;right:60px;font-size:40px;opacity:.75">{i}/{total}</div>{inner}</body></html>'''
def cover(s,total):
    return page(f'''<div style="position:absolute;top:170px;left:60px;background:{R};color:#fff;font-size:52px;border:8px solid {N};border-radius:60px;padding:6px 34px;transform:rotate(-3deg)">{H.escape(s.get("tag","CHEAT SHEET"))}</div>
<div style="position:absolute;top:330px;left:0;width:1080px;text-align:center;padding:0 50px">
<div style="font-size:{200 if len(s["title"])<=8 else 140}px;line-height:1.02;color:{Y};-webkit-text-stroke:16px {N};paint-order:stroke fill;letter-spacing:-3px">{H.escape(s["title"])}</div>
<div style="font-size:64px;margin-top:20px">{H.escape(s.get("subtitle",""))}</div></div>
<img src="{HERE}/presenter.png" style="position:absolute;left:60px;top:860px;height:470px">
<div style="position:absolute;left:400px;top:1010px;background:#fff;border:9px solid {N};border-radius:34px;padding:20px 34px;font-size:56px;line-height:1.15">Swipe to learn <span style="color:{R}">→</span><br><span style="font-size:42px;opacity:.8">Save it for later 📌</span></div>''',1,total)
def slide(sl,i,total):
    c=COL.get(sl.get('color','yellow'),Y)
    body=''.join(f'<li style="margin:0 0 22px">{H.escape(b)}</li>' for b in sl.get('body',[]))
    code=f'<div style="margin-top:30px;background:#13203A;color:#EAF6FF;border:8px solid {N};border-radius:28px;padding:30px 36px;font-family:monospace;font-weight:700;font-size:54px;white-space:pre-wrap">{H.escape(sl["code"])}</div>' if sl.get('code') else ''
    return page(f'''<div style="position:absolute;bottom:60px;left:60px;font-size:40px;opacity:.7">Save this for later 📌</div><div style="position:absolute;top:130px;bottom:150px;left:60px;right:60px;display:flex;flex-direction:column;justify-content:center">
<div style="display:inline-block;background:{c};border:10px solid {N};border-radius:30px;padding:14px 38px;font-size:{90 if len(sl["heading"])<16 else 70}px;align-self:flex-start;box-shadow:0 10px 0 #D9D2C3">{H.escape(sl["heading"])}</div>
<ul style="font-size:66px;line-height:1.22;margin:60px 0 0;padding-left:50px;font-family:I">{body}</ul>{code}</div>''',i,total)
def last(s,total):
    q=H.escape(s.get('question','Which part was new to you?'))
    return page(f'''<div style="position:absolute;top:190px;left:60px;right:60px;text-align:center">
<div style="font-size:70px;line-height:1.15">{q}</div><div style="font-size:120px;margin:10px 0 40px">👇</div>
<div style="background:#fff;border:10px solid {N};border-radius:40px;padding:40px;font-size:58px;line-height:1.3">
Follow <span style="color:{R}">@codingtrick</span><br>for a new lesson every day<br><span style="font-size:44px;opacity:.8">Full lessons on YouTube → link in bio</span></div></div>
<img src="{HERE}/presenter.png" style="position:absolute;left:390px;top:960px;height:390px">''',total,total)
async def main(spec,out):
    s=json.load(open(spec)); out=Path(out).resolve(); out.mkdir(parents=True,exist_ok=True)
    total=len(s['slides'])+2
    pages=[cover(s,total)]+[slide(x,i+2,total) for i,x in enumerate(s['slides'])]+[last(s,total)]
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1080,'height':1350})
        for i,h in enumerate(pages,1):
            f=out/f'slide-{i:02d}.html'; f.write_text(h)
            await pg.goto(f'file://{f}'); await pg.wait_for_timeout(150)
            await pg.screenshot(path=str(out/f'slide-{i:02d}.jpg'),type='jpeg',quality=90); f.unlink()
        await b.close()
asyncio.run(main(sys.argv[1],sys.argv[2]))
