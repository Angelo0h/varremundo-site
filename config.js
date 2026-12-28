// Tudo o que muda no site sem mexer no desenho dele. Valores em reais.
window.SITE = {
  versao: '0.19.0',
  // endereço do instalador, se ele estiver em outro lugar. Vazio: o site procura sozinho nas Releases, em v(versão)/Instalar-Varremundo-(versão).exe
  instalador: '',
  tamanho: '128 MB',

  // Pix: use uma chave aleatória, criada só para isto. Vazia: a seção mostra que as doações ainda não abriram
  pix: { chave: 'f2ac8631-5b4d-41fd-acf6-d42ff7d51d4c', nome: 'Angelo Barreiros', cidade: 'BRASIL' },
  // convite da comunidade no Discord. Vazio: o site diz que ela abre em breve
  discord: 'https://discord.gg/3SPE2SkrBS',

  // quem responde pelo site e pelo jogo. O que estiver preenchido aparece no rodapé e nas páginas legais
  dono: { nome: 'Ângelo Barreiros', documento: '', endereco: '', email: '' },

  // quanto já entrou por fora do Mercado Pago (Pix direto). O que passa por ele é somado sozinho. Não entra data.
  arrecadado: 0,
  metas: [
    { v: 650, i: 'icone', t: 'Página na Steam', x: 'A Steam cobra US$ 100 para publicar um jogo, e com imposto e câmbio dá perto disto. É a primeira conta porque é ela que coloca o Varremundo na loja.' },
    { v: 1200, i: 'peixe', t: 'Pescaria', x: 'Varas, iscas e uma página de peixes no diário. O peixe da foto antiga, que crescia cada vez que contavam a história, ainda está em alguma lagoa.' },
    { v: 2500, i: 'casa', t: 'Uma casa sua', x: 'Escolher uma casa vazia da vila, reformar e decorar com o que você achou no meio da sujeira.' },
    { v: 5000, i: 'broto', t: 'Estações do ano', x: 'Vereda com outono, inverno, primavera e verão, e uma festa junina que junta todo mundo na praça.' },
    { v: 10000, i: 'lua', t: 'A lua', x: 'Um segundo lugar para limpar: a lua que aparece no céu do jogo, com pouca gravidade e o lixo que as naves deixaram na saída.' },
    { v: 15000, i: 'dupla', t: 'Mutirão a dois', x: 'Chamar um amigo para limpar Vereda com você pela internet. Dois jogadores, na versão da Steam.' },
  ],
  // os valores são os mesmos de js/apoio.js, no jogo. vagas: quantas existem, contando os níveis acima
  niveis: [
    { v: 10, i: 'vassoura', t: 'Vassoura', l: ['Seu nome nos créditos do jogo', 'Palha de ouro: um rastro que sai dos seus passos, para quando você tiver o jogo completo'] },
    { v: 15, i: 'nave', t: 'Passagem', l: ['O jogo completo no dia do lançamento, baixado aqui no site', 'A chave da Steam também, se a meta da Steam for batida', 'Tudo da Vassoura'] },
    { v: 30, i: 'uniforme', f: 'i-uniforme', t: 'Uniforme', l: ['O Uniforme do Mutirão, uma roupa que só quem apoiou antes do lançamento tem', 'Tudo da Passagem'] },
    { v: 60, i: 'placa', f: 'n-placa', t: 'Placa', l: ['Uma placa com o seu nome no Sítio da Vó Lia, no seu jogo', 'O Estandarte do Mutirão, para levar nas costas', 'Tudo do Uniforme'] },
    { v: 120, i: 'retrato', t: 'Álbum', l: ['Uma foto sua com quem você quiser (ou do seu bicho), refeita com os modelos do jogo e escondida em Vereda para todo mundo achar', 'Uma segunda cópia do jogo, para dar de presente', 'A Coroa de porcas', 'Tudo da Placa'], conversa: 'A foto' },
    { v: 250, i: 'vizinha', f: 'n-zelador', t: 'Vizinhança', l: ['Um morador criado com você: aparência, nome e o que ele conta para quem passa', 'O Traje da Zeladoria, bordado a ouro', 'Tudo do Álbum'], vagas: 10, conversa: 'A foto e o morador' },
    { v: 500, i: 'gruta', t: 'Caverna', l: ['Uma caverna com um segredo pensado por você, para as pessoas acharem', 'Tudo da Vizinhança'], vagas: 5, conversa: 'A foto, o morador e a caverna' },
    { v: 1000, i: 'mapa', t: 'Lugar no mapa', l: ['Um lugar de Vereda com o nome que você escolher e uma lembrança contada pela Vó Lia', 'Tudo da Caverna'], vagas: 2, conversa: 'O lugar, a caverna, o morador e a foto' },
  ],
};
