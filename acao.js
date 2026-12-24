/* Eventos de ação no meio da partida. Só dados e textos; as regras de movimento ficam em jogo.js.
   ef = [reputação, autoridade, integridade, saúde mental] */
const ACOES = {
  furia: {
    titulo: 'Ele não gostou', dur: 13, aviso: 'Fuja', som: 'vaia',
    chamada: '{quem} largou a bola, a chuteira e a educação. Está vindo na sua direção, e não é para conversar.',
    dica: 'Corra! Quando ele parar e aparecer um "!", vem carrinho: mude de lado. O apito assusta por um instante.',
    ganhou: { ef: [3, 7, 0, 1], texto: '{quem} cansou, dobrou os joelhos e pediu água. Você oferece. Ele aceita, constrangido.', manchete: 'Árbitro corre 400 metros e bate recorde do bairro', post: ['@atletismo_da_vila', 'Alguém contrata esse homem para o revezamento.'] },
    perdeu: { ef: [-3, -7, 0, -9], texto: '{quem} alcançou você e gritou por quarenta segundos a três centímetros do seu nariz. Tinha farelo de pastel.', manchete: 'Juiz é alcançado e ouve tudo de pertinho', post: ['@posto_de_saude', 'Perda auditiva leve e farelo no olho. Alta amanhã.'] }
  },
  chuva: {
    titulo: 'Chuva da arquibancada', dur: 14, aviso: 'Desvie', som: 'vaia',
    chamada: 'A arquibancada começou a se desfazer do que tinha na mão. Depois, do que tinha no pé.',
    dica: 'Olhe a sombra no chão: é ali que vai cair. Saia de cima dela. Se vier café, pegue.',
    ganhou: { ef: [4, 4, 0, 2], texto: 'Acabou a munição. Um senhor descalço pergunta se dá para jogar tudo de volta.', manchete: 'Árbitro desvia de 23 objetos e uma almofada', post: ['@dona_neide', 'Achei meu melão. Obrigada, professor.'] },
    perdeu: { ef: [-1, -5, 0, -11], texto: 'O último acertou em cheio. Você vê estrelas, e elas também estão reclamando.', manchete: 'Chinelo derruba autoridade máxima da partida', post: ['@pipoqueiro_oficial', 'Dessa vez não fui eu. Anotem.'] }
  },
  zidane: {
    titulo: 'Zidane levou o apito', dur: 12, aviso: 'Pegue o cachorro', som: 'latido',
    chamada: 'O caramelo voltou, pegou o apito do seu bolso com muita delicadeza e saiu em disparada. Sem apito, não há jogo.',
    dica: 'Agora é você quem corre atrás. Ele cansa de vez em quando: é a sua chance.',
    ganhou: { ef: [5, 3, 0, 6], texto: 'Você recupera o apito, babado e com marca de dente. Zidane deixa você fazer carinho.', manchete: 'Juiz recupera apito e ganha um amigo', post: ['@zidane_caramelo', 'au au'] },
    perdeu: { ef: [-3, -5, 0, 2], texto: 'Zidane enterrou o apito atrás do gol. Você termina o jogo assobiando com dois dedos.', manchete: 'Partida segue no assobio após furto canino', post: ['@zidane_caramelo', 'au (inocente)'] }
  },
  sombra: {
    titulo: 'O juiz titular', dur: 15, aviso: 'Não deixe encostar', som: 'choque',
    chamada: 'A luz caiu. A torcida sumiu. Do outro lado do campo, alguém com o seu uniforme começou a andar.',
    dica: 'Ele não corre, mas também não para, e vai ficando mais rápido. Pegue os celulares caídos: a luz o manda para longe.',
    ganhou: { ef: [1, 5, 0, 8], texto: 'A luz volta. Estão todos nos seus lugares, no mesmo lance, como se nada tivesse acontecido. Tem um segundo apito no seu bolso.', manchete: 'Queda de luz de um segundo não atrapalha o jogo', post: ['@companhia_de_luz', 'Não registramos nenhuma queda de energia.'] },
    perdeu: { ef: [0, -3, 0, -14], texto: 'Ele encosta no seu ombro. "Mais um minuto", diz. Você acorda no círculo central com o jogo correndo.', manchete: 'Árbitro cochila em pé por alguns segundos', post: ['@tiozao_do_alambrado', 'ele tava parado falando sozinho. deu dó'] }
  }
};
/* o que a torcida joga; café é brinde */
const ARREMESSOS = ['o.chinelo', 'o.chinelo', 'o.volei', 'o.murcha', 'i.tenis', 'i.livro', 'o.cesta', 'i.celular'];

/* Talentos da carreira: depois de cada jogo, escolha um entre três sorteados */
const TALENTOS = [
  { id: 'sangue', img: 'i.men', nome: 'Sangue frio', desc: 'Você perde 25% menos saúde mental.' },
  { id: 'pulmao', img: 'i.tenis', nome: 'Pulmão de vidraceiro', desc: 'Corre 12% mais rápido, sempre.' },
  { id: 'labia', img: 'V.festa', nome: 'Boa lábia', desc: 'Explicar a marcação na rodinha não cansa e ainda dá reputação.' },
  { id: 'aguia', img: 'i.oculos', nome: 'Olho de águia', desc: 'Fica mais fácil ter boa visão do lance.' },
  { id: 'fama', img: 'i.rep', nome: 'Nome na praça', desc: 'Ganha 15% mais reputação.' },
  { id: 'casca', img: 'B.para', nome: 'Casca grossa', desc: 'Aguenta um golpe a mais nos eventos de ação.' },
  { id: 'assobio', img: 'i.aut', nome: 'Assobio duplo', desc: 'Um apito a mais para assustar quem persegue você.' },
  { id: 'marmita', img: 'o.cesta', nome: 'Marmita pronta', desc: 'As contas da semana ficam R$ 40 mais baratas.' },
  { id: 'relogio', img: 'i.caderno', nome: 'Relógio interno', desc: 'Quatro segundos a mais em cada decisão.' },
  { id: 'reza', img: 'i.int', nome: 'Reza forte', desc: 'Uma vez na carreira, a saúde mental que chegar a zero volta para 25.' },
  { id: 'pacto', img: 'S.para', nome: 'Pacto com o titular', desc: 'Todos os ganhos aumentam 20%. Em troca, ele aparece com mais frequência.' }
];
