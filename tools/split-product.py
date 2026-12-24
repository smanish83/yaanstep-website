#!/usr/bin/env python3
"""Builds a stand-alone copy of one product (for its own subdomain) from this repo.
Usage: python3 tools/split-product.py sprouts OUT_DIR [--host sprouts.yaanstep.com]
Pages of the product are copied as they are. Links to company pages (home, team, privacy, terms, accessibility,
parents, what's new) and to other products become absolute links to https://yaanstep.com/ . Files under assets/ that the
pages or scripts mention are copied. Nothing in the source repo is changed, so the main site stays the one source."""
import re, os, sys, shutil, json
SRC = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
MAIN = 'https://yaanstep.com/'
PRODUCTS = {
  'sprouts': {'seed': ['sprouts.html', 'sprouts-classic.html', 'sprouts-preview.html', 'maths-draft.html', 'reading-draft.html', 'number-bonds-preview.html', 'watch-preview.html'],
              'index': 'sprouts.html',
              # folders that scripts build paths into at run time, so a scan of the page text cannot find them
              'dirs': ['assets/sprouts-photos', 'assets/grammar', 'assets/topic-photos', 'stories', 'coloring', 'assets/brand']},
}
SHARED = {'index.html','team.html','privacy.html','terms.html','accessibility.html','parents.html','whats-new.html','whats-new-previews.html','products.html','analytics.html','learning.html'}
OTHER = {'diya.html','diya-draft.html','akshar.html','akshar-draft.html','akshar-preview.html','dhyan-preview.html','stories.html'}
ATTR = re.compile(r'''((?:href|src|action)=["'])([^"'#?]*)([^"']*)(["'])''')
STR = re.compile(r'''(["'])((?:assets|stories|coloring)/[^"'\s?#)]+)''')

def main():
    prod, out = sys.argv[1], os.path.abspath(sys.argv[2])
    cfg = PRODUCTS[prod]
    pages, queue, assets, outside = set(), [p for p in cfg['seed'] if os.path.exists(os.path.join(SRC, p))], set(), {}
    while queue:
        f = queue.pop()
        if f in pages: continue
        pages.add(f)
        t = open(os.path.join(SRC, f), encoding='utf8').read()
        for m in ATTR.finditer(t):
            v = m.group(2)
            if not v or v.startswith(('http', 'mailto:', 'data:', '//', 'tel:', 'javascript:')): continue
            if v.endswith('.html'):
                if v in SHARED or v in OTHER: outside.setdefault(v, set()).add(f)
                elif os.path.exists(os.path.join(SRC, v)): queue.append(v)
            elif os.path.isfile(os.path.join(SRC, v)): assets.add(v)
    # follow assets that scripts and styles mention
    todo = list(assets)
    while todo:
        a = todo.pop()
        if not a.endswith(('.js', '.css', '.json', '.html', '.webmanifest')): continue
        t = open(os.path.join(SRC, a), encoding='utf8', errors='ignore').read()
        for m in STR.finditer(t):
            p = m.group(2)
            if os.path.isfile(os.path.join(SRC, p)) and p not in assets: assets.add(p); todo.append(p)
        for m in re.finditer(r'''url\(["']?([^"')]+)''', t):
            p = os.path.normpath(os.path.join(os.path.dirname(a), m.group(1)))
            if os.path.isfile(os.path.join(SRC, p)) and p not in assets: assets.add(p); todo.append(p)
    for d in cfg.get('dirs', []):
        for dp, _, fs in os.walk(os.path.join(SRC, d)):
            for f in fs: assets.add(os.path.relpath(os.path.join(dp, f), SRC))
    if os.path.exists(out): shutil.rmtree(out)
    os.makedirs(out)
    def fix(m):
        v = m.group(2)
        if v in SHARED or v in OTHER: return m.group(1) + MAIN + v + m.group(3) + m.group(4)
        return m.group(0)
    for f in sorted(pages):
        t = open(os.path.join(SRC, f), encoding='utf8').read()
        t = ATTR.sub(fix, t)
        # the site root of this product is its home page
        open(os.path.join(out, f), 'w', encoding='utf8').write(t)
    for a in sorted(assets):
        d = os.path.join(out, a); os.makedirs(os.path.dirname(d), exist_ok=True); shutil.copy2(os.path.join(SRC, a), d)
    idx = cfg['index']
    shutil.copy2(os.path.join(out, idx), os.path.join(out, 'index.html'))
    # report
    size = sum(os.path.getsize(os.path.join(dp, f)) for dp, _, fs in os.walk(out) for f in fs)
    print(json.dumps({'pages': len(pages), 'assets': len(assets), 'bytes': size, 'outsideLinks': {k: len(v) for k, v in outside.items()}}, indent=1))

main()
