"""Offline checks for the static portfolio. Run with python3 scripts/check_seo.py."""
import json
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit

ROOT = Path(__file__).resolve().parent.parent / "docs"
BASE = "https://masoudazam.github.io/masoudazam/"


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.path = path
        self.url = urljoin(BASE, path.parent.relative_to(ROOT).as_posix() + "/")
        self.tags, self.ids, self.links = {}, set(), []
        self.capture = None
        self.h1 = 0
        self.feed(path.read_text(encoding="utf-8"))
        self.close()

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if "id" in a:
            self.ids.add(a["id"])
        if tag == "img":
            assert "alt" in a, self.path
        if tag == "h1":
            self.h1 += 1
        for key in ("href", "src"):
            if key in a:
                self.links.append(a[key])
        for key in ("srcset", "imagesrcset"):
            if key in a:
                self.links.extend(item.split()[0] for item in a[key].split(","))
        if tag == "meta":
            key = a.get("name") or a.get("property")
            if key:
                self.tags[key] = a.get("content", "")
        if tag == "link" and a.get("rel") == "canonical":
            assert "canonical" not in self.tags, self.path
            self.tags["canonical"] = a["href"]
        if tag == "title" or (tag == "script" and a.get("type") == "application/ld+json"):
            self.capture = tag
            self.tags[tag] = ""

    def handle_data(self, data):
        if self.capture:
            self.tags[self.capture] += data

    def handle_endtag(self, tag):
        if tag == self.capture:
            self.capture = None

    def verify(self):
        t = self.tags
        assert self.h1 == 1 and t.get("title", "").strip(), self.path
        if self.url == BASE + "analytics/":
            assert "noindex" in t["robots"]
            return
        assert "noindex" not in t.get("robots", ""), self.path
        assert t["canonical"] == self.url == t["og:url"], self.path
        for key in ("description", "og:title", "og:description", "twitter:card"):
            assert t[key].strip(), (self.path, key)
        for key in ("og:image", "twitter:image"):
            assert t[key].startswith(BASE), self.path
            self.links.append(t[key])
        data = json.loads(t["script"])
        assert data["@context"] == "https://schema.org"
        graph = data["@graph"]
        ids = {node["@id"] for node in graph}
        assert len(ids) == len(graph) and all(node["@type"] for node in graph)
        page = next(node for node in graph if node["@id"] == self.url + "#page")
        assert page["mainEntity"]["@id"] in ids and page["author"]["@id"] in ids


def main():
    pages = {p: Page(p) for p in ROOT.rglob("index.html")}
    urls = set()
    checked = 0
    for path, page in pages.items():
        page.verify()
        if "noindex" not in page.tags.get("robots", ""):
            urls.add(page.url)
        for link in page.links:
            url = urljoin(page.url, link)
            if not url.startswith(BASE):
                assert urlsplit(link).scheme in ("mailto", "https", "data"), link
                continue
            parsed = urlsplit(url)
            target = ROOT / parsed.path.removeprefix(urlsplit(BASE).path)
            if target.is_dir():
                target /= "index.html"
            assert target.is_file(), (path, link)
            if parsed.fragment:
                assert parsed.fragment in pages[target].ids, (path, link)
            checked += 1
    sitemap = ET.parse(ROOT / "sitemap.xml")
    ns = "{http://www.sitemaps.org/schemas/sitemap/0.9}"
    assert sitemap.getroot().tag == ns + "urlset"
    entries = [loc.text for loc in sitemap.findall(f"{ns}url/{ns}loc")]
    assert len(entries) == len(urls) and set(entries) == urls
    print(f"{len(pages)} pages, {checked} local references, {len(urls)} sitemap URLs OK")


if __name__ == "__main__":
    main()
