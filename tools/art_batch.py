"""批次出圖：讀 assets/art_list.json，依 provider 分組，codex 同時最多 3 張、antigravity 依序。
用法: python tools/art_batch.py codex|antigravity
已存在的輸出檔會略過（重生請先刪檔）。"""
import json, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
GEN = Path.home() / ".claude/local-plugins/gamedev-local/plugins/gamedev/skills/game-art-imagegen/scripts/gen_image.py"
STYLE_C = ("Cute bright Japanese-style chibi fantasy monster-taming RPG with Chinese xianxia flavor. Clean dark blue-grey outlines (not pure black), "
           "two-tone cel shading with one soft highlight, soft light from top-left, high-brightness gentle saturated colors. Match the art style of the reference image exactly. ")
TAIL_C = (" Full body, front 3/4 view, centered, 8% empty margin, no ground, no shadow. Transparent background. Single subject only. "
          "No text, no watermark, no frame. Original design that does not resemble any existing franchise creature or character.")
STYLE_A = ("Vertical 9:16 background illustration for a cute bright Japanese-style chibi fantasy RPG with Chinese xianxia flavor, soft painterly cel style, "
           "high-brightness gentle saturated colors, light from top-left. ")
TAIL_A = (" No characters, no creatures, no text, no UI, no watermark. Keep the bottom 40% of the image calm and simple (open ground) so UI can sit on top; visual interest in the upper part.")

def usable(p):
    from PIL import Image
    im = Image.open(p)
    if im.mode != "RGBA": return True
    a = im.getchannel("A").resize((64, 64))
    return sum(1 for v in a.tobytes() if v > 200) / 4096 > .12

def run(item, provider):
    out = ROOT / item["out"]
    if out.exists() and (provider != "codex" or out.with_name(out.name + ".raw.png").exists() or usable(out)):
        return f"skip {item['id']}"
    cmd = [sys.executable, str(GEN), "--provider", provider, "--out", str(out)]
    if provider == "codex":
        # 直接呼叫 sprite-gen：附參考圖時預設會用洋紅去背而把圖去光，指定 native 透明
        sg = Path.home() / ".codex/skills/sprite-gen/.venv/Scripts/sprite-gen.exe"
        cmd = [str(sg), "gen", "--provider", "codex", "--prompt", STYLE_C + item["prompt"] + TAIL_C, "--out", str(out),
               "--report", str(out.with_suffix(".report.json")), "--transparent", "--alpha-mode", "native", "--trim-alpha",
               "--ref", str(ROOT / "assets/raw/hero.png")]
    else:
        if item.get("pano"):   # 橫向捲動用全景
            pr = ("Wide horizontal 16:9 side-scrolling game background panorama, side view, cute bright Japanese chibi fantasy RPG with Chinese xianxia flavor, soft painterly cel style, high-brightness gentle colors. Scene: " + item["prompt"] +
                  ". The left and right edges must continue naturally so the image can loop horizontally (seamless tile). No characters, no creatures, no text, no UI, no watermark.")
        else: pr = STYLE_A + item["prompt"] + TAIL_A
        cmd += ["--model", item.get("model", "gemini-3.8-flash-medium"), "--prompt", pr]
    t = time.time()
    for attempt in range(2):
        if attempt and provider != "codex":   # Antigravity 第一個模型沒產出時，換另一個模型重試
            cmd = cmd + ["--overwrite"]
            if "--model" in cmd: cmd[cmd.index("--model") + 1] = "gemini-4-argon-medium"
        if provider == "codex" and out.exists(): out.unlink()
        r = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=900)
        if r.returncode == 0 and out.exists():
            return f"ok {item['id']} {time.time() - t:.0f}s {r.stdout.strip().splitlines()[-1] if r.stdout.strip() else ''}"
    return f"FAIL {item['id']}: {(r.stderr or r.stdout)[-400:]}"

if __name__ == "__main__":
    provider = sys.argv[1]
    items = [i for i in json.loads((ROOT / "assets/art_list.json").read_text(encoding="utf-8")) if i["provider"] == provider]
    with ThreadPoolExecutor(max_workers=3 if provider == "codex" else 1) as ex:
        for line in ex.map(lambda i: run(i, provider), items):
            print(line, flush=True)
