"""音樂轉檔：把 audio_src/<名稱>.(ogg|mp3|wav|flac) 轉成遊戲用的最小格式。
- assets/audio/<名稱>.webm：Opus 48 kbps 立體聲（Chrome/Android/新版 Safari）
- assets/audio/<名稱>.m4a ：AAC 64 kbps（舊版 iOS 備援）
- 響度統一到 -18 LUFS（手機遊戲建議值）、裁到最長 150 秒並淡出，方便循環
檔名須是 BGM 用途：title、town、explore、battle、boss、victory。執行後自動改寫 js/audio-files.js。
用法: python tools/build_audio.py <來源資料夾>"""
import json, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets/audio"; OUT.mkdir(parents=True, exist_ok=True)
NAMES = {"title", "town", "explore", "battle", "boss", "victory"}

def conv(src: Path, name: str):
    flt = "loudnorm=I=-18:TP=-1.5:LRA=11,atrim=0:150,afade=t=out:st=146:d=4"
    for ext, args in (("webm", ["-c:a", "libopus", "-b:a", "48k"]), ("m4a", ["-c:a", "aac", "-b:a", "64k"])):
        out = OUT / f"{name}.{ext}"
        subprocess.run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-i", str(src), "-vn", "-ac", "2", "-ar", "48000", "-af", flt, *args, str(out)], check=True)
    return (OUT / f"{name}.webm").stat().st_size, (OUT / f"{name}.m4a").stat().st_size

if __name__ == "__main__":
    src_dir = Path(sys.argv[1]); mapping = {}; total_in = total_out = 0
    for f in sorted(src_dir.iterdir()):
        if f.stem in NAMES and f.suffix.lower() in (".ogg", ".mp3", ".wav", ".flac"):
            w, m = conv(f, f.stem); mapping[f.stem] = f.stem
            total_in += f.stat().st_size; total_out += w
            print(f"{f.name:28s} {f.stat().st_size/1048576:6.2f} MB → webm {w/1024:6.0f} KB / m4a {m/1024:6.0f} KB")
    # town 沒有獨立曲目就沿用 title
    if "title" in mapping and "town" not in mapping: mapping["town"] = "title"
    (ROOT / "js/audio-files.js").write_text("// 由 tools/build_audio.py 自動產生\nwindow.BGM_FILES = " + json.dumps(mapping) + ";\n", encoding="utf-8")
    print(f"來源 {total_in/1048576:.1f} MB → Opus {total_out/1048576:.2f} MB；BGM 對應 {mapping}")
