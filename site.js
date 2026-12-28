// O site do Varremundo: o planeta que se varre, a comparação, as metas, o Pix e o botão de baixar. O que muda fica em config.js.
{
const S = window.SITE, $ = q => document.querySelector(q), real = v => 'R$ ' + v.toLocaleString('pt-BR', { minimumFractionDigits: v % 1 ? 2 : 0 }), faz = (tag, o = {}, ...f) => { const e = Object.assign(document.createElement(tag), o); e.append(...f); return e; }, ico = n => faz('img', { src: n === 'icone' ? 'img/icone.png' : `img/i-${n}.png`, alt: '' });

// ---- o planeta: a fumaça é um desenho por cima, e a vassoura apaga em blocos, como no jogo ----
{
  const caixa = $('#planeta'), cv = $('#sujo'), c = cv.getContext('2d'), vas = $('#vassoura'), dica = $('#dica'), N = 90, B = cv.width / N, calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const mapa = new Float32Array(N * N), masc = document.createElement('canvas'), mc = masc.getContext('2d'); masc.width = masc.height = N; const px = mc.createImageData(N, N); let dentro = 0, limpo = 0, tufos = [], muda = true, anterior = null, mexeu = false, visto = true, quadro = 0, giro = 0, fim = false;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { mapa[y * N + x] = 1; if (Math.hypot(x - N / 2, y - N / 2) < N * .4) dentro++; }
  const suja = new Image(); suja.src = 'img/planeta-sujo.webp';
  const varre = (x, y, r) => { for (let j = Math.max(0, Math.floor(y - r)); j <= Math.min(N - 1, y + r); j++) for (let i = Math.max(0, Math.floor(x - r)); i <= Math.min(N - 1, x + r); i++) { const d = Math.hypot(i - x, j - y) / r, k = j * N + i; if (d > 1 - .3 * ((i * 7 + j * 13) % 5) / 5 || !mapa[k]) continue; mapa[k] = 0; muda = true; if (Math.hypot(i - N / 2, j - N / 2) < N * .4) { limpo++; if (Math.random() < .17 && tufos.length < 90) { const a = Math.random() * 6.28; tufos.push({ x: i, y: j, sx: i, sy: j, vx: Math.cos(a) * 9 + (anterior ? anterior.dx : 0) * 3, vy: Math.sin(a) * 9 - 7, t: 0, s: 3 + Math.random() * 4 }); } } } if (!fim && limpo / dentro > .93) { fim = true; mapa.fill(0); muda = true; dica.textContent = 'No jogo demora um pouco mais.'; dica.classList.remove('vai'); } };
  const passa = (x, y) => { const a = anterior; if (a) { const d = Math.hypot(x - a.x, y - a.y), n = Math.max(1, Math.ceil(d / 3)); a.dx = Math.max(-6, Math.min(6, x - a.x)); for (let i = 1; i <= n; i++) varre(a.x + (x - a.x) * i / n, a.y + (y - a.y) * i / n, 8.5); giro += (a.dx * 4 - giro) * .4; anterior = { x, y, dx: a.dx }; } else { varre(x, y, 8.5); anterior = { x, y, dx: 0 }; } vas.style.transform = `translate(${x / N * caixa.clientWidth}px,${y / N * caixa.clientWidth}px) translate(-24%,-82%) rotate(${giro}deg)`; acorda(); };
  const pinta = dt => { if (!suja.naturalWidth) return; for (const t of tufos) { t.t += dt; t.x += t.vx * dt; t.y += t.vy * dt; t.vy += 16 * dt; } tufos = tufos.filter(t => t.t < .9); for (let i = 0; i < mapa.length; i++) px.data[i * 4 + 3] = mapa[i] * 255; mc.putImageData(px, 0, 0); c.globalCompositeOperation = 'copy'; c.imageSmoothingEnabled = false; c.drawImage(masc, 0, 0, cv.width, cv.height); c.globalCompositeOperation = 'source-in'; c.imageSmoothingEnabled = true; c.drawImage(suja, 0, 0, cv.width, cv.height); c.globalCompositeOperation = 'source-over'; const e = suja.naturalWidth / N; for (const t of tufos) { const s = t.s * (1 - t.t / .9); if (s > .2) c.drawImage(suja, Math.min(N - t.s, t.sx) * e, Math.min(N - t.s, t.sy) * e, t.s * e, t.s * e, (t.x - s / 2) * B, (t.y - s / 2) * B, s * B, s * B); } muda = false; };
  // quem chega vê a vassoura começar sozinha; no primeiro toque ela passa para a mão da pessoa
  const T = 3.6, rota = k => { const a = k * 3; return [N * (.24 + .5 * (.5 - .5 * Math.cos(a * Math.PI))), N * (.27 + .16 * a * .9)]; }; let t0 = 0, ult = 0;
  const roda = t => { const dt = Math.min(.05, (t - (ult || t)) / 1000); ult = t; if (!mexeu && t0 >= 0) { t0 += dt; if (t0 < T) passa(...rota(t0 / T)); else t0 = -1; } if (muda || tufos.length) pinta(dt); if (visto && (muda || tufos.length || (!mexeu && t0 >= 0))) quadro = requestAnimationFrame(roda); else { quadro = 0; ult = 0; } }, acorda = () => { if (!quadro && visto) quadro = requestAnimationFrame(roda); };
  suja.decode().catch(() => {}).then(() => { if (calmo) { for (let i = 0; i <= 60; i++) passa(...rota(i / 60)); tufos = []; t0 = -1; } muda = true; acorda(); });
  const onde = e => { const r = caixa.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * N, (e.clientY - r.top) / r.width * N]; };
  addEventListener('pointermove', e => { if (e.pointerType === 'touch' && !e.isPrimary) return; const p = onde(e); if (p[0] < 0 || p[1] < 0 || p[0] > N || p[1] > N || e.target.closest?.('a')) { if (mexeu) anterior = null; return; } if (!mexeu) { mexeu = true; anterior = null; } if (!fim) dica.classList.add('vai'); passa(...p); }, { passive: true });
  caixa.addEventListener('pointerdown', e => { mexeu = true; anterior = null; passa(...onde(e)); }); addEventListener('pointerup', e => { if (e.pointerType === 'touch') anterior = null; });
  new IntersectionObserver(([e]) => { visto = e.isIntersecting; if (visto) acorda(); }).observe(caixa);
}

