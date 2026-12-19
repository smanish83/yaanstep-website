# Fetch public-domain / CC0 candidate photos for Yaanstep Akshar words from
# The Met, Cleveland Museum of Art and NASA. Polite: one request at a time, pauses.
import json, sys, time, urllib.parse, urllib.request, io, os
from PIL import Image

UA = "YaanstepAksharBot/0.1 (https://yaanstep.com; sandbhor.manish@gmail.com)"
OUT = "img2"
os.makedirs(OUT, exist_ok=True)

def get(url, raw=False):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=40) as r:
        data = r.read()
    time.sleep(1.5)
    return data if raw else json.loads(data)

def save(word, src, n, img_url, meta, found):
    try:
        b = get(img_url, raw=True)
        im = Image.open(io.BytesIO(b)).convert("RGB")
        im.thumbnail((960, 960))
        fn = f"{OUT}/{word}_{src}{n}_{abs(hash(img_url))%10000}.jpg"
        im.save(fn, quality=85)
        meta["file"] = fn
        found.append(meta)
        print("got", fn, "|", meta["title"][:70])
    except Exception as e:
        print("fail", word, src, n, e)

def met(word, q, found, want=3):
    s = get("https://collectionapi.metmuseum.org/public/collection/v1.1/search?" +
            urllib.parse.urlencode({"hasImages": "true", "q": q, "limit": 25}))
    n = 0
    for oid in (s.get("objectIDs") or [])[:25]:
        o = get(f"https://collectionapi.metmuseum.org/public/collection/v1/objects/{oid}")
        if not o.get("isPublicDomain") or not o.get("primaryImageSmall"):
            continue
        meta = {"src": "The Met (Open Access)", "lic": "CC0", "title": o.get("title", ""),
                "artist": o.get("artistDisplayName", ""), "date": o.get("objectDate", ""),
                "medium": o.get("medium", ""), "page": o.get("objectURL", "")}
        save(word, "met", n, o["primaryImageSmall"], meta, found)
        n += 1
        if n >= want:
            break

def cleveland(word, q, found, want=3):
    if q.startswith("ids:"):
        s = {"data": [get("https://openaccess-api.clevelandart.org/api/artworks/" + i)["data"] for i in q[4:].split(",")]}
    else:
        s = get("https://openaccess-api.clevelandart.org/api/artworks/?" +
            urllib.parse.urlencode({"q": q, "has_image": 1, "cc0": 1, "limit": 15}))
    n = 0
    for a in s.get("data", []):
        img = ((a.get("images") or {}).get("web") or {}).get("url")
        if not img or a.get("share_license_status") != "CC0":
            continue
        creators = ", ".join(c.get("description", "") for c in (a.get("creators") or []))
        meta = {"src": "Cleveland Museum of Art (Open Access)", "lic": "CC0", "title": a.get("title", ""),
                "artist": creators, "date": a.get("creation_date", ""),
                "medium": a.get("technique", "") or a.get("type", ""), "page": a.get("url", "")}
        save(word, "cma", n, img, meta, found)
        n += 1
        if n >= want:
            break

def nasa(word, q, found, want=3):
    s = get("https://images-api.nasa.gov/search?" + urllib.parse.urlencode({"q": q, "media_type": "image"}))
    n = 0
    for it in s.get("collection", {}).get("items", [])[:20]:
        d = (it.get("data") or [{}])[0]
        links = it.get("links") or []
        if not links:
            continue
        nid = d.get("nasa_id", "")
        img = links[0]["href"]
        try:
            man = get(it["href"])
            med = [u for u in man if u.endswith("~medium.jpg")]
            if med:
                img = med[0]
        except Exception:
            pass
        meta = {"src": "NASA Image and Video Library", "lic": "NASA media, generally not copyrighted",
                "title": d.get("title", ""), "artist": d.get("photographer", "") or d.get("center", "NASA"),
                "date": d.get("date_created", "")[:10], "medium": "photograph",
                "page": "https://images.nasa.gov/details/" + urllib.parse.quote(nid)}
        save(word, "nasa", n, img.replace("http://", "https://"), meta, found)
        n += 1
        if n >= want:
            break

PLAN = {
    "cow":   [("met", "cow photograph"), ("cleveland", "ids:133151,132150,109582")],
    "hand":  [("met", "hand photograph"), ("cleveland", "ids:163450,162888")],
    "chair": [("met", "chair")],
    "star":  [("nasa", "night sky stars")],
}
FN = {"met": met, "cleveland": cleveland, "nasa": nasa}

words = sys.argv[1:] or list(PLAN)
allmeta = json.load(open("cands2.json")) if os.path.exists("cands2.json") else {}
for w in words:
    found = []
    for src, q in PLAN[w]:
        try:
            FN[src](w, q, found)
        except Exception as e:
            print("error", w, src, q, e)
    allmeta[w] = allmeta.get(w, []) + found
    json.dump(allmeta, open("cands2.json", "w"), ensure_ascii=False, indent=1)
print({k: len(v) for k, v in allmeta.items()})
