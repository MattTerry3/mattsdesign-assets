"""Full copy of mattsdesign.com (pages + every Framer file) for a plain GitHub Pages address such as
mattterry3.github.io, so the site works on networks that block mattsdesign.com and framerusercontent.com.
Based on mirror.py.

Text files (scripts, styles, JSON) get framerusercontent.com rewritten to the mirror's
address, so everything they load next also comes from the mirror."""
import os, re, sys, urllib.request, urllib.parse, xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor

SITE = os.environ.get("SITE", "https://mattsdesign.com")
MIRROR = os.environ.get("BASE", "https://mattterry3.github.io").rstrip("/")
SRC = "https://framerusercontent.com"
OUT = os.environ.get("OUT", "site")
UA = {"User-Agent": "Mozilla/5.0 (mattsdesign mirror)"}
URL_RE = re.compile(r"https://framerusercontent\.com/[^\s\"'`()<>\\,]+")
REL_RE = re.compile(r"[\"'`](\.{1,2}/[^\"'`\s]+?\.(?:mjs|js|css|json|wasm))[\"'`]")
# new URL(`./file`, `https://framerusercontent.com/.../x.js`) (optionally .href.replace(`/modules/`,`/cms/`)),
# which is how Framer points at its CMS data (.framercms) and other side files
NEWURL_RE = re.compile(r"new URL\(\s*[`\"'](\.{1,2}/[^`\"']+)[`\"']\s*,\s*[`\"'](https://framerusercontent\.com/[^`\"']+)[`\"']\s*\)(\.href\.replace\(\s*[`\"']/modules/[`\"']\s*,\s*[`\"']/cms/[`\"']\s*\))?")
TEXT_EXT = (".mjs", ".js", ".css", ".json", ".svg", ".txt", ".map")

def get(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()

def pages():
    urls = {SITE + "/"}
    try:
        root = ET.fromstring(get(SITE + "/sitemap.xml"))
        for loc in root.iter():
            if loc.tag.endswith("loc") and loc.text:
                urls.add(loc.text.strip())
    except Exception as e:
        print("no sitemap:", e)
    return sorted(urls)

def clean(u):
    u = u.rstrip(".;:")
    p = urllib.parse.urlsplit(u)
    return urllib.parse.urlunsplit((p.scheme, p.netloc, p.path, "", ""))

seen, queue = set(), []

def add(u):
    u = clean(u)
    if u.startswith(SRC + "/") and u not in seen:
        seen.add(u)
        queue.append(u)

saved_pages = {}

def page_file(url):
    path = urllib.parse.urlsplit(url).path.strip("/")
    return "index.html" if not path else path + ".html"  # GitHub Pages serves /about from about.html

def fix_html(html):
    return html.replace(SRC, MIRROR)

for page in pages():
    try:
        html = get(page).decode("utf-8", "replace")
    except Exception as e:
        print("page failed", page, e)
        continue
    saved_pages[page_file(page)] = fix_html(html)
    for m in URL_RE.findall(html.replace("&amp;", "&")):
        add(m)
try:
    urllib.request.urlopen(urllib.request.Request(SITE + "/this-page-does-not-exist-404", headers=UA), timeout=60)
except urllib.error.HTTPError as e:
    if e.code == 404:
        h = e.read().decode("utf-8", "replace")
        saved_pages["404.html"] = fix_html(h)
        for m in URL_RE.findall(h.replace("&amp;", "&")):
            add(m)

failed = []

def fetch(u):
    try:
        return _fetch(u)
    except Exception as e:  # one bad file must never stop the whole mirror
        failed.append((u, repr(e)))
        return []

PREFIX = urllib.parse.urlsplit(MIRROR).path.strip("/")  # e.g. "v2": a fresh folder dodges stale 404s cached by company proxies

# Framer asks its file host for byte ranges of CMS data with ?range=a-b,c-d and expects only those
# bytes back. GitHub Pages ignores the query and sends the whole file, so cut the ranges out in the
# browser instead when the whole file comes back.
RANGE_RE = re.compile(r"for\(let (\w+) of (\w+)\)\w+\.push\(`\$\{\1\.from\}-\$\{\1\.to-1\}`\)(?:(?!for\(let).){0,400}?let (\w+)=await \w+\.arrayBuffer\(\),(\w+)=new Uint8Array\(\3\);if\(\4\.length!==(\w+)\)(throw Error\(`Request failed: Unexpected response length`\))", re.S)

def patch_ranges(text):
    def fix(m):
        _, ranges, _, arr, total, throw = m.groups()
        repl = ("if(%s.length!==%s){if(%s.length<%s)%s;{let o_=new Uint8Array(%s),d_=0;for(let r_ of %s){o_.set(%s.subarray(r_.from,r_.to),d_);d_+=r_.to-r_.from}%s=o_}}"
                % (arr, total, arr, total, throw, total, ranges, arr, arr))
        return m.group(0)[: m.start(4 + 2) - m.start(0) - len("if(" + arr + ".length!==" + total + ")")] + repl
    return RANGE_RE.sub(fix, text)

def _fetch(u):
    path = urllib.parse.urlsplit(u).path
    if path.endswith("/") or path.count("/") < 2:
        return []
    dest = os.path.join(OUT, PREFIX, path.lstrip("/"))
    try:
        data = get(u)
    except Exception as e:
        failed.append((u, str(e)))
        return []
    found = []
    if path.endswith(TEXT_EXT):
        text = data.decode("utf-8", "replace")
        found += URL_RE.findall(text)
        base = u.rsplit("/", 1)[0] + "/"
        found += [urllib.parse.urljoin(base, r) for r in REL_RE.findall(text)]
        for rel, b, cms in NEWURL_RE.findall(text):
            j = urllib.parse.urljoin(b, rel)
            found.append(j.replace("/modules/", "/cms/") if cms else j)
        data = patch_ranges(text.replace(SRC, MIRROR)).encode("utf-8")
    if os.path.isdir(dest):
        return found
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    with open(dest, "wb") as f:
        f.write(data)
    return found

with ThreadPoolExecutor(16) as pool:
    while queue:
        batch, queue[:] = list(queue), []
        for found in pool.map(fetch, batch):
            for u in found:
                add(u)

os.makedirs(OUT, exist_ok=True)
open(os.path.join(OUT, ".nojekyll"), "w").close()
for name, html in saved_pages.items():
    dest = os.path.join(OUT, name)
    os.makedirs(os.path.dirname(dest) or OUT, exist_ok=True)
    with open(dest, "w", encoding="utf-8") as f:
        f.write(html)
print(f"saved {len(saved_pages)} pages")
print(f"mirrored {len(seen) - len(failed)} files, {len(failed)} failed")
for u, e in failed[:30]:
    print("  failed:", u, e)
