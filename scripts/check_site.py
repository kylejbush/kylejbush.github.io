from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlparse, unquote
import sys, re
root = Path('_site')
fixture = '--fixture' in sys.argv
sources = sorted(Path('_projects').glob('*.md'), key=lambda p: int(re.search(r'^order: ([0-9]+)', p.read_text(), re.M).group(1)))
slugs = [p.stem for p in sources]
orders=[int(re.search(r'^order: ([0-9]+)', p.read_text(), re.M).group(1)) for p in sources]
assert len(set(orders))==len(orders), 'Duplicate project order'
class Page(HTMLParser):
    def __init__(self):
        super().__init__(); self.links=[]; self.h1=0; self.images=[]
    def handle_starttag(self, tag, attrs):
        a=dict(attrs)
        if tag=='h1': self.h1+=1
        if tag=='img':
            assert 'alt' in a, 'Image without alt'
            self.images.append(a)
        for key in ('href','src'):
            if key in a: self.links.append(a[key])
for slug in slugs:
    assert (root/'projects'/slug/'index.html').exists(), slug
for file in root.rglob('*.html'):
    html=file.read_text()
    page=Page(); page.feed(html)
    assert page.h1==1, (str(file), 'expected one h1', page.h1)
    assert '{{' not in html and '{%' not in html, str(file)
    for link in page.links:
        url=urlparse(link)
        if url.scheme or url.netloc or not url.path: continue
        target=root/unquote(url.path).lstrip('/') if url.path.startswith('/') else file.parent/unquote(url.path)
        if target.is_dir(): target=target/'index.html'
        assert target.exists(), (str(file), link)
listing=(root/'portfolio/index.html').read_text()
positions=[listing.index('/projects/'+s+'/') for s in slugs]
assert positions==sorted(positions)
home=(root/'index.html').read_text()
assert 'mailto:KyleJBush@outlook.com' in home
assert 'https://kylejbush.github.io/' in home
assert not (root/'templates').exists()
assert not (root/'docs').exists()
assert not (root/'feed.xml').exists()
if fixture:
    project=(root/'projects/zz-maintenance-check/index.html').read_text()
    assert '/projects/zz-maintenance-check/' in listing
    assert 'Test caption' in project and 'Test PDF' in project
    assert 'missing.png' not in project and 'missing.pdf' not in project
    assert ' download' in project
    assert '/assets/documents/resume.pdf' in home
    assert 'class="portrait"' in home
else:
    assert 'zz-maintenance-check' not in listing
    assert not (root/'projects/zz-maintenance-check').exists()
    # Optional links depend on actual user uploads, not metadata alone.
    for slug in slugs:
        project=(root/'projects'/slug/'index.html').read_text()
        assert 'missing.png' not in project and 'missing.pdf' not in project
print('PASS: routes, internal assets, ordering, semantic structure and optional-content checks')

uz = root/'projects/2003-uz413/index.html'
if uz.exists(): assert '<table>' in uz.read_text(), 'Mission parameters must render as an HTML table'
