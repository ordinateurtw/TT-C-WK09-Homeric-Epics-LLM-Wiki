"""Verify the static WK10 deck against local Markdown and approved RAW-001."""
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import hashlib
import re

ROOT = Path(__file__).resolve().parent.parent
ENTRY = ROOT / 'docs/index.html'
VOID = {'meta', 'link', 'br', 'hr', 'img', 'input', 'source', 'area', 'base',
        'col', 'embed', 'param', 'track', 'wbr'}
SOURCE = re.compile(r'RAW-001 BOOK (I|II|III|IV|V) <q lang="en">([^<]+)</q>')


class DeckParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack = []
        self.ids = set()
        self.slides = []
        self.claims = set()
        self.urls = []
        self.references = []
        self.declared = False

    def handle_decl(self, decl):
        self.declared = decl.lower() == 'doctype html'

    def handle_starttag(self, tag, pairs):
        attrs = dict(pairs)
        assert len(attrs) == len(pairs), (tag, 'duplicate attribute')
        if 'id' in attrs:
            assert attrs['id'] not in self.ids
            self.ids.add(attrs['id'])
        if 'aria-labelledby' in attrs:
            self.references += attrs['aria-labelledby'].split()
        if attrs.get('class', '').split()[:1] == ['slide']:
            assert tag == 'section'
            self.slides.append(attrs['id'])
        if 'data-claim' in attrs:
            assert attrs['data-claim'] not in self.claims
            self.claims.add(attrs['data-claim'])
        for key in ['href', 'src']:
            if key in attrs:
                self.urls.append((tag, attrs[key]))
        if tag not in VOID:
            self.stack.append(tag)

    def handle_endtag(self, tag):
        assert self.stack.pop() == tag, tag


html = ENTRY.read_text()
page = DeckParser()
page.feed(html)
page.close()
assert page.declared and not page.stack
assert page.slides == [f'slide-{i}' for i in range(1, 11)]
assert set(page.references) <= page.ids
for tag, value in page.urls:
    parsed = urlsplit(value)
    if parsed.scheme:
        assert tag == 'a' and value == 'https://github.com/ordinateurtw/TT-C-WK09-Homeric-Epics-LLM-Wiki'
    elif parsed.path:
        assert not parsed.path.startswith('/')
        assert (ENTRY.parent / unquote(parsed.path)).is_file(), value
    elif parsed.fragment:
        assert parsed.fragment in page.ids, value

rtm = (ROOT / 'tests/wk10-traceability.md').read_text()
rows = re.findall(r'^\| SLIDE-\d\d \| (\S+) \|', rtm, re.M)
assert len(rows) == len(set(rows)) == 44
assert page.claims == {r for r in rows if re.fullmatch(r'\d\d\.\d\d', r)}
assert len(page.claims) == 37
assert html.count('class="sources"') == 10
assert html.count('class="exercise"') == 3

raw = (ROOT / 'raw/iliad-butler.txt').read_bytes()
expected = {
    'iliad-butler.txt': 'fc21e00ad915b70868be3bcb5643f2d69f144307b0a92a08b4da212fcdf0b056',
    'odyssey-butler.txt': 'aada118f45f5bf070ea7f6f1dc2cf8dab4ef369ef2ef5cb5aa646098be9f7d11',
}
for name, digest in expected.items():
    assert hashlib.sha256((ROOT / 'raw' / name).read_bytes()).hexdigest() == digest
approved = raw.split(b'\nBOOK VI\n', 1)[0].decode('ascii')
books = {m[1]: ' '.join(m[2].split()) for m in re.finditer(
    r'^BOOK ([IV]+)\n(.*?)(?=^BOOK |\Z)', approved, re.M | re.S)}
def unescape(text):
    from html import unescape as decode
    return decode(text)

citations = SOURCE.findall(html)
assert citations and len(citations) == html.count('<q lang="en">')
for book, snippet in citations:
    assert unescape(snippet) in books[book], (book, snippet)
for match in re.finditer(r'<a href="(\.\./wiki/[^"]+\.md)">[^<]+</a> · RAW-001 BOOK ([IV]+) <q lang="en">([^<]+)</q>', html):
    target, book, snippet = match.groups()
    note = (ENTRY.parent / unquote(target)).read_text()
    evidence = note.split('### BOOK ')[0] if book == 'I' else note.split(
        f'### BOOK {book} · ', 1)[1].split('\n### BOOK ', 1)[0]
    assert f'- `{unescape(snippet)}`' in evidence
assert len(list(re.finditer(r'\.md">[^<]+</a> · RAW-001 BOOK [IV]+ <q', html))) == len(citations)
assert not re.search(r'Eurybates|Telea|Zelea|him ing bustling|the the anger|RAW-002|Odyssey|奧德賽|BOOK (?:VI|VII|VIII|IX|X)[IVX]*\b', html, re.I)
assert not re.search(r'github_pat_|-----BEGIN [A-Z ]*PRIVATE KEY-----|\bgh[pousr]_[A-Za-z0-9]{20,}|sk-(?:proj-)?[A-Za-z0-9_-]{20,}|/Users/|<iframe\b', html, re.I)
for filename in ('slides.css', 'slides.js'):
    assert not re.search(r'@import|\bfetch\s*\(|XMLHttpRequest|src=["\']https?://',
                         (ENTRY.parent / 'assets' / filename).read_text())
css = (ENTRY.parent / 'assets/slides.css').read_text()
assert 'aspect-ratio: 16 / 9' in css and '@media print' in css and '@media (max-width:' in css

notes = {p.stem: p.read_text() for folder in ('characters', 'events', 'locations', 'organizations')
         for p in (ROOT / 'wiki' / folder).glob('*.md')}
links = lambda text: re.findall(r'\[\[([^\]]+)\]\]', text)
assert len(notes) == 92
assert sum(len(links(note)) for note in notes.values()) == 594
assert sum(len(re.findall(r'^- `[^`]+`$', note, re.M)) for note in notes.values()) == 371
assert Counter(links((ROOT / 'wiki/index.md').read_text())) == Counter(notes.keys())
center = '潘達羅斯射傷墨涅拉俄斯'
for name in ('墨涅拉俄斯', '雅典娜', '誓約破裂後兩軍交鋒', '馬卡翁治療墨涅拉俄斯'):
    assert name in links(notes[center]) and center in links(notes[name])
assert html.count('<line ') == 4 and html.count('<circle ') == 5
ignore = (ROOT / '.gitignore').read_text().splitlines()
for required in ('/wiki/**/TEST-*.md', '/raw/iliad-butler.txt', '/raw/odyssey-butler.txt',
                 '/.obsidian/workspace*.json', '/.obsidian/community-plugins.json',
                 '/.obsidian/plugins/', '*.bak', '*.zip', '.env', '.git-credentials', '*.pem'):
    assert required in ignore
print(f'PASS: 10 slides, {len(page.claims)} content items, {len(rows)} RTM rows, '
      f'{len(citations)} chapter anchors, 5 graph nodes, 4 edges, local targets and raw hashes')