// ---- antes e depois ----
$('#corte').addEventListener('input', e => $('#troca').style.setProperty('--c', e.target.value + '%'));

// ---- os lugares, contados pela Vó Lia ----
const LUGARES = [
  ['veu', 'Cachoeira do Véu', 'O rio do sítio nasce lá em cima, do degelo, e desce por aqui. Trouxe sua mãe no colo para ouvir o barulho. Ela dormiu.'],
  ['mae', 'Mãe da Mata', 'Precisa de onze crianças de mão dada para dar a volta no tronco. A gente contava toda vez, para ver se ela tinha crescido.'],
  ['cerejeiras', 'Vale das Cerejeiras', 'A flor durava uma semana por ano. A fábrica dava folga, porque ninguém ia trabalhar mesmo.'],
  ['termas', 'Termas do Céu', 'A piscina de cima é a mais quente, começa pela de baixo. Eu passava a tarde aqui e voltava com os dedos enrugados.'],
  ['cores', 'Cânion das Mil Cores', 'A faixa vermelha é barro de rio e a branca é concha. Já teve mar aqui em cima.'],
];
$('#mural').append(...LUGARES.map(([id, nome, diz]) => faz('figure', {}, faz('img', { src: `img/lugar-${id}.webp`, alt: nome, loading: 'lazy', width: 1280, height: 720 }), faz('figcaption', {}, faz('h3', { textContent: nome }), faz('p', { textContent: `“${diz}”` })))));

