// 使い方: node rec.mjs <sid> [秒=18]  … reels/<sid>.html を録って out/<sid>-reel.mp4 にする（60fps で撮り2コマ混ぜて30fps）
// --still 1.2,4 を付けると、その秒の静止画だけ（確認用）。⚠️ puppeteer-core が要る（PUPPETEER=<node_modules/puppeteer-core の場所>）
import fs from "node:fs"; import os from "node:os"; import path from "node:path"; import { execFileSync } from "node:child_process"; import { fileURLToPath, pathToFileURL } from "node:url"; import { createRequire } from "node:module";
const here = path.dirname(fileURLToPath(import.meta.url)), [sid, ...rest] = process.argv.slice(2);
const puppeteer = createRequire(import.meta.url)(process.env.PUPPETEER || "puppeteer-core");
const si = rest.indexOf("--still"), still = si >= 0 ? rest[si + 1].split(",").map(Number) : null, dur = +(si == 0 ? 18 : rest[0] || 18);
const b = await (puppeteer.default || puppeteer).launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true, args: ["--hide-scrollbars", "--allow-file-access-from-files"] });
const p = await b.newPage(); p.on("pageerror", e => console.error("頁の誤り:", e.message));
await p.setViewport({ width: 1080, height: 1920 }); await p.goto(pathToFileURL(path.join(here, sid + ".html")).href); await new Promise(r => setTimeout(r, 500));
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "reel-")), ts = still || Array.from({ length: dur * 60 }, (_, i) => i / 60);
for (let i = 0; i < ts.length; i++) { await p.evaluate(t => render(t), ts[i]); await p.screenshot({ path: `${dir}/f${String(i).padStart(4, "0")}.jpg`, type: "jpeg", quality: 92 }); }
await b.close();
if (still) { const o = path.join(here, "../out", sid + "-reel-check.png"); execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", dir + "/f%04d.jpg", "-vf", `scale=360:-1,tile=${Math.min(5, ts.length)}x${Math.ceil(ts.length / 5)}`, "-frames:v", "1", o]); console.log(o); }
else { const o = path.join(here, "../out", sid + "-reel.mp4"); execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", "60", "-i", dir + "/f%04d.jpg", "-vf", "tmix=frames=2,fps=30", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "19", "-movflags", "+faststart", o]); console.log(o); }
fs.rmSync(dir, { recursive: true });
