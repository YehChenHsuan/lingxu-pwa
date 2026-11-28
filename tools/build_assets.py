"""素材建置：assets/raw/*.png → assets/img/*.webp（裁透明邊、縮到顯示尺寸 2 倍以內、WebP 有損＋透明）
並產生 PWA 圖示、sw.js 的快取清單。用法: python tools/build_assets.py
Codex 後處理偶爾把圖裁壞（主體幾乎全透明）；此時改用 *.png.raw.png 原圖並自行去背。"""
import json, os, re
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
RAW, OUT, ICON = ROOT / "assets/raw", ROOT / "assets/img", ROOT / "icons"
OUT.mkdir(parents=True, exist_ok=True); ICON.mkdir(exist_ok=True)
# 遊戲中最大顯示高度（虛擬像素 @1080 寬）。手機 DPR 2~3 但虛擬畫布已縮放約 0.35~0.4，取 1.0 倍即可清晰。
SPRITE_H = {"hero": 640, "suyao": 600, "boatman": 620, "lulu": 360, "blightjiao": 600, "blightroc": 600, "cauldron": 440}
DEFAULT_SPRITE_H = 480
BG_SIZE = (720, 1290)

def usable(im):
    if im.mode != "RGBA": return True
    a = im.getchannel("A"); bbox = a.getbbox()
    if not bbox: return False
    w, h = bbox[2] - bbox[0], bbox[3] - bbox[1]
    opaque = sum(1 for v in a.resize((64, 64)).getdata() if v > 200) / 4096
    return w > im.width * .35 and h > im.height * .35 and opaque > .12

def key_out_white(im):
    """原圖若沒有透明：把與四角相連的近白色背景去掉（簡易洪水填色）。"""
    im = im.convert("RGBA")
    if im.getchannel("A").getextrema()[0] < 250: return im
    from PIL import ImageChops
    w, h = im.size; px = im.load(); seen = set(); stack = [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)]
    while stack:
        x, y = stack.pop()
        if (x, y) in seen or not (0 <= x < w and 0 <= y < h): continue
        r, g, b, a = px[x, y]
        if r + g + b < 700: continue
        seen.add((x, y)); px[x, y] = (r, g, b, 0)
        stack += [(x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)]
    return im

def process_sprite(sid):
    src = RAW / f"{sid}.png"; raw = RAW / f"{sid}.png.raw.png"
    im = Image.open(src).convert("RGBA") if src.exists() else None
    note = ""
    if im is None or not usable(im):
        if not raw.exists(): return None, "missing"
        im = key_out_white(Image.open(raw)); note = "（後處理損壞，改用原圖）"
    im = clean_alpha(im)
    bbox = im.getchannel("A").getbbox(); im = im.crop(bbox)
    th = SPRITE_H.get(sid, DEFAULT_SPRITE_H) - 2 * OUTLINE
    if im.height > th: im = im.resize((round(im.width * th / im.height), th), Image.LANCZOS)
    im = sticker_outline(im)
    out = OUT / f"{sid}.webp"; im.save(out, "WEBP", quality=84, alpha_quality=100, method=6)
    return out, note

# ── 邊緣整理：去掉淡雜點與漂浮碎片，再加統一的貼紙描邊 ──
OUTLINE = 7          # 白色描邊寬（輸出像素）
def clean_alpha(im):
    import numpy as np
    from scipy import ndimage
    a = np.array(im.getchannel("A")).astype(np.int32)
    solid = a >= 64                                            # 半透明煙霧、光暈不算主體
    lab, n = ndimage.label(solid, structure=np.ones((3, 3)))
    if n:
        sizes = ndimage.sum(solid, lab, range(1, n + 1)); keep_ids = [i + 1 for i, s in enumerate(sizes) if s >= sizes.max() * .02]
        keep = np.isin(lab, keep_ids)
        keep = ndimage.binary_dilation(keep, iterations=2)    # 保留主體邊緣的抗鋸齒像素
        a = np.where(keep, a, 0)
    a[a < 24] = 0                                              # 去掉殘留淡雜點
    out = im.copy(); out.putalpha(Image.fromarray(a.astype("uint8"))); return out

