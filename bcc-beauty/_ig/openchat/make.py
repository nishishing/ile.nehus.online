# src.py → <日付>.json（文・画像URL）と ../../oc/<日付>.jpg（画像）。使い方: PUPPETEER=<puppeteer-core の場所> python3 make.py [日付…]
import json, os, sys, subprocess, html
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, here)
from src import S
head = open(os.path.join(here, "page_head.html")).read()
oc = os.path.normpath(os.path.join(here, "../../oc")); tmp = os.path.join(here, "../out/openchat-auto"); os.makedirs(tmp, exist_ok=True)
shot = os.path.join(tmp, "shot.cjs")
open(shot, "w").write('''const p=require(process.env.PUPPETEER);(async()=>{const [,,i,o]=process.argv;const b=await p.launch({executablePath:"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",headless:true,args:["--hide-scrollbars"]});const g=await b.newPage();await g.setViewport({width:1080,height:1350});await g.goto("file://"+i,{waitUntil:"networkidle0"});await g.evaluate(()=>document.fonts.ready);await g.screenshot({path:o,type:"jpeg",quality:90});await b.close();})();''')
e = html.escape
for d in S:
    if sys.argv[1:] and d["date"] not in sys.argv[1:]: continue
    md = d["date"][5:].replace("-", "")
    url = f"https://bcc-tau.vercel.app/{d['sid']}?utm_source=openchat&utm_campaign={md}-{d['sid']}"
    text = "【" + "".join(d["h"]) + "】\n\nみなさん、こんばんは。BCCです。\n今日は、BCCで紹介している「" + d["sub"][1] + "」をご紹介します。\n\n" + d["intro"] + "\n\n" + d["desc"] + "\n\n" + "\n".join("・" + b for b in d["bullets"]) + "\n\n" + d["close"] + "\n" + url
    for bad in ["無料", "0円"]: assert bad not in text, (d["sid"], bad)
    json.dump({"text": text, "image": f"https://bcc-tau.vercel.app/oc/{d['date']}.jpg"}, open(os.path.join(here, d["date"] + ".json"), "w"), ensure_ascii=False, indent=2)
    cards = "".join(f'<div class="c"><div class="n">{i+1}</div><div><h2>{e(t)}</h2><p>{e(a)}<br>{e(b)}</p></div></div>' for i, (t, a, b) in enumerate(d["cards"]))
    body = f'<div class="hero"><div class="eb">{e(d["eb"])}</div><h1>{e(d["h"][0])}<br><span class="hl">{e(d["h"][1])}</span></h1><p class="sub">{e(d["sub"][0])}<br><b>{e(d["sub"][1])}</b></p></div>\n<div class="cards">{cards}</div><div class="btn">くわしく見る →</div></body></html>'
    page = os.path.join(tmp, d["date"] + ".html"); open(page, "w").write(head + body)
    subprocess.run(["node", shot, page, os.path.join(oc, d["date"] + ".jpg")], check=True)
    print("ok", d["date"], d["sid"])
