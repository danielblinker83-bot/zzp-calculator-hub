"""Voer na next build uit met python3 scripts/sitecheck.py. Geen netwerkverzoeken."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit, unquote
from xml.etree import ElementTree
import json

root = Path(".next/server/app")
site = "https://www.berekenzzp.nl"
pages, issues = {}, []
links = 0


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.path = path
        self.tags, self.ids, self.data, self.hrefs = [], [], [], []
        self.canonical, self.description, self.title = [], [], []
        self.kind = None
        self.feed(path.read_text())
        self.close()

    def handle_starttag(self, tag, attrs):
        self.tags.append(tag)
        a = dict(attrs)
        if "id" in a:
            self.ids.append(a["id"])
        if tag == "a":
            self.hrefs.append(a.get("href", ""))
        if tag == "link" and a.get("rel") == "canonical":
            self.canonical.append(a.get("href"))
        if tag == "meta" and a.get("name") == "description":
            self.description.append(a.get("content", ""))
        if tag == "meta" and a.get("name") == "robots" and "noindex" in a.get("content", ""):
            issues.append((str(self.path), "noindex"))
        if tag == "img" and "alt" not in a:
            issues.append((str(self.path), "alt ontbreekt"))
        if tag == "title" or (tag == "script" and a.get("type") == "application/ld+json"):
            self.kind = tag

    def handle_endtag(self, tag):
        if tag == self.kind:
            self.kind = None

    def handle_data(self, data):
        if self.kind == "title":
            self.title.append(data)
        if self.kind == "script":
            self.data.append(json.loads(data))


for path in root.rglob("*.html"):
    slug = path.relative_to(root).with_suffix("").as_posix()
    if not slug.startswith("_"):
        pages["/" if slug == "index" else "/" + slug] = Page(path)

sitemap = [e.text.rstrip("/") for e in ElementTree.parse(root / "sitemap.xml.body").iterfind(".//{*}loc")]
assert pages and len(sitemap) == len(set(sitemap))
if set(sitemap) != {site + p.rstrip("/") for p in pages}:
    issues.append(("sitemap", sorted(set(sitemap) ^ {site + p.rstrip("/") for p in pages})))
if site + "/sitemap.xml" not in (root / "robots.txt.body").read_text():
    issues.append(("robots", "sitemap ontbreekt"))
incoming = set()
for p, page in pages.items():
    if len(page.canonical) != 1 or page.canonical[0].rstrip("/") != (site + p).rstrip("/"):
        issues.append((p, page.canonical))
    if page.tags.count("h1") != 1 or page.tags.count("main") != 1 or not page.data:
        issues.append((p, "h1, main of JSON-LD"))
    if len(set(page.ids)) != len(page.ids):
        issues.append((p, "dubbel id"))
    for name in ["title", "description"]:
        vals = getattr(page, name)
        if len(vals) != 1 or not vals[0].strip() or sum(getattr(v, name) == vals for v in pages.values()) != 1:
            issues.append((p, name, vals))
    for href in page.hrefs:
        addr = urlsplit(urljoin(site + p, href))
        if addr.netloc != "www.berekenzzp.nl":
            continue
        links += 1
        to = addr.path or "/"
        if to != p:
            incoming.add(to)
        if not href or to not in pages or (addr.fragment and unquote(addr.fragment) not in pages[to].ids):
            issues.append((p, href))
for p in pages.keys() - incoming:
    issues.append((p, "geen inkomende link"))
print(f"{len(pages)} pagina’s, {len(sitemap)} sitemap-URL’s, {links} interne links, {sum(len(p.data) for p in pages.values())} JSON-LD-blokken, {len(issues)} fouten")
for error in issues[:20]:
    print(error)
raise SystemExit(bool(issues))
