// Tudo o que muda no site sem mexer no desenho dele. Valores em reais.
window.SITE = {
  versao: '0.18.1',
  // endereço do instalador. Vazio: o botão avisa que o arquivo ainda não foi ligado
  instalador: 'https://github.com/Angelo0h/varremundo-site/releases/download/v0.18.1/Varremundo-0.18.1.exe',
  tamanho: '140 MB',

  // Pix: use uma chave aleatória, criada só para isto. Vazia: a seção mostra que as doações ainda não abriram
  pix: { chave: 'f2ac8631-5b4d-41fd-acf6-d42ff7d51d4c', nome: 'Angelo Barreiros', cidade: 'BRASIL' },
  // convite da comunidade no Discord. Vazio: o site diz que ela abre em breve
  discord: 'https://discord.gg/3SPE2SkrBS',

  // quem responde pelo site e pelo jogo. O que estiver preenchido aparece no rodapé e nas páginas legais
  dono: { nome: 'Ângelo Barreiros', documento: '', endereco: '', email: '' },

  // quanto já entrou por fora do Mercado Pago (Pix direto). O que passa por ele é somado sozinho. Não entra data.
  arrecadado: 0,
  metas: [
    { v: 300, i: 'peixe', t: 'Pescaria', x: 'Varas, iscas e uma página de peixes no diário. O peixe da foto antiga, que crescia cada vez que contavam a história, ainda está em alguma lagoa.' },
    { v: 800, i: 'icone', t: 'Página na Steam', x: 'A Steam cobra US$ 100 para publicar um jogo. Com isso pago vêm conquistas, save na nuvem e atualização automática.' },
    { v: 1500, i: 'casa', t: 'Uma casa sua', x: 'Escolher uma casa vazia da vila, reformar e decorar com o que você achou no meio da sujeira.' },
    { v: 3000, i: 'broto', t: 'Estações do ano', x: 'Vereda com outono, inverno, primavera e verão, e uma festa junina que junta todo mundo na praça.' },
    { v: 6000, i: 'lua', t: 'A lua', x: 'Um segundo lugar para limpar: a lua que aparece no céu do jogo, com pouca gravidade e o lixo que as naves deixaram na saída.' },
  ],
  niveis: [
    { v: 10, i: 'vassoura', t: 'Vassoura', l: ['Seu nome nos créditos do jogo'] },
    { v: 25, i: 'uniforme', t: 'Uniforme', l: ['Seu nome nos créditos do jogo', 'O uniforme do mutirão, uma roupa que só quem apoiou a beta tem'] },
    { v: 50, i: 'placa', t: 'Placa', l: ['Tudo do Uniforme', 'Seu nome escrito em uma placa de estrada de Vereda'] },
    { v: 100, i: 'retrato', t: 'Álbum', l: ['Tudo da Placa', 'Uma foto sua com quem você quiser (ou seu bicho), refeita com os modelos do jogo e escondida para alguém achar'], conversa: 'A foto' },
    { v: 250, i: 'vizinha', t: 'Vizinhança', l: ['Tudo do Álbum', 'Um morador criado com você: aparência, nome e o que ele conta para quem passa'], max: 'São 10 vagas', conversa: 'A foto e o morador' },
  ],
};
