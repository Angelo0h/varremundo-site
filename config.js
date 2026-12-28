// Tudo o que muda no site sem mexer no desenho dele. Valores em reais.
window.SITE = {
  versao: '0.20.2',
  // endereço do instalador, se ele estiver em outro lugar. Vazio: o site procura sozinho nas Releases, em v(versão)/Instalar-Varremundo-(versão).exe
  instalador: '',
  tamanho: '128 MB',

  // Pix: use uma chave aleatória, criada só para isto. Vazia: a seção mostra que as doações ainda não abriram
  pix: { chave: 'f2ac8631-5b4d-41fd-acf6-d42ff7d51d4c', nome: 'Angelo Barreiros', cidade: 'BRASIL' },
  // convite da comunidade no Discord. Vazio: o site diz que ela abre em breve
  discord: 'https://discord.gg/3SPE2SkrBS',

  // quem responde pelo site e pelo jogo. O que estiver preenchido aparece no rodapé e nas páginas legais
  dono: { nome: 'Ângelo Barreiros', documento: '', endereco: '', email: '' },

  // o total arrecadado vem do servidor (api/apoio.mjs)
  metas: [
    { v: 650, i: 'icone', t: 'Página na Steam', x: 'A taxa de US$ 100, mais imposto, para colocar o Varremundo na loja.' },
    { v: 1200, i: 'peixe', t: 'Pescaria', x: 'Varas, iscas e uma página de peixes no diário.' },
    { v: 2500, i: 'casa', t: 'Uma casa sua', x: 'Uma casa vazia da vila para reformar e decorar do seu jeito.' },
    { v: 5000, i: 'broto', t: 'Estações do ano', x: 'Outono, inverno, primavera, verão e uma festa junina na praça.' },
    { v: 10000, i: 'lua', t: 'A lua', x: 'Um segundo lugar para limpar, com pouca gravidade.' },
    { v: 15000, secreta: true }, // o que ela traz vem do servidor, fechado, e só abre quando a meta anterior for alcançada (api/apoio.mjs)
  ],
  // os valores são os mesmos de js/apoio.js, no jogo. vagas: quantas existem, contando os níveis acima
  niveis: [
    { v: 10, i: 'vassoura', peca: ['palha', 'Palha de ouro'], t: 'Vassoura', l: ['Seu nome nos créditos do jogo', 'Palha de ouro: uma trança de luz atrás dos seus passos, para quando você tiver o jogo completo'] },
    { v: 15, i: 'nave', t: 'Passagem', l: ['O jogo completo no dia do lançamento, baixado aqui no site', 'A chave da Steam também, se a meta da Steam for batida', 'Tudo da Vassoura'] },
    { v: 30, i: 'uniforme', peca: ['uniforme', 'Uniforme do Mutirão'], t: 'Uniforme', l: ['O Uniforme do Mutirão, de retalhos que acendem e chegam voando até você. Só quem apoiou antes do lançamento tem', 'Tudo da Passagem'] },
    { v: 60, i: 'placa', peca: ['estandarte', 'Estandarte do Mutirão'], t: 'Placa', l: ['Uma placa com o seu nome no Sítio da Vó Lia, no seu jogo', 'O Estandarte do Mutirão, que você leva nas costas e balança com o vento', 'Tudo do Uniforme'] },
    { v: 120, i: 'retrato', peca: ['coroa', 'Coroa de porcas'], t: 'Álbum', l: ['Uma foto sua com quem você quiser (ou do seu bicho), refeita com os modelos do jogo e escondida em Vereda para todo mundo achar', 'Uma segunda cópia do jogo, para dar de presente', 'A Coroa de porcas: elas giram no ar e soltam faísca em volta da sua cabeça', 'Tudo da Placa'], conversa: 'A foto' },
    { v: 250, i: 'vizinha', peca: ['zelador', 'Traje da Zeladoria'], t: 'Vizinhança', l: ['Um morador criado com você: aparência, nome e o que ele conta para quem passa', 'O Traje da Zeladoria, com uma agulha de ouro que borda o chão quando você para', 'Tudo do Álbum'], vagas: 10, conversa: 'A foto e o morador' },
    { v: 500, i: 'gruta', t: 'Caverna', l: ['Uma caverna com um segredo pensado por você, para as pessoas acharem', 'Tudo da Vizinhança'], vagas: 5, conversa: 'A foto, o morador e a caverna' },
    { v: 1000, i: 'mapa', t: 'Lugar no mapa', l: ['Um lugar de Vereda com o nome que você escolher e uma lembrança contada pela Vó Lia', 'Tudo da Caverna'], vagas: 2, conversa: 'O lugar, a caverna, o morador e a foto' },
  ],
};
