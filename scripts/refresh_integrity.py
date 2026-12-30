"""Run after editing the site, before copying docs/ to gh-pages."""
import base64
import hashlib
from pathlib import Path
import re

def digest(data):
    return 'sha256-' + base64.b64encode(hashlib.sha256(data).digest()).decode()

root = Path(__file__).resolve().parent.parent / 'docs'
for page in root.rglob('index.html'):
    html = page.read_text(encoding='utf-8')
    def pin(match):
        script = (page.parent / match[2].split('?')[0]).resolve()
        if root not in script.parents:
            raise ValueError('Expected a local script under docs')
        return match[1] + ' integrity="' + digest(script.read_bytes()) + '">'
    html = re.sub(r'(<script[^>]* src="([^"]+)")(?: integrity="[^"]*")?>', pin, html)
    if '<style>' in html and '<script>' in html:
        for tag in ('style', 'script'):
            data = html.split('<'+tag+'>')[1].split('</'+tag+'>')[0]
            html = re.sub('('+tag+"-src [^;]*?)sha256-[^']+", lambda m: m[1]+digest(data.encode()), html)
    page.write_text(html, encoding='utf-8', newline='\n')
