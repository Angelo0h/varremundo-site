# Monta as páginas em outras línguas a partir de index.html (português é a fonte).  uso, na raiz do site: python3 ferramentas/linguas/monta.py
# pagina.txt traduz o HTML; js.txt, os textos de site.js, planeta.js, aviso.js e config.js. Cada bloco: "#=português" e quatro linhas (inglês, espanhol, francês, alemão).
# Mudou um texto em português? Mude a linha "#=" junto: a montagem para se não achar o texto, ou se sobrar português.
import json, os, re, sys
AQUI = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(AQUI, '..', '..'); CASA = 'https://varremundo.angelobarreiros.com.br/'
L = [('en', 'English', 'en_US'), ('es', 'Español', 'es_419'), ('fr', 'Français', 'fr_FR'), ('de', 'Deutsch', 'de_DE')]
def le(f):
    o, l = [], open(os.path.join(AQUI, f), encoding='utf8').read().rstrip('\n').split('\n')
    if len(l) % 5: sys.exit(f'{f}: falta linha')
    for i in range(0, len(l), 5):
        if not l[i].startswith('#=') or any(x.startswith('#=') for x in l[i + 1:i + 5]): sys.exit(f'{f}, linha {i + 1}: bloco torto')
        o.append((l[i][2:], l[i + 1:i + 5]))
    return o
PAG, JS = le('pagina.txt'), le('js.txt')
def miolo(s, nome, x): return re.sub(rf'<!--{nome}-->.*?<!--/{nome}-->', lambda _: f'<!--{nome}-->{x}<!--/{nome}-->', s, flags=re.S)
hl = '\n' + ''.join(f'<link rel="alternate" hreflang="{h}" href="{CASA}{p}">\n' for h, p in [('pt-BR', ''), ('en', 'en/'), ('es', 'es/'), ('fr', 'fr/'), ('de', 'de/'), ('x-default', 'en/')])
def troca_lingua(aqui):
    v = [('pt-BR', '/', 'Português')] + [(c, f'/{c}/', n) for c, n, _ in L]
    return '<p class="linguas">' + ' '.join(f'<a href="{u}" hreflang="{c}" lang="{c}"' + (' aria-current="true"' if c == aqui else '') + f'>{n}</a>' for c, u, n in v) + '</p>'
f = os.path.join(R, 'index.html'); pt = miolo(miolo(open(f, encoding='utf8').read(), 'hreflang', hl), 'linguas', troca_lingua('pt-BR')); open(f, 'w', encoding='utf8').write(pt)
erros = []
for i, (c, nome, og) in enumerate(L):
    s = miolo(pt, 'linguas', troca_lingua(c)); marca = []
    for p, t in sorted(PAG, key=lambda x: -len(x[0])):   # as frases longas primeiro; o que já foi trocado fica guardado, para não ser trocado de novo
        if p not in s: erros.append(f'{c}: não achei "{p[:80]}"'); continue
        marca.append(t[i]); s = s.replace(p, f'\x01{len(marca) - 1}\x02')
    while '\x01' in s: s = re.sub('\x01(\\d+)\x02', lambda m: marca[int(m[1])], s)
    s = s.replace('<html lang="pt-BR">', f'<html lang="{c}">').replace('content="pt_BR"', f'content="{og}"').replace('"inLanguage":"pt-BR"', f'"inLanguage":"{c}"')
    for a, b in [('<link rel="canonical" href="' + CASA, c + '/'), ('property="og:url" content="' + CASA, c + '/')]: s = s.replace(a + '"', a + b + '"')
    s = s.replace(f'"url":"{CASA}"', f'"url":"{CASA}{c}/"').replace(f'"url":"{CASA}#baixar"', f'"url":"{CASA}{c}/#baixar"')
    s = re.sub(r'<meta name="(claude:search|google-site-verification)"[^>]*>\n', '', s)
    s = re.sub(r'((?:src|href|poster)=")(img/|fontes/|style\.css|[a-z]+\.js"|[a-z]+\.html)', r'\1/\2', s); s = re.sub(r'(srcset="|, )img/', r'\1/img/', s)
    s = s.replace('<script src="/config.js">', f'<script src="/{c}/textos.js"></script><script src="/config.js">')
    for n in ('jogo-limpeza', 'jogo-arvore', 'jogo-camera'):
        if os.path.exists(os.path.join(R, 'img', c, n + '.webp')): s = s.replace(f'img/{n}.webp', f'img/{c}/{n}.webp')
    os.makedirs(os.path.join(R, c), exist_ok=True); open(os.path.join(R, c, 'index.html'), 'w', encoding='utf8').write(s)
    open(os.path.join(R, c, 'textos.js'), 'w', encoding='utf8').write('// feito por ferramentas/linguas/monta.py\nwindow.LINGUA = ' + json.dumps({p: t[i] for p, t in JS}, ensure_ascii=False, indent=0) + ';\n')
    limpo = re.sub(r'<p class="linguas">.*?</p>', '', s, flags=re.S)
    for m in re.finditer(r'[^<>"]*\b(não|você|até|também|são|uma|sem|áreas|jogo|planeta inteiro|Baixar|Apoiar)\b[^<>"]*', limpo) if c != 'es' else re.finditer(r'[^<>"]*(ão|ç|\bvocê|\bcom\b|\bjogo\b)[^<>"]*', re.sub(r'https?://[^\s"<]*', '', limpo)):
        if 'img/' not in m[0] and '#jogo' not in m[0] and m[0].strip() != 'jogo': erros.append(f'{c}: sobrou "{m[0].strip()[:90]}"')
# todo T('...') dos programas, e os textos de config.js, precisam estar em js.txt
tem = {p for p, _ in JS}; prog = ''.join(open(os.path.join(R, x), encoding='utf8').read() for x in ('site.js', 'planeta.js', 'aviso.js'))
usa = set(re.findall(r"\bT\('([^']+)'", prog)); usa |= set(re.findall(r"\? '(Resta[^']+)' : '", prog))
usa |= {x for x in re.findall(r"(?:\bt|\bx|conversa): '([^']+)'", open(os.path.join(R, 'config.js'), encoding='utf8').read())}
for l in re.findall(r"\bl: \[(.*?)\]", open(os.path.join(R, 'config.js'), encoding='utf8').read()): usa |= set(re.findall(r"'([^']+)'", l))
erros += [f'js.txt: falta "{u}"' for u in sorted(usa - tem)]
for e in dict.fromkeys(erros): print(e)
print('páginas:', ', '.join(c for c, *_ in L), '| problemas:', len(set(erros))); sys.exit(bool(erros))
