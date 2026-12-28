// O caixa do Varremundo: cria o Pix no Mercado Pago, confere se ele foi pago e entrega a chave de apoio, assinada.
// Não guarda nada: quem sabe o que foi pago é o Mercado Pago. Precisa de duas variáveis de ambiente no Vercel:
//   MP_ACCESS_TOKEN  a credencial de produção do Mercado Pago
//   CHAVE_APOIO      o segredo que assina as chaves (32 bytes em base64url); o jogo só conhece a metade pública
import { createHmac, createHash, createPrivateKey, randomBytes, randomUUID, sign, timingSafeEqual } from 'node:crypto';
const MP = process.env.MP_API || 'https://api.mercadopago.com', TOKEN = () => process.env.MP_ACCESS_TOKEN, SEGREDO = () => process.env.CHAVE_APOIO, INICIO = '2026-12-27T00:00:00Z';
const diz = (o, status = 200, cache = 'no-store') => Response.json(o, { status, headers: { 'cache-control': cache, 'x-content-type-options': 'nosniff' } });
const mp = async (caminho, o = {}) => { const r = await fetch(MP + caminho, { ...o, headers: { authorization: 'Bearer ' + TOKEN(), 'content-type': 'application/json', ...o.headers }, signal: AbortSignal.timeout(9000) }); const j = await r.json().catch(() => ({})); if (!r.ok) { console.error('mercado pago', caminho.split('?')[0], r.status, JSON.stringify(j.errors || j.message || '').slice(0, 300)); throw Error('mp ' + r.status); } return j; };
const prova = id => createHmac('sha256', SEGREDO()).update('pedido ' + id).digest('base64url').slice(0, 22), confere = (id, p) => { const a = Buffer.from(prova(id)), b = Buffer.from(String(p)); return a.length === b.length && timingSafeEqual(a, b); };
const limpa = s => String(s || '').normalize('NFC').replace(/[\p{C}<>]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 26), pago = o => o.status === 'processed' && !/refund|charged/.test(o.status_detail || ''), quanto = o => Number(o.total_amount) || 0;

// chave: versão, valor em reais, dia, seis bytes do pedido, nome; no fim, a assinatura Ed25519
export const chave = (valor, id, nome, dia = Math.floor(Date.now() / 864e5)) => { const n = Buffer.from(limpa(nome), 'utf8').subarray(0, 60), c = Buffer.alloc(11); c[0] = 1; c.writeUInt16BE(Math.min(65535, Math.floor(valor)), 1); c.writeUInt16BE(dia, 3); createHash('sha256').update(id).digest().copy(c, 5, 0, 6); const d = Buffer.concat([c, n]), k = createPrivateKey({ key: Buffer.concat([Buffer.from('302e020100300506032b657004220420', 'hex'), Buffer.from(SEGREDO(), 'base64url')]), format: 'der', type: 'pkcs8' }); return 'VM1.' + Buffer.concat([d, sign(null, d, k)]).toString('base64url'); };

export async function POST(req) {
  if (!TOKEN() || !SEGREDO()) return diz({ erro: 'fechado' }, 503);
  let b; try { b = await req.json(); } catch { return diz({ erro: 'pedido' }, 400); } if (b?.id) return situacao(String(b.id), b.prova, b.nome); const valor = Math.round(Number(b.valor)); if (!(valor >= 1 && valor <= 5000) || b.aceito !== true) return diz({ erro: 'pedido' }, 400);
  const nome = limpa(b.nome), email = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/.test(b.email || '') ? b.email : 'apoio@varremundo.vercel.app', v = valor.toFixed(2);
  const ref = ('VM_' + randomBytes(4).toString('hex') + '_' + nome.normalize('NFD').replace(/[^A-Za-z0-9 ]/g, '').replace(/ /g, '-')).slice(0, 60);
  try {
    const o = await mp('/v1/orders', { method: 'POST', headers: { 'x-idempotency-key': randomUUID() }, body: JSON.stringify({ type: 'online', processing_mode: 'automatic', total_amount: v, external_reference: ref, payer: { email }, transactions: { payments: [{ amount: v, payment_method: { id: 'pix', type: 'bank_transfer' }, expiration_time: 'PT1H' }] } }) });
    const q = o.transactions?.payments?.[0]?.payment_method?.qr_code; if (!q) throw Error('sem codigo'); return diz({ id: o.id, prova: prova(o.id), pix: q, valor });
  } catch { return diz({ erro: 'banco' }, 502); }
}

export async function GET() {
  if (!TOKEN() || !SEGREDO()) return diz({ aberto: false }, 200, 'public, s-maxage=60');
  // quanto já entrou, somado no próprio Mercado Pago; a resposta fica guardada por cinco minutos
  try { let total = 0, pessoas = 0; const vagas = { 250: 0, 500: 0, 1000: 0 }; const vistos = new Set(); for (let p = 1; p <= 40; p++) { const r = await mp(`/v1/orders?begin_date=${INICIO}&end_date=${new Date().toISOString().slice(0, 19)}Z&page=${p}&page_size=50`), l = r.data || r.results || r.elements || (Array.isArray(r) ? r : []); let novos = 0; for (const o of l) { if (vistos.has(o.id)) continue; vistos.add(o.id); novos++; if (!String(o.external_reference).startsWith('VM_') || !pago(o)) continue; total += quanto(o); pessoas++; for (const v in vagas) if (quanto(o) >= v) vagas[v]++; } if (!novos || l.length < 50) break; } return diz({ aberto: true, total, pessoas, vagas }, 200, 'public, s-maxage=300, stale-while-revalidate=3600'); } catch { return diz({ aberto: true }, 200, 'public, s-maxage=60'); }
}

// o pedido foi pago? Vem por POST para o nome não ficar escrito em endereço nem em registro de acesso
async function situacao(id, p, nome) {
  if (!/^[A-Za-z0-9_-]{6,64}$/.test(id) || !confere(id, p || '')) return diz({ erro: 'pedido' }, 400);
  try { const o = await mp('/v1/orders/' + id); if (!pago(o)) return diz({ pago: false, venceu: /expired|canceled|cancelled|failed/.test(o.status) }); return diz({ pago: true, valor: quanto(o), chave: chave(quanto(o), id, nome) }); } catch { return diz({ erro: 'banco' }, 502); }
}