def sticker_outline(im):
    import numpy as np
    from scipy import ndimage
    pad = OUTLINE + 3
    big = Image.new("RGBA", (im.width + pad * 2, im.height + pad * 2), (0, 0, 0, 0)); big.alpha_composite(im, (pad, pad))
    a = np.array(big.getchannel("A")) > 110
    yy, xx = np.mgrid[-OUTLINE - 2:OUTLINE + 3, -OUTLINE - 2:OUTLINE + 3]
    white = ndimage.binary_dilation(a, structure=(xx * xx + yy * yy) <= OUTLINE * OUTLINE)
    dark = ndimage.binary_dilation(a, structure=(xx * xx + yy * yy) <= (OUTLINE + 2) ** 2)
    blur = lambda m: Image.fromarray((m * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(.8))
    base = Image.new("RGBA", big.size, (43, 58, 85, 0)); base.putalpha(blur(dark))      # 外圈細深藍線
    w = Image.new("RGBA", big.size, (255, 255, 255, 0)); w.putalpha(blur(white)); base.alpha_composite(w)
    base.alpha_composite(big); return base

def process_bg(bid):
    src = RAW / f"{bid}.png"
    if not src.exists(): return None, "missing"
    im = Image.open(src).convert("RGB"); tw, th = BG_SIZE
    s = max(tw / im.width, th / im.height); im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    l, t = (im.width - tw) // 2, (im.height - th) // 2; im = im.crop((l, t, l + tw, t + th))
    out = OUT / f"{bid}.webp"; im.save(out, "WEBP", quality=74, method=6)
    return out, ""

def process_pano(pid):
    """橫向全景：最右 12% 與最左端交叉淡化後裁掉，左右接起來就沒有接縫（不用鏡像，避免對稱感）。"""
    import numpy as np
    src = RAW / f"{pid}.png"
    if not src.exists(): return None, "missing"
    a = np.asarray(Image.open(src).convert("RGB")).astype(np.float32); h, w, _ = a.shape; n = int(w * .12)
    t = np.linspace(0, 1, n)[None, :, None]
    out = a[:, :w - n].copy(); out[:, :n] = a[:, w - n:] * (1 - t) + a[:, :n] * t
    im = Image.fromarray(out.clip(0, 255).astype("uint8"))
    o = OUT / f"{pid}.webp"; im.save(o, "WEBP", quality=72, method=6)
    return o, "（無縫接合）"

def build_anims():
    """assets/anim/<物種>/walk_0..N.png、hop_0..N.png → assets/img/anim_<物種>_<動作>.webp（橫向圖集，各格同尺寸、腳底對齊）
    並寫出 js/anims.js：window.ANIMS = { 物種: { 動作: 格數, fw: 格寬, fh: 格高 } }"""
    import glob, json as _j
    meta = {}
    for d in sorted((ROOT / "assets/anim").glob("*")):
        if not d.is_dir() or d.name.startswith("."): continue
        for act in ("walk", "hop"):
            files = sorted(d.glob(f"{act}_*.png"), key=lambda p: int(p.stem.split("_")[-1]))
            if not files: continue
            ims = [clean_alpha(Image.open(f).convert("RGBA")) for f in files]
            boxes = [im.getchannel("A").getbbox() for im in ims]
            if not all(boxes): continue
            # 共同裁切框：保留各格相對位置（腳底對齊），再統一縮放到 300px 高
            l = min(b[0] for b in boxes); t = min(b[1] for b in boxes); r = max(b[2] for b in boxes); btm = max(b[3] for b in boxes)
            ims = [im.crop((l, t, r, btm)) for im in ims]
            fh = 300; fw = round((r - l) * fh / (btm - t))
            ims = [sticker_outline(im.resize((fw - 2 * OUTLINE, fh - 2 * OUTLINE), Image.LANCZOS)) for im in ims]
            fw, fh = ims[0].size
            strip = Image.new("RGBA", (fw * len(ims), fh), (0, 0, 0, 0))
            for i, im in enumerate(ims): strip.alpha_composite(im, (i * fw, 0))
            strip.save(OUT / f"anim_{d.name}_{act}.webp", "WEBP", quality=84, alpha_quality=100, method=6)
            meta.setdefault(d.name, {"fw": fw, "fh": fh})[act] = len(ims)
    (ROOT / "js/anims.js").write_text("// 由 tools/build_assets.py 自動產生：探索時的連續動作圖集\nwindow.ANIMS = " + _j.dumps(meta) + ";\n", encoding="utf-8")
    return meta

def icons():
    bg = Image.new("RGBA", (512, 512), (30, 42, 68, 255)); d = ImageDraw.Draw(bg)
    d.ellipse((40, 40, 472, 472), fill=(247, 201, 72, 255))
    src = OUT / "cauldron.webp"
    if src.exists():
        c = Image.open(src).convert("RGBA"); c.thumbnail((330, 330)); bg.alpha_composite(c, ((512 - c.width) // 2, (512 - c.height) // 2 + 10))
    q = lambda im: im.convert("RGB").quantize(256, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.FLOYDSTEINBERG)   # PNG8，圖示不需透明
    q(bg).save(ICON / "icon-512.png", optimize=True)
    q(bg.resize((192, 192), Image.LANCZOS)).save(ICON / "icon-192.png", optimize=True)
    q(bg.resize((180, 180), Image.LANCZOS)).save(ICON / "icon-180.png", optimize=True)
    m = Image.new("RGBA", (512, 512), (30, 42, 68, 255)); inner = bg.resize((360, 360), Image.LANCZOS); m.alpha_composite(inner, (76, 76))
    q(m).save(ICON / "icon-maskable-512.png", optimize=True)

def write_sw():
    files = ["./", "index.html", "manifest.webmanifest", "js/audio-files.js", "js/anims.js"]
    for p in sorted((ROOT / "js").rglob("*.js")): files.append(p.relative_to(ROOT).as_posix())
    for p in sorted((ROOT / "data").glob("*.js")): files.append(p.relative_to(ROOT).as_posix())
    # 只預快取核心圖片（標題、主角、第一回、起始妖靈）；其他章節的圖第一次載入時由 SW 自動補進快取
    core = {"bg_title", "hero", "lulu", "suyao", "cauldron", "bg_town", "bg_forest", "bg_valley", "pano_forest", "pano_valley", "moss", "emberkit", "dewfrog",
            *[f"anim_{s}_{a}" for s in ("moss", "emberkit", "dewfrog") for a in ("walk", "hop")]}
    for p in sorted(OUT.glob("*.webp")):
        if p.stem in core: files.append(p.relative_to(ROOT).as_posix())
    for p in sorted(ICON.glob("*.png")): files.append(p.relative_to(ROOT).as_posix())
    files = list(dict.fromkeys(f for f in files if f != "js/audio-files.js" or True))
    import hashlib
    h = hashlib.sha1()
    for f in files[1:]:
        p = ROOT / f
        if p.is_file(): h.update(p.read_bytes())
    ver = h.hexdigest()[:10]
    tpl = (ROOT / "tools/sw.template.js").read_text(encoding="utf-8")
    (ROOT / "sw.js").write_text(tpl.replace("__VERSION__", ver).replace("__FILES__", json.dumps(files, ensure_ascii=False, indent=1)), encoding="utf-8")
    return ver, len(files)

if __name__ == "__main__":
    items = json.loads((ROOT / "assets/art_list.json").read_text(encoding="utf-8"))
    ids = ["hero"] + [i["id"] for i in items]
    before = after = 0; rows = []
    for sid in ids:
        is_bg = sid.startswith("bg_")
        out, note = process_pano(sid) if sid.startswith("pano_") else process_bg(sid) if is_bg else process_sprite(sid)
        src = RAW / f"{sid}.png"
        b = src.stat().st_size if src.exists() else 0
        if out:
            a = out.stat().st_size; before += b; after += a
            with Image.open(out) as im: rows.append(f"{sid:12s} {b/1024:8.0f} KB → {a/1024:6.1f} KB  {im.size[0]}x{im.size[1]} {note}")
        else: rows.append(f"{sid:12s} 缺圖 {note}")
    anims = build_anims(); icons(); ver, n = write_sw()
    print("連續動作圖：", anims or "無")
    print("\n".join(rows))
    print(f"總計 {before/1048576:.1f} MB → {after/1048576:.2f} MB（{after/max(before,1)*100:.1f}%）；sw 版本 {ver}，快取 {n} 個檔案")
