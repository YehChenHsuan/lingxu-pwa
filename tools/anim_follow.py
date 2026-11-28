"""跟著靜態圖產出進度做連續動作圖：哪隻妖靈的立繪（assets/raw/<id>.png）一出來，就接著做 walk／hop。
對象：data/campaign.js 裡非首領的妖靈。同時 2 張。全部完成或等待超過 90 分鐘就結束。
用法: python tools/anim_follow.py"""
import json, re, sys, time
from concurrent.futures import ThreadPoolExecutor, wait, FIRST_COMPLETED
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from anim_batch import gen, ROOT

src = (ROOT / "data/campaign.js").read_text(encoding="utf-8")
camp = json.loads(src[src.index("{"): src.rindex("}") + 1])
species = [m["id"] for m in camp["MONSTERS"].values() if not m.get("boss")]
def ready(sp): return (ROOT / f"assets/raw/{sp}.png").exists()
def done(sp, act): return all((ROOT / f"assets/anim/{sp}/{act}_{i}.png").exists() for i in range(4 if act == "walk" else 2))
queued, t0 = set(), time.time()
with ThreadPoolExecutor(max_workers=2) as ex:
    running = set()
    while time.time() - t0 < 5400:
        for sp in species:
            for act in ("walk", "hop"):
                if (sp, act) not in queued and ready(sp) and not done(sp, act) and len(running) < 2:
                    queued.add((sp, act)); running.add(ex.submit(gen, sp, act))
        if running:
            fin, _ = wait(running, timeout=20, return_when=FIRST_COMPLETED)
            for f in fin: running.discard(f); print(f.result(), flush=True)
        else:
            if all(done(sp, a) for sp in species for a in ("walk", "hop")): break
            time.sleep(20)
print("anim_follow 結束：", sum(done(sp, a) for sp in species for a in ("walk", "hop")), "/", len(species) * 2, flush=True)
