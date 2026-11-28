"""連續動作圖批次：sprite-gen（Codex 出圖，native alpha，附原立繪 --ref）產生橫條圖 → 依透明間隙切格 → 腳底對齊輸出
assets/anim/<物種>/walk_0..3.png、hop_0..1.png（512×512）。已存在完整檔案的物種會略過。
用法: python tools/anim_batch.py 物種1 物種2 ...      （同時 2 張出圖）"""
import subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SG = Path.home() / ".codex/skills/sprite-gen/.venv/Scripts/sprite-gen.exe"
STYLE = ("Cute bright Japanese-style chibi fantasy monster-taming RPG with Chinese xianxia flavor. Clean dark blue-grey outlines (not pure black), "
         "two-tone cel shading with one soft highlight, soft light from top-left, high-brightness gentle saturated colors. "
         "The character must look exactly like the reference image (same colors, face, markings and accessories). ")
LEGLESS = {"cloudkoi", "tidalkoi", "skywhale", "moss"}

def prompt(sp, act):
    n = 4 if act == "walk" else 2
    if act == "walk":
        motion = ("a smooth floating/bouncing forward cycle (body bobs up and down, tail or fins sway)" if sp in LEGLESS
                  else "a walk cycle: left foot forward, passing pose, right foot forward, passing pose")
    else:
        motion = "a happy jump: frame 1 crouching to take off, frame 2 in the air with paws raised"
    return (STYLE + f"Sprite sheet: ONE horizontal row of exactly {n} frames of the same creature, side view facing RIGHT, showing {motion}. "
            "Every frame the same size and scale, feet (or lowest point) on the same baseline, frames evenly spaced with clear empty transparent gaps "
            "between them, nothing cut off. Transparent background, no ground, no shadow, no text, no frame borders.")

def segments(a, n):
    """依 alpha 的欄位占用切出 n 段（取最寬的 n 段，依 x 排序）"""
    col = (a > 40).sum(axis=0) > 2
    segs, x = [], 0
    while x < len(col):
        if col[x]:
            s = x
            while x < len(col) and col[x]: x += 1
            segs.append((s, x))
        else: x += 1
    # 把很窄的碎片併入最近的大段
    big = sorted(sorted(segs, key=lambda t: t[1] - t[0], reverse=True)[:n])
    if len(big) < n: return None
    merged = [list(b) for b in big]
    for s in segs:
        if s in big: continue
        c = (s[0] + s[1]) / 2; k = min(range(n), key=lambda i: abs((merged[i][0] + merged[i][1]) / 2 - c))
        merged[k][0] = min(merged[k][0], s[0]); merged[k][1] = max(merged[k][1], s[1])
    return [tuple(m) for m in merged]

def slice_strip(png, n):
    im = Image.open(png).convert("RGBA"); a = np.array(im.getchannel("A"))
    seg = segments(a, n)
    if not seg: return None
    cells = []
    for x0, x1 in seg:
        c = im.crop((x0, 0, x1, im.height)); bb = c.getchannel("A").getbbox(); cells.append(c.crop(bb))
    H = max(c.height for c in cells); W = max(c.width for c in cells); s = min(440 / H, 440 / W, 1.0)
    out = []
    for c in cells:
        c = c.resize((max(1, round(c.width * s)), max(1, round(c.height * s))), Image.LANCZOS)
        cv = Image.new("RGBA", (512, 512), (0, 0, 0, 0)); cv.alpha_composite(c, ((512 - c.width) // 2, 476 - c.height)); out.append(cv)
    return out

def gen(sp, act):
    d = ROOT / "assets/anim" / sp; d.mkdir(parents=True, exist_ok=True)
    n = 4 if act == "walk" else 2
    if all((d / f"{act}_{i}.png").exists() for i in range(n)): return f"skip {sp} {act}"
    ref = ROOT / f"assets/raw/{sp}.png.raw.png"
    if not ref.exists(): ref = ROOT / f"assets/raw/{sp}.png"
    strip = ROOT / "assets/anim/.strips" / f"{sp}_{act}.png"; strip.parent.mkdir(parents=True, exist_ok=True)
    t = time.time()
    for attempt in range(2):
        if strip.exists(): strip.unlink()
        r = subprocess.run([str(SG), "gen", "--provider", "codex", "--prompt", prompt(sp, act), "--out", str(strip), "--report", str(strip.with_suffix(".json")),
                            "--transparent", "--alpha-mode", "native", "--trim-alpha", "--ref", str(ref)], capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=900)
        if r.returncode == 0 and strip.exists():
            frames = slice_strip(strip, n)
            if frames:
                for i, f in enumerate(frames): f.save(d / f"{act}_{i}.png")
                return f"ok {sp} {act} {time.time() - t:.0f}s"
    return f"FAIL {sp} {act}: {(r.stderr or r.stdout)[-300:] if r else ''} (切格失敗或出圖失敗)"

if __name__ == "__main__":
    jobs = [(sp, act) for sp in sys.argv[1:] for act in ("walk", "hop")]
    with ThreadPoolExecutor(max_workers=2) as ex:
        for line in ex.map(lambda j: gen(*j), jobs): print(line, flush=True)