// ---- metas: o mesmo desenho da árvore de habilidades ----
const A = S.arrecadado; let prox = S.metas.findIndex(m => A < m.v); if (prox < 0) prox = S.metas.length;
$('#metas').append(...S.metas.map((m, i) => { const seg = S.metas[i + 1], k = seg ? Math.max(0, Math.min(1, (A - m.v) / (seg.v - m.v))) : 0, tr = faz('div', { className: 'trilho' }, faz('i')); tr.style.setProperty('--k', k * 100 + '%'); return faz('div', { className: 'meta' + (A >= m.v ? ' ok' : i === prox ? ' agora' : '') }, tr, faz('div', { className: 'no' }, ico(m.i)), faz('strong', { textContent: real(m.v) + (A >= m.v ? ', conseguimos' : '') }), faz('h4', { textContent: m.t }), faz('p', { textContent: m.x })); }));
if (A > 0) $('#metas').after(faz('p', { id: 'saldo', textContent: `Até agora: ${real(A)}${S.atualizado ? ', em ' + S.atualizado : ''}.` }));

// ---- Pix copia e cola: o código que o Banco Central define (BR Code), feito aqui mesmo, sem passar por ninguém ----
const campo = (id, v) => id + String(v.length).padStart(2, '0') + v, ascii = (s, n) => s.normalize('NFD').replace(/[^\x20-\x7e]/g, '').slice(0, n);
const crc = s => { let c = 0xffff; for (const l of s) { c ^= l.charCodeAt(0) << 8; for (let i = 0; i < 8; i++) c = c & 0x8000 ? (c << 1 ^ 0x1021) & 0xffff : c << 1 & 0xffff; } return c.toString(16).toUpperCase().padStart(4, '0'); };
const brcode = (v, msg, id) => { const P = S.pix, s = campo('00', '01') + campo('26', campo('00', 'br.gov.bcb.pix') + campo('01', P.chave) + campo('02', ascii(msg.trim(), 36))) + campo('52', '0000') + campo('53', '986') + campo('54', v.toFixed(2)) + campo('58', 'BR') + campo('59', ascii(P.nome, 25)) + campo('60', ascii(P.cidade, 15)) + campo('62', campo('05', id || '***')) + '6304'; return s + crc(s); };
window.brcode = brcode;
{
  // quem apoia ganha um código sorteado aqui no navegador, sem letras que se confundem. Ele fica guardado para a pessoa ver o mesmo quando voltar
  const LETRAS = 'ACDEFGHJKMNPQRTUVWXY34679', sorteia = () => 'VM' + [...crypto.getRandomValues(new Uint8Array(24))].filter(x => x < 250).slice(0, 6).map(x => LETRAS[x % 25]).join(''); let apoio = null; try { apoio = JSON.parse(localStorage.getItem('varremundo-apoio')); } catch { /* sem memória no navegador, o código vale só nesta visita */ } if (!/^VM[A-Z0-9]{6}$/.test(apoio?.cod)) apoio = { cod: sorteia(), nome: '' }; apoio.nome = String(apoio.nome || '').slice(0, 26); const lembra = () => { try { localStorage.setItem('varremundo-apoio', JSON.stringify(apoio)); } catch { /* idem */ } }; lembra();
  const lista = faz('div', { className: 'lista' }), det = faz('div', { className: 'detalhe' }), jan = faz('div', { className: 'janela' }, lista, det); $('#niveis').append(jan); let valor = S.niveis[2]?.v || S.niveis[0].v;
  const mostra = () => {
    let n = null; for (const q of S.niveis) if (valor >= q.v) n = q; for (const b of lista.children) b.setAttribute('aria-pressed', String(n && +b.dataset.v === n.v));
    const texto = faz('div', {}, faz('h4', { textContent: n ? `${n.t}, ${real(valor)}` : real(valor) }), n ? faz('ul', {}, ...n.l.map(x => faz('li', { textContent: x }))) : faz('p', { textContent: `Ajuda do mesmo jeito. As recompensas começam em ${real(S.niveis[0].v)}.` })); if (n?.max) texto.append(faz('p', { className: 'vaga', textContent: n.max + '.' }));
    det.replaceChildren(texto); if (!S.pix.chave) { det.append(faz('p', { className: 'fechado' }, faz('b', { textContent: 'As doações abrem em breve. ' }), 'Por enquanto, jogar a beta e contar o que você achou já ajuda muito.')); return; }
    const nome = faz('input', { id: 'nome', type: 'text', maxLength: 26, value: apoio.nome, placeholder: 'Como você assina', autocomplete: 'nickname' });
    texto.append(faz('label', { className: 'outro' }, 'Seu nome no jogo:', nome)); const inp = faz('input', { type: 'number', id: 'outro', min: 1, step: 1, value: valor, inputMode: 'decimal' }); inp.addEventListener('change', () => { valor = Math.max(1, Math.min(9999, +inp.value || S.niveis[0].v)); mostra(); $('#outro').focus(); }); texto.append(faz('label', { className: 'outro' }, 'Outro valor: R$', inp));
    const caixa = faz('div', { className: 'qr' }), bt = faz('button', { className: 'b', type: 'button', textContent: 'Copiar o Pix' }), desenho = faz('div'); let cod = ''; caixa.append(desenho, bt);
    const refaz = () => { cod = brcode(valor, apoio.cod + ' ' + apoio.nome, apoio.cod); const q = qrcode(0, 'M'); q.addData(cod); q.make(); desenho.innerHTML = q.createSvgTag({ cellSize: 4, margin: 12, scalable: true }); desenho.firstChild.setAttribute('aria-label', 'QR Code do Pix de ' + real(valor)); bt.textContent = 'Copiar o Pix'; }; refaz();
    nome.addEventListener('input', () => { apoio.nome = nome.value.trim(); lembra(); refaz(); });
    bt.addEventListener('click', async () => { try { await navigator.clipboard.writeText(cod); bt.textContent = 'Copiado'; } catch { const t = faz('textarea', { value: cod, readOnly: true, rows: 5 }); t.style.width = '100%'; bt.replaceWith(t); t.select(); } }); det.append(caixa);
    const junto = faz('p', { className: 'manda' }, 'Não precisa mandar comprovante. O seu código é ', faz('b', { className: 'cod', textContent: apoio.cod }), ' e ele já vai dentro do Pix. Anote: na próxima atualização, é só digitar o código no jogo para abrir as recompensas.');
    if (n?.conversa) junto.append(' ' + n.conversa + ' a gente combina ', S.discord ? faz('a', { href: S.discord, textContent: 'no Discord' }) : 'no Discord, que abre em breve', '.'); det.append(junto);
  };
  lista.append(...S.niveis.map(n => { const b = faz('button', { type: 'button' }, ico(n.i), faz('em', { textContent: n.t }), faz('span', { textContent: real(n.v) })); b.dataset.v = n.v; b.addEventListener('click', () => { valor = n.v; mostra(); }); return b; })); mostra();
}

// ---- comunidade: sem convite em config.js, os botões somem e os textos viram texto comum ----
for (const a of document.querySelectorAll('[data-discord]')) { if (S.discord) a.href = S.discord; else if (a.className) a.remove(); }

// ---- baixar ----
const win = /Windows/.test(navigator.userAgent), bx = $('#baixa'); $('#ficha').textContent = ['Versão ' + S.versao + ' beta', 'Windows 10 ou 11', S.tamanho].filter(Boolean).join(', ') + (win ? '.' : '. O jogo é só para Windows: guarde este endereço e abra no seu PC.');
if (S.instalador) bx.href = S.instalador; else { bx.removeAttribute('href'); bx.textContent = 'Instalador em breve'; bx.style.cssText = 'background:#fff3cf;cursor:default'; }
}
