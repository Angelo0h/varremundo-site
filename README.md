# Site do Varremundo
Site do jogo Varremundo, de Ângelo Barreiros: https://varremundo.angelobarreiros.com.br/. Página estática, sem etapa de montagem: o Vercel serve os arquivos como estão.

- O que muda no dia a dia fica em `config.js`: versão, link do instalador, chave Pix, contato, metas e recompensas.
- O instalador para Windows fica em Releases.
- Créditos e licenças de terceiros: `licencas.txt`.
- O Pix passa por `api/apoio.mjs`, que conversa com o Mercado Pago e assina a chave de apoio. Ele precisa das variáveis `MP_ACCESS_TOKEN` e `CHAVE_APOIO` no Vercel; sem elas, o site volta para o Pix direto. Mudou uma variável, é preciso um novo deploy.

## Línguas

O português em `index.html` é a fonte. As páginas `en/`, `es/`, `fr/` e `de/` são feitas por `python3 ferramentas/linguas/monta.py`, com as traduções de `pagina.txt` e `js.txt`. Mudou um texto? Mude lá também e rode de novo.
