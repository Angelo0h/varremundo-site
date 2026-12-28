// O instalador da versão que está em config.js já foi enviado para as Releases? O botão de baixar só acende quando a resposta é sim.
export async function GET(req) {
  const v = new URL(req.url).searchParams.get('v') || ''; let ok = false; if (!/^\d+\.\d+\.\d+$/.test(v)) return Response.json({ pronto: false }, { status: 400 });
  const url = `https://github.com/Angelo0h/varremundo-site/releases/download/v${v}/Instalar-Varremundo-${v}.exe`;
  try { const r = await fetch(url, { method: 'HEAD', redirect: 'manual', signal: AbortSignal.timeout(6000) }); ok = r.status === 302; } catch { /* na dúvida, continua apagado */ }
  return Response.json({ pronto: ok, url }, { headers: { 'cache-control': `public, s-maxage=${ok ? 600 : 30}` } });
}
