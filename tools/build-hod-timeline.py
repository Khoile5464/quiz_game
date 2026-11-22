"""Sinh js/hod/timeline-data.js từ data/hod102/timeline-spec.json.
Ảnh: tra tên bài Wikipedia (REST summary) lấy ảnh thu nhỏ + trang nguồn; bản ghi không có ảnh vẫn giữ (hiện khung chữ).
Chạy lại khi sửa spec:  python tools/build-hod-timeline.py   (cần mạng). Kết quả tra cứu được cache ở data/hod102/wiki-cache.json."""
import json, os, re, sys, urllib.request, urllib.parse, concurrent.futures
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
spec = json.load(open(os.path.join(root, "data/hod102/timeline-spec.json"), encoding="utf8"))
cpath = os.path.join(root, "data/hod102/wiki-cache.json")
cache = json.load(open(cpath, encoding="utf8")) if os.path.exists(cpath) else {}
import time
def look(title, tries=5):
    if title in cache and not cache[title].get("err"): return cache[title]
    url = "https://en.wikipedia.org/api/rest_v1/page/summary/" + urllib.parse.quote(title.replace(" ", "_"), safe="(),'")
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "quiz-study-timeline/1.0"})
        d = json.load(urllib.request.urlopen(req, timeout=20))
        th = (d.get("thumbnail") or {}).get("source")
        r = {"img": th, "page": (d.get("content_urls") or {}).get("desktop", {}).get("page"), "name": d.get("title")}
    except Exception as e:
        if "429" in str(e) and tries > 1:
            time.sleep(6); return look(title, tries - 1)
        r = {"img": None, "page": None, "err": str(e)[:60]}
    time.sleep(0.6)
    return r
titles = sorted({w[0] for e in spec for p in e["people"] for w in p["w"]})
with concurrent.futures.ThreadPoolExecutor(1) as ex:
    for t, r in zip(titles, ex.map(look, titles)): cache[t] = r
json.dump(cache, open(cpath, "w", encoding="utf8"), ensure_ascii=False, indent=0)
miss = [t for t in titles if not cache[t].get("img")]
print(len(titles), "bài;", len(titles) - len(miss), "có ảnh; thiếu:", miss)
def fix(u):  # bậc kích thước hợp lệ của Wikimedia: 500px; bỏ tham số utm
    if not u: return u
    u = u.split("?")[0]
    return re.sub(r"/\d+px-", "/500px-", u) if "/thumb/" in u else u
out = []
for e in spec:
    out.append({"id": e["id"], "ch": e["ch"], "years": e["years"], "title": e["title"], "tag": e["tag"], "facts": e["facts"], "styles": e["styles"], "cards": e["cards"],
        "people": [{"n": p["n"], "r": p["r"], "note": p["note"], "w": [{"cap": w[1], "img": fix(cache[w[0]].get("img")), "page": cache[w[0]].get("page")} for w in p["w"]]} for p in e["people"]]})
os.makedirs(os.path.join(root, "js/hod"), exist_ok=True)
open(os.path.join(root, "js/hod/timeline-data.js"), "w", encoding="utf8", newline="\n").write("/* SINH TỰ ĐỘNG bởi tools/build-hod-timeline.py từ data/hod102/timeline-spec.json. Ảnh: Wikipedia/Wikimedia Commons (bấm ảnh để xem nguồn và giấy phép). */\nwindow.HOD_TIMELINE = " + json.dumps(out, ensure_ascii=False) + ";\n")
bad = re.findall(r"[—–]", json.dumps(spec, ensure_ascii=False)); print("em/en dash trong spec:", len(bad))
