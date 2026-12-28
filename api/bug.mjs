// Recebe os relatos que saem do botão "Reportar bug" do jogo e escreve em um canal do Discord. Não guarda nada.
// Precisa de uma variável de ambiente no Vercel:
//   DISCORD_BUG  o endereço do webhook do canal (Discord: Editar canal, Integrações, Webhooks, Copiar URL)
const ONDE = () => process.env.DISCORD_BUG, CABE = { 'access-control-allow-origin': '*', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' };
const diz = (o, status = 200) => Response.json(o, { status, headers: CABE });
// tira caracteres de controle e o que o Discord trataria como formatação, menção ou link clicável
const limpa = (s, n) => String(s ?? '').normalize('NFC').replace(/[^\P{C}\n]/gu, '').replace(/([\\`*_~|<>@\[\]#])/g, '\\$1').replace(/(https?):\/\//gi, '$1:/ /').replace(/\n{3,}/g, '\n\n').trim().slice(0, n);
const CAMPOS = { versao: 'Versão', onde: 'Onde', placa: 'Placa de vídeo', tela: 'Tela', quadros: 'Quadros', qualidade: 'Qualidade', area: 'Área', limpas: 'Áreas limpas', erros: 'Erros' };
// um freio simples por servidor: ninguém escreve seis relatos por minuto de boa-fé
const visto = new Map(); const demais = ip => { const h = Date.now(), l = (visto.get(ip) || []).filter(t => h - t < 60e3); l.push(h); visto.set(ip, l); if (visto.size > 500) visto.delete(visto.keys().next().value); return l.length > 5; };

export const OPTIONS = () => new Response(null, { status: 204, headers: { ...CABE, 'access-control-allow-methods': 'POST', 'access-control-allow-headers': 'content-type', 'access-control-max-age': '86400' } });
export async function POST(req) {
  if (!ONDE()) return diz({ erro: 'fechado' }, 503);
  if (demais((req.headers.get('x-forwarded-for') || '').split(',')[0])) return diz({ erro: 'espere' }, 429);
  const cru = await req.text(); if (cru.length > 8000) return diz({ erro: 'grande' }, 413); let b; try { b = JSON.parse(cru); } catch { return diz({ erro: 'relato' }, 400); }
  const texto = limpa(b?.texto, 1800); if (texto.length < 8) return diz({ erro: 'relato' }, 400);
  const fields = Object.entries(CAMPOS).map(([k, name]) => ({ name, value: limpa(b.dados?.[k], k === 'erros' ? 900 : 120), inline: k !== 'erros' && k !== 'placa' })).filter(f => f.value);
  try { const r = await fetch(ONDE(), { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ username: 'Reportar bug', allowed_mentions: { parse: [] }, embeds: [{ title: 'Relato novo', description: texto, color: 0xff7a50, fields }] }), signal: AbortSignal.timeout(8000) }); if (!r.ok) { console.error('discord', r.status); return diz({ erro: 'discord' }, 502); } return diz({ ok: true }); } catch { return diz({ erro: 'discord' }, 502); }
}
