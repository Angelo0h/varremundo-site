// Quem responde pelo site, e o aviso sobre cookies, que aparece uma vez.
{
const T = (s, ...a) => ((window.LINGUA || {})[s] ?? s).replace(/\{(\d)\}/g, (_, i) => a[i]), S = window.SITE, D = S.dono || {}, cria = (t, o = {}, ...f) => { const e = Object.assign(document.createElement(t), o); e.append(...f); return e; };
const linhas = [D.nome, D.documento && 'CPF ou CNPJ ' + D.documento, D.endereco, D.email].filter(Boolean);
for (const e of document.querySelectorAll('[data-dono]')) e.textContent = linhas.join(', ');
for (const e of document.querySelectorAll('[data-contato]')) e.replaceChildren(D.email ? cria('a', { href: 'mailto:' + D.email, textContent: D.email }) : cria('a', { href: S.discord, textContent: 'o canal dúvidas do Discord' }));
const q = document.querySelector('#quem'); if (q && linhas.length > 1) q.textContent = T('Responsável: {0}.', linhas.join(', '));
// o número muda quando a privacidade muda, para o aviso aparecer de novo
let viu = false; try { viu = localStorage.getItem('varremundo-aviso') === '2'; } catch { viu = true; }
if (!viu && !document.body.classList.contains('lei')) {
  const b = cria('button', { type: 'button', className: 'b', textContent: T('Entendi') }), a = cria('aside', { id: 'aviso' }, cria('img', { src: '/img/r/gato.webp?v=026', alt: '' }), cria('p', {}, cria('b', { textContent: T('Aqui não tem cookie. ') }), T('O site conta as visitas sem saber quem é você, e só guarda no seu navegador que você leu isto e, se você apoiar, a sua chave.')), cria('div', {}, b, cria('a', { href: '/privacidade.html', textContent: T('Ver os detalhes') })));
  a.setAttribute('aria-label', T('Aviso sobre cookies')); b.addEventListener('click', () => { try { localStorage.setItem('varremundo-aviso', '2'); } catch { /* aparece de novo na próxima visita */ } a.remove(); }); const abre = () => { if (scrollY > innerHeight * .5) { removeEventListener('scroll', abre); document.body.append(a); } }; addEventListener('scroll', abre, { passive: true }); abre(); // só depois da abertura, para não cobrir o planeta
}
}
