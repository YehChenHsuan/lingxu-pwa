"""備援：Antigravity 沒產出的背景／全景改用 Codex 出圖（不去背、不附參考圖），同時 2 張。
用法: python tools/bg_codex.py"""
import json, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
SG = Path.home() / ".codex/skills/sprite-gen/.venv/Scripts/sprite-gen.exe"
STYLE = ("Cute bright Japanese-style chibi fantasy RPG background with Chinese xianxia flavor, soft painterly cel style, "
         "high-brightness gentle saturated colors, light from top-left. ")

def run(item):
    out = ROOT / item["out"]
    if out.exists(): return f"skip {item['id']}"
    if item.get("pano"):
        pr = (STYLE + "WIDE LANDSCAPE image (16:9, much wider than tall), side-scrolling game panorama, side view. Scene: " + item["prompt"] +
              ". The left and right edges continue naturally so the image can loop horizontally. No characters, no creatures, no text, no UI, no watermark.")
    else:
        pr = (STYLE + "TALL PORTRAIT image (9:16, much taller than wide). " + item["prompt"] +
              " No characters, no creatures, no text, no UI, no watermark. Keep the bottom 40% calm and simple so UI can sit on top.")
    t = time.time()
    for _ in range(2):
        r = subprocess.run([str(SG), "gen", "--provider", "codex", "--prompt", pr, "--out", str(out), "--report", str(out.with_suffix(".report.json"))],
                           capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=900)
        if r.returncode == 0 and out.exists(): return f"ok {item['id']} {time.time() - t:.0f}s (codex 備援)"
    return f"FAIL {item['id']}: {(r.stderr or r.stdout)[-300:]}"

if __name__ == "__main__":
    items = [i for i in json.loads((ROOT / "assets/art_list.json").read_text(encoding="utf-8")) if i["provider"] == "antigravity" and not (ROOT / i["out"]).exists()]
    print("待補", len(items), flush=True)
    with ThreadPoolExecutor(max_workers=2) as ex:
        for line in ex.map(run, items): print(line, flush=True)
