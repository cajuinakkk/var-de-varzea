/* Modo carreira: números, times, campeonatos, loja e recados. Só dados. */
/* Dificuldade: multiplicadores. tempo = relógio da decisão, visao = facilidade de enxergar,
   perda/ganho = efeito nos atributos, custo = contas da semana, bat = consultas a mais ou a menos no VAR,
   dica = se o medidor diz o que corrigir. A carreira guarda a dificuldade em que começou. */
const DIFICULDADES = {
  pelada: { nome: 'Pelada', desc: 'Mais tempo, visão generosa e um VAR extra. Errar dói menos.', tempo: 1.5, visao: 1.2, perda: .7, ganho: 1.08, custo: .75, bat: 1, dica: 1 },
  varzea: { nome: 'Várzea', desc: 'Do jeito que a liga mandou.', tempo: 1, visao: 1, perda: 1.08, ganho: .94, custo: 1, bat: 0, dica: 1 },
  classico: { nome: 'Clássico', desc: 'Relógio curto, um VAR a menos, contas mais caras. O medidor não diz o que há de errado com a sua posição.', tempo: .65, visao: .87, perda: 1.2, ganho: .92, custo: 1.2, bat: -1, dica: 0 }
};
const SEMANAS = 6, ALUGUEL = 110;
// camisa, calção, sombra, detalhe, cor do texto no placar. frio = joga como time A, quente = time B
const TIMES = {
  'Poeirão': ['#2f6be0', '#f7f4ea', '#1b3f9c', '#f7f4ea', '#fff'], 'Tijolinho': ['#7a3fb0', '#f7f4ea', '#55277f', '#ffcd2b', '#fff'],
  'Baixada': ['#ffcd2b', '#1c6b3c', '#c88f0c', '#1c6b3c', '#24130c'], 'Botecão': ['#f7f4ea', '#d9281e', '#cdbf9f', '#d9281e', '#24130c'],
  'Trilho': ['#1f9fa8', '#24130c', '#14707a', '#24130c', '#fff'], 'Ferrolho': ['#4a5a78', '#f7f4ea', '#303c54', '#ffcd2b', '#fff'],
  'Morro Alto': ['#f7f4ea', '#24130c', '#cdbf9f', '#24130c', '#24130c'], 'Canavial': ['#d9281e', '#24130c', '#8f150e', '#f7f4ea', '#fff'],
  'Intervila': ['#2f6be0', '#24130c', '#1b3f9c', '#24130c', '#fff'], 'Rodoviário': ['#7a3fb0', '#24130c', '#55277f', '#f7f4ea', '#fff'],
  'Usineiro': ['#d9281e', '#f7f4ea', '#8f150e', '#f7f4ea', '#fff'], 'Garimpo': ['#ffcd2b', '#24130c', '#c88f0c', '#24130c', '#24130c'],
  'Ultramar': ['#16306e', '#16306e', '#0c1d47', '#ffcd2b', '#fff'], 'Fronteira': ['#f7f4ea', '#f7f4ea', '#cdbf9f', '#d9281e', '#24130c']
};
const NIVEIS = [
  { nome: 'Torneio do Bairro', local: 'Terrão da Dona Neide', rep: 0, cache: 90, frio: ['Poeirão', 'Tijolinho'], quente: ['Baixada', 'Botecão'], texto: 'Paga em dinheiro vivo, parte dele em moeda.' },
  { nome: 'Campeonato Municipal', local: 'Campo da Prefeitura', rep: 40, cache: 170, frio: ['Trilho', 'Ferrolho'], quente: ['Morro Alto', 'Canavial'], texto: 'Tem grama em alguns lugares e vereador em todos.' },
  { nome: 'Estadual, Série C', local: 'Estádio Olavão', rep: 58, cache: 300, frio: ['Intervila', 'Rodoviário'], quente: ['Usineiro', 'Garimpo'], texto: 'Transmissão pelo rádio. Agora erram o seu nome ao vivo.' },
  { nome: 'Copa Internacional', local: 'Arena Atlântica', rep: 76, cache: 600, frio: ['Ultramar'], quente: ['Fronteira'], texto: 'O mundo inteiro assiste. O Cleitinho foi de ônibus.' }
];
const LOJA = [
  { id: 'cafe', nome: 'Noite de sono', preco: 50, desc: 'Celular desligado, porta trancada. Saúde mental +20.', sempre: 1 },
  { id: 'caderno', nome: 'Caderninho', preco: 60, desc: 'Anota sozinho os minutos de paralisação.' },
  { id: 'bateria', nome: 'Carregador portátil', preco: 90, desc: 'O VAR do Cleitinho ganha uma consulta por jogo.' },
  { id: 'tenis', nome: 'Chuteira usada', preco: 120, desc: 'Você corre bem mais rápido. Era de alguém.' },
  { id: 'apito', nome: 'Apito de metal', preco: 130, desc: 'Encarar a rodinha em silêncio sempre funciona.' },
  { id: 'oculos', nome: 'Óculos de farmácia', preco: 150, desc: 'Fica mais fácil conseguir boa visão.' },
  { id: 'livro', nome: 'Livro de regras', preco: 180, desc: 'Risca uma opção errada quando há três ou mais.' }
];
/* ef = [reputação, autoridade, integridade, saúde mental], din = reais */
const RECADOS = [
  { img: 'i.cafe', de: 'Mãe', texto: 'Filho, o remédio da pressão subiu de novo. São oitenta reais. Vi você no jornal do bairro, estava magro.', opcoes: [
    { rot: 'Mandar os R$ 80', din: -80, ef: [0, 0, 2, 12], resp: '"Deus te abençoe. Aquele pênalti não foi, viu?"' },
    { rot: 'Dizer que este mês não dá', ef: [0, 0, 0, -10], resp: '"Tudo bem, filho." O ponto final pesa uns quarenta quilos.' }] },
  { img: 'P.para', de: 'Presidente do clube', texto: 'Professor, apareceu um envelope com o seu nome. Quatrocentos reais. Não precisa fazer nada. Só lembrar de mim.', opcoes: [
    { rot: 'Ficar com o envelope', din: 400, ef: [0, -4, -24, -4], resp: 'Você conta o dinheiro duas vezes. Na segunda, a luz da rua pisca.' },
    { rot: 'Devolver', ef: [2, 2, 7, -2], resp: '"Que envelope?", ele responde, e manda uma foto da sua porta.' },
    { rot: 'Entregar para a liga', ef: [6, 0, 12, -10], resp: 'A liga agradece e pergunta se havia quatrocentos mesmo. Agora há duzentos.' }] },
  { img: 'T.mega', de: 'Rádio Várzea FM', texto: 'Queremos você ao vivo no "Apito Amigo". O assunto é livre, mas é sobre os seus erros.', opcoes: [
    { rot: 'Assumir os erros com humildade', ef: [6, -3, 2, -5], resp: 'Audiência recorde. Sua tia liga para o programa e discorda de você.' },
    { rot: 'Culpar o VAR', ef: [2, 3, -5, 2], resp: 'O Cleitinho ouviu. Ele não disse nada, só visualizou.' },
    { rot: 'Não ir', ef: [-3, 0, 0, 5], resp: 'Entrevistam sua cadeira vazia. Ela vai bem.' }] },
  { img: 'S.para', de: 'Número desconhecido', texto: '(áudio de 0:43) Respiração. Ao fundo, um apito. No fim, alguém diz o seu nome completo e o número do seu ônibus.', opcoes: [
    { rot: 'Bloquear', ef: [0, 0, 0, -4], resp: 'Bloqueado. O próximo áudio vem do seu próprio número.' },
    { rot: 'Responder "quem é?"', ef: [0, 2, 0, -9], resp: '"Você, na quinta-feira."' },
    { rot: 'Responder com um apito', ef: [0, 6, 0, 4], resp: 'Silêncio longo. Depois: "Respeito." Não ligam mais esta semana.' }] },
  { img: 'V.filma', de: 'Cleitinho do VAR', texto: 'Professor, a tela trincou e agora tudo parece impedimento. Me ajuda com R$ 70 no conserto?', opcoes: [
    { rot: 'Pagar o conserto', din: -70, ef: [0, 0, 1, 4], flag: 'cleitinho', resp: '"Top!!! Ganhou uma consulta a mais por jogo, cortesia da casa."' },
    { rot: 'Dizer para ele se virar', ef: [0, 0, 0, -3], resp: 'Ele passou fita adesiva. Todo mundo agora tem um bigode no replay.' }] },
  { img: 'A.para', de: 'Gabirú', texto: 'Professor!! Churrasco aqui em casa sábado. Vem o time todo. Meu primo Edmilson traz a picanha. Ninguém vai falar de futebol (vai sim).', opcoes: [
    { rot: 'Ir ao churrasco', ef: [-4, -5, -7, 14], resp: 'Você ri pela primeira vez em semanas. Tem foto. Tem muita foto.' },
    { rot: 'Recusar', ef: [2, 3, 3, -4], resp: 'Você janta pão com ovo do carro do ovo, ouvindo o pagode de longe.' }] },
  { img: 'o.pastel', de: 'Dona Neide', texto: 'Meu filho, o ajudante faltou. Vem fritar pastel comigo na feira? Pago R$ 90 e o que você conseguir comer.', opcoes: [
    { rot: 'Ir fritar pastel', din: 90, ef: [-3, -2, 0, 3], resp: 'Todo cliente pergunta se o recheio passou pelo VAR.' },
    { rot: 'Estudar a regra em casa', ef: [3, 4, 0, -4], resp: 'Você dorme em cima da Regra 11 e sonha em linha.' }] }
];
const CORREGEDORIA = { img: 'i.int', de: 'Corregedoria da liga', texto: 'Recebemos denúncias sobre a sua arbitragem, com fotos, planilhas e uma marmita. O senhor tem algo a declarar?', opcoes: [
  { rot: 'Contratar um advogado (R$ 200)', din: -200, ef: [0, 0, 8, -3], resp: 'O advogado é o mesmo do cachorro Zidane. Ele ganhou aquela.' },
  { rot: 'Contar tudo', ef: [-9, -3, 20, -4], resp: 'Você conta tudo. Eles pedem para contar menos, porque acabou a tinta.' },
  { rot: 'Dizer que a marmita não é sua', ef: [-3, 0, -9, -7], resp: 'Fazem exame na marmita. É sua.' }] };
