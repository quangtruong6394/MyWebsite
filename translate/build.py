"""Makes the French (fr/) and Vietnamese (vi/) pages from the English ones.
Run after changing an English page or the wording in words-1.txt / words-2.txt:
    python translate/build.py
Do not edit pages inside fr/ or vi/ by hand: this script overwrites them."""
import re, sys, json, html
from pathlib import Path
sys.stdout.reconfigure(encoding='utf-8')
ROOT = Path(__file__).resolve().parent.parent
LANGS = {'en': ('EN', 'English'), 'fr': ('FR', 'Français'), 'vi': ('VI', 'Tiếng Việt')}
SAME = {'Falcon Technology', 'Falcon Technology Inc.'}
BRAND = ' | Falcon Technology Inc.'

words, errors = {}, []
for name in ('words-1.txt', 'words-2.txt'):
    for n, line in enumerate((ROOT / 'translate' / name).read_text(encoding='utf-8').splitlines(), 1):
        if not line.strip() or line.startswith('#'): continue
        p = [x.strip() for x in line.split('||')]
        if len(p) != 3 or not all(p): errors.append(f'{name}:{n} needs three parts: {line[:60]}'); continue
        p[1] = re.sub(r' ([:;?!»])', '\u00a0\\1', p[1]).replace('« ', '«\u00a0')
        if p[0] in words and words[p[0]] != (p[1], p[2]): errors.append(f'{name}:{n} repeats "{p[0]}" with other wording')
        words[p[0]] = (p[1], p[2])
used = set()

def tr(s, i, where):
    if s in SAME or '@' in s or not re.search('[A-Za-z]', s): return s
    if s.endswith(BRAND): return tr(s[:-len(BRAND)], i, where) + BRAND
    if s not in words: errors.append(f'{where}: no translation for "{s}"'); return s
    used.add(s)
    return words[s][i]

def switcher(page, cur):
    up = '' if cur == 'en' else '../'
    links = ''.join(f'<a href="{up if k == "en" else "" if k == cur else up + k + "/"}{page}" lang="{k}" hreflang="{k}"' + (' aria-current="true"' if k == cur else '') + f'>{n}</a>' for k, (_, n) in LANGS.items())
    label = 'Language: English'
    if cur != 'en': label = words[label][list(LANGS).index(cur) - 1]
    return (f'<!--lang--><div class="sub lang"><button type="button" aria-label="{label}" aria-expanded="false" aria-controls="langs">{LANGS[cur][0]}'
            '<svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2"/></svg></button>'
            f'<div class="drop" id="langs">{links}</div></div><!--/lang-->')
SLOT = re.compile(r'<!--lang-->.*?<!--/lang-->', re.S)

def page_in(src, page, lang):
    i = list(LANGS).index(lang) - 1
    def attrs(tag):
        meta = 'name="description"' in tag
        return re.sub(r'\b(aria-label|placeholder|title|alt' + ('|content' if meta else '') + r')="([^"]*)"',
                      lambda m: f'{m[1]}="{html.escape(tr(html.unescape(m[2]), i, page))}"', tag)
    out, skip = [], False
    for part in re.split(r'(<!--.*?-->|<(?:script|style)\b.*?</(?:script|style)>|<[^>]+>)', SLOT.sub('<!--lang--><!--/lang-->', src), flags=re.S):
        if part.startswith('<!--') or part.startswith(('<script', '<style')): out.append(part)
        elif part.startswith('<'): out.append(attrs(part))
        else:
            core = re.sub(r'\s+', ' ', html.unescape(part)).strip()
            if not core: out.append(part); continue
            a, b = re.match(r'\s*', part)[0], re.search(r'\s*$', part)[0]
            out.append(a + html.escape(tr(core, i, page), quote=False) + b)
    s = ''.join(out).replace('<!--lang--><!--/lang-->', switcher(page, lang))
    s = s.replace('<html lang="en">', f'<html lang="{lang}">', 1)
    s = re.sub(r'(src|href)="([\w-]+\.(?:js|css))"', r'\1="../\2"', s)
    return s.replace('<script src="../site.js">', '<script src="words.js"></script>\n<script src="../site.js">', 1)

pages = sorted(ROOT.glob('*.html'))
result = {}
for p in pages:
    src = p.read_text(encoding='utf-8')
    if not SLOT.search(src): errors.append(f'{p.name}: language menu marker <!--lang--><!--/lang--> is missing'); continue
    src = SLOT.sub(lambda m: switcher(p.name, 'en'), src)
    result[p] = src
    for lang in ('fr', 'vi'): result[ROOT / lang / p.name] = page_in(src, p.name, lang)
js = ''.join(f.read_text(encoding='utf-8') for f in ROOT.glob('*.js'))
for i, lang in enumerate(('fr', 'vi')):
    w = {k: v[i] for k, v in words.items() if k in js}; used |= set(w)
    result[ROOT / lang / 'words.js'] = '// Made by translate/build.py: wording used by the scripts\nvar W=' + json.dumps(w, ensure_ascii=False) + ';\n'
for m in re.findall(r"tr\('([^']+)'\)", js):
    if m not in words: errors.append(f'scripts: no translation for "{m}"')
if errors: print(*dict.fromkeys(errors), sep='\n'); sys.exit('Nothing was written.')
for f, s in result.items():
    f.parent.mkdir(exist_ok=True)
    f.write_text(s, encoding='utf-8', newline='\n')
print(f'{len(pages)} pages in {len(LANGS)} languages. Unused wording: {sorted(set(words) - used) or "none"}')
