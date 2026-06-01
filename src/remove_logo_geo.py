from pathlib import Path
p = Path('App.jsx')
text = p.read_text(encoding='utf-8')
start = text.find('const LOGO_GEO = ')
end = text.find('const LOGO_SPA =', start)
if start == -1 or end == -1:
    raise RuntimeError('Could not find LOGO_GEO block or LOGO_SPA start')
p.write_text(text[:start] + text[end:], encoding='utf-8')
print('Removed LOGO_GEO block')
