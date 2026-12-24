/* Lances novos e versões alternativas. Mesmo formato de lances.js.
   VARIANTES: a jogada começa igual, mas a verdade muda, para ninguém decorar o gabarito. */
const NOVOS = [
{
  min: 9, titulo: 'Recuo para o goleiro',
  chamada: 'Biluga aperta, olha para trás e resolve devolver o problema. O goleiro Paredão gosta muito de usar as mãos.',
  dur: 5, T: 4, ref: [22, 20], foco: ['goleiroa', 'biluga'], eixo: [1, .2],
  atores: [
    { id: 'biluga', time: 'A', k: [[0, 18, 16], [2.6, 12, 15.4, 'corre'], [5, 11.4, 15.4, 'para']] },
    { id: 'goleiroa', time: 'G', k: [[0, 1.2, 14, 'para'], [3, 2, 14, 'corre'], [4, 4, 14.2, 'mao'], [5, 4, 14.2, 'mao']] },
    { id: 'pivo', time: 'B', k: [[0, 24, 12], [4, 8.6, 11.6, 'corre'], [5, 7, 12, 'bracos']] }
  ],
  bola: [[0, 17, 16], [2.6, 11.2, 15.4], [4, 4.6, 14.3, .4], [5, 4.6, 14.3, .9]],
  visao: ['O goleiro está com a bola. Como ela chegou lá é um segredo entre os dois.',
    'Veio do Biluga, isso é certo. Se foi de propósito ou se ele só chuta assim, difícil dizer.',
    'Você viu: Biluga recuou com o pé, olhando para o goleiro, que agarrou como se fosse marmita.'],
  var: 'Recuou com o pé, professor. Até gritou "toma, Paredão". Tem áudio, mas aí gasta bateria.',
  cartao: null,
  verdade: 'Recuo proposital com o pé, goleiro pega com a mão: tiro livre indireto, sem cartão.',
  marcas: [
    { id: 'indireto', rot: 'Tiro livre indireto', certo: 1, alvo: 'Paredão', texto: 'Onze homens se enfiam em cima da linha do gol. A bola pega em todos.', manchete: 'Tiro indireto na pequena área vira foto de família', post: ['@regra_na_unha', 'ELE MARCOU RECUO. chorei no ônibus'] },
    { id: 'segue', rot: 'Segue o jogo', favor: 'A', alvo: 'Paredão', texto: 'Paredão abraça a bola e manda um joinha para você. O Baixada viu o joinha.', manchete: 'Goleiro usa as mãos em horário proibido', post: ['@baixada_ate_morrer', 'desde 1992 não pode. MIL NOVECENTOS E NOVENTA E DOIS'] },
    { id: 'penalti', rot: 'Pênalti', gol: 'B', favor: 'B', alvo: 'Paredão', texto: 'Mão do goleiro, na área do goleiro. O Baixada bate rápido, antes que você pense melhor.', manchete: 'Árbitro marca pênalti por goleiro ter sido goleiro', post: ['@poeirao_raiz', 'proibiram o goleiro. é oficial.'] }
  ]
},
{
  min: 15, titulo: 'Escanteio na confusão',
  chamada: 'Escanteio para o Poeirão. Na pequena área cabem seis pessoas. Tem catorze.',
  dur: 5, T: 4, ref: [25, 21], foco: ['gabiru', 'goleirob'], eixo: [1, .2],
  atores: [
    { id: 'gabiru', time: 'A', k: [[0, 35, 12], [3.4, 40.4, 13.4, 'corre'], [4, 41.6, 13.7, 'puxa'], [5, 42, 13.4, 'bracos']] },
    { id: 'goleirob', time: 'G', k: [[0, 43, 14, 'para'], [3.7, 42.9, 14, 'bracos'], [4.1, 43.4, 14.6, 'cai'], [5, 43.4, 14.8, 'cai']] },
    { id: 'marcao', time: 'B', k: [[0, 38, 9], [5, 40.6, 9.6, 'para']] }, { id: 'x1', time: 'A', k: [[0, 36, 8], [5, 39, 7.6, 'para']] }
  ],
  bola: [[0, 43.6, .5], [1, 43.6, .5], [2.6, 43, 7, 4.5], [4, 42.4, 13.6, 2], [4.5, 44.6, 13, .4], [5, 45.2, 13, 0]],
  visao: ['A bola entrou e alguém gritou. Podia ser alegria.', 'Gabirú subiu junto com o goleiro. Junto demais? Tinha cotovelo no caminho.',
    'Você viu: Gabirú empurrou o goleiro com as duas mãos antes de a bola chegar.'],
  var: 'O Gabirú empurrou, ó, duas mãos. Parecia que tava estacionando uma geladeira.',
  cartao: null,
  verdade: 'Empurrão no goleiro antes da bola: falta de ataque, gol anulado, sem cartão.',
  marcas: [
    { id: 'falta', rot: 'Falta no goleiro', certo: 1, alvo: 'Gabirú', texto: 'Gol anulado. O goleiro se levanta devagar, aproveitando cada segundo da fama.', manchete: 'Goleiro é empurrado e finalmente alguém repara nele', post: ['@uniao_dos_goleiros', 'Hoje é feriado para a categoria.'] },
    { id: 'gol', rot: 'Validar o gol', gol: 'A', favor: 'A', alvo: 'Cabeção', texto: 'Gol do Poeirão. O goleiro ainda está dentro da rede, pensando na vida.', manchete: 'Poeirão marca com bola e goleiro, os dois na rede', post: ['@baixada_ate_morrer', 'entrou a bola e entrou o goleiro. valeu dois?'] },
    { id: 'penalti', rot: 'Pênalti', gol: 'A', favor: 'A', alvo: 'Cabeção', texto: 'Ninguém entendeu, nem quem ganhou o pênalti. Converteram mesmo assim, por educação.', manchete: 'Goleiro cai, juiz pune goleiro', post: ['@regra_na_unha', 'fechei o livro. fui dormir.'] }
  ]
},
{
  min: 21, titulo: 'Disputa pelo alto',
  chamada: 'Chutão para cima. Marcão e o pivô brigaram no churrasco de ontem e agora vão subir na mesma bola.',
  dur: 5, T: 4, ref: [8, 21], foco: ['pivo', 'marcao'], eixo: [1, -.2],
  atores: [
    { id: 'pivo', time: 'B', k: [[0, 30, 17], [3.5, 25.2, 14.4, 'corre'], [4, 25, 14.2, 'mao'], [5, 25.6, 14, 'para']] },
    { id: 'marcao', time: 'A', k: [[0, 14, 12], [3.6, 22.4, 14.8, 'corre'], [4.05, 22.7, 14.8, 'bracos'], [4.3, 21.8, 15.2, 'cai'], [5, 21.6, 15.2, 'cai']] },
    { id: 'x1', time: 'B', k: [[0, 32, 10], [5, 29, 10]] }
  ],
  bola: [[0, 8, 14], [1.8, 16, 14, 8], [3.9, 23.6, 14.5, 2.4], [5, 21, 20, 0]],
  visao: ['Os dois subiram, um desceu. A matemática não ajuda.', 'Teve um braço alto. Se foi equilíbrio ou acerto de contas, faltou enxergar.',
    'Você viu: o pivô nem olhou para a bola. Olhou para o rosto do Marcão e mirou o cotovelo.'],
  var: 'Eita. Cotovelada na cara, professor. Nem bola tinha. Vou até salvar esse vídeo pro advogado.',
  cartao: 'vermelho',
  verdade: 'Cotovelada proposital, sem disputar a bola: falta e vermelho por conduta violenta. Atendimento: 1 minuto.',
  parada: 1,
  marcas: [
    { id: 'falta', rot: 'Falta', certo: 1, alvo: 'Pivô', texto: 'O pivô mostra o cotovelo como quem apresenta um parente distante.', manchete: 'Cotovelo é expulso; resto do corpo acompanha', post: ['@dente_do_marcao', 'Procura-se. Recompensa: um pastel.'] },
    { id: 'segue', rot: 'Segue o jogo', favor: 'B', alvo: 'Pivô', texto: 'O jogo segue com Marcão no chão contando os dentes. Dá um número novo a cada vez.', manchete: '"Lance normal", diz juiz sobre dente no gramado', post: ['@poeirao_raiz', 'o dente caiu do meu lado. vou devolver?'] },
    { id: 'simulacao', rot: 'Simulação', favor: 'B', alvo: 'Marcão', texto: 'Marcão ouve que está fingindo, com um olho só, porque o outro fechou.', manchete: 'Vítima é acusada de atuar bem demais', post: ['@cineclube_varzea', 'maquiagem impecável. espera, é real?'] }
  ]
},
{
  min: 36, titulo: 'O carro do ovo',
  chamada: 'O Poeirão troca passes no meio. Ao longe, um alto-falante se aproxima com calma e com trinta ovos.',
  dur: 4, T: 4, ref: [22, 21], evento: 1, parada: 2, som: 'vaia',
  atores: [
    { id: 'kombi', time: 'K', k: [[0, -6, 27], [4, 25, 25.5, 'corre']] },
    { id: 'x1', time: 'A', k: [[0, 18, 14], [4, 21, 13]] }, { id: 'x2', time: 'B', k: [[0, 26, 12], [4, 24, 14]] }
  ],
  bola: [[0, 18.8, 14], [4, 21.8, 13]],
  fala: '"OLHA O OVO, TRINTA OVO DEZ REAL." A Kombi estacionou na lateral, um pouco dentro do campo. Ninguém mais ouve o seu apito.',
  verdade: 'Agente externo atrapalhando: para o jogo até o carro sair e recomeça com bola ao chão. Paralisação: 2 minutos.',
  opcoes: [
    { rot: 'Parar até a Kombi sair', certo: 1, ef: [6, 5, 0, -2], texto: 'O motorista pede dois minutinhos para fechar três vendas. São dois minutinhos mesmo.', manchete: 'Carro do ovo para o jogo e vende tudo no meio-campo', post: ['@carro_do_ovo', 'Melhor ponto da cidade. Voltamos domingo.'] },
    { rot: 'Comprar os ovos para ele ir embora', ef: [2, -2, 0, 7], din: -10, parada: 1, texto: 'Você apita o resto do primeiro tempo com uma cartela debaixo do braço. Estranhamente, dá paz.', manchete: 'Árbitro compra trinta ovos e a tranquilidade', post: ['@tiozao_do_alambrado', 'único juiz que levou ovo pagando'] },
    { rot: 'Dar os avisos pelo alto-falante', ef: [4, -4, 0, 5], texto: 'Sua voz ecoa por seis bairros. Você marca lateral e alguém do outro lado do rio responde "beleza".', manchete: 'Lateral é marcado em seis bairros ao mesmo tempo', post: ['@dona_neide', 'Ouvi daqui de casa. Era nosso o lateral.'] },
    { rot: 'Ignorar e seguir', ef: [-6, -7, 0, -5], parada: 0, texto: 'O jogo segue. Você também apita, mas em silêncio, para fins práticos.', manchete: 'Árbitro é dublado por carro do ovo durante sete minutos', post: ['@memes_da_varzea', 'a cada falta: TRINTA OVO DEZ REAL kkkkk'] }
  ]
},
{
  min: 47, titulo: 'Conta errada',
  chamada: 'Volta do intervalo. O Baixada parece mais compacto, mais confiante e mais numeroso.',
  dur: 3.6, T: 3.6, ref: [22, 19], evento: 1, parada: 1,
  atores: [
    { id: 'x1', time: 'B', k: [[0, 28, 27], [3.6, 26, 17]] }, { id: 'x2', time: 'B', k: [[0, 29, 27], [3.6, 28, 14]] }, { id: 'x3', time: 'B', k: [[0, 30, 27], [3.6, 27, 11]] },
    { id: 'x4', time: 'B', k: [[0, 31, 27], [3.6, 30, 17]] }, { id: 'x5', time: 'B', k: [[0, 32, 27], [3.6, 31, 12]] }, { id: 'x6', time: 'B', k: [[0, 33, 27], [3.6, 30, 9]] }, { id: 'x7', time: 'B', k: [[0, 34, 27], [3.6, 33, 15]] },
    { id: 'valdir', time: 'T', k: [[0, 30, 29, 'para']] }
  ],
  bola: [[0, 22, 14]],
  fala: 'Você conta de novo, usando os dedos: o Baixada tem doze jogadores. Seu Valdir assobia olhando para uma nuvem.',
  verdade: 'Jogador a mais: para o jogo, tira o reserva a mais, dá amarelo por entrar sem autorização e recomeça com tiro livre direto. Paralisação: 1 minuto.',
  opcoes: [
    { rot: 'Tirar o décimo segundo com amarelo', certo: 1, ef: [7, 7, 0, 0], texto: 'O décimo segundo sai. Era um reserva, que também dirige a van. Jogava melhor que quatro titulares.', manchete: 'Juiz sabe contar até doze e surpreende o Baixada', post: ['@van_do_baixada', 'foi meu sonho por três minutos. valeu a pena'] },
    { rot: 'Deixar o Poeirão pôr mais um', ef: [-3, -4, 0, 4], texto: 'Fica doze contra doze. Depois treze contra treze. Você para isso quando entra uma avó.', manchete: 'Partida termina com vinte e sete em campo e uma avó', post: ['@memes_da_varzea', 'a dona Cida jogou MUITO'] },
    { rot: 'Expulsar um qualquer', ef: [-5, -6, 0, -4], texto: 'Você expulsa o goleiro. Sobram onze, nenhum deles goleiro.', manchete: 'Árbitro resolve conta e cria outra', post: ['@uniao_dos_goleiros', 'Era feriado. Era.'] },
    { rot: 'Fingir que não contou', ef: [-9, -8, -5, -3], parada: 0, gol: 'B', texto: 'O décimo segundo faz o gol, sozinho, porque ninguém estava marcando ele.', manchete: 'Gol do Baixada é de jogador que não existe', post: ['@poeirao_raiz', 'a súmula tem 11 nomes. o gol foi do 12.'] }
  ]
},
{
  min: 57, titulo: 'Entrou ou não entrou?',
  chamada: 'Gabirú prepara a bomba. A trave foi soldada pelo tio dele e a linha do gol foi pintada no olho.',
  dur: 5, T: 3.9, ref: [31, 22], foco: ['gabiru', 'goleirob'], modo: 'linha', dicaLinha: 'Para ver se a bola entrou, corra até a linha de fundo.',
  atores: [
    { id: 'gabiru', time: 'A', k: [[0, 28, 9], [2.8, 36, 11.4, 'corre'], [5, 37, 11.6, 'bracos']] },
    { id: 'goleirob', time: 'G', k: [[0, 43.2, 13.6, 'para'], [3.2, 43.4, 12.6, 'bracos'], [5, 43.6, 12.4, 'bracos']] },
    { id: 'tonhao', time: 'B', k: [[0, 34, 15], [5, 39.4, 16.6]] }
  ],
  bola: [[0, 28.8, 9], [2.8, 36.8, 11.4], [3.5, 43.9, 14.8, 2.7], [3.9, 43.9, 15, 0], [4.3, 42.6, 15.2, 1], [5, 41, 17, 0]],
  visao: ['A bola bateu na trave, no chão, no destino. A linha você não viu.', 'Quicou perto da linha. Perto de que lado é justamente a pergunta.',
    'Você estava na linha: a bola quicou em cima da cal. Não passou inteira.'],
  var: 'Professor, dei pausa: tá em cima da linha. Pra mim é gol, porque eu apostei. Mas tá em cima da linha.',
  cartao: null,
  verdade: 'A bola quicou em cima da linha. Só é gol quando ela passa inteira: segue o jogo.',
  marcas: [
    { id: 'segue', rot: 'Não entrou, segue', certo: 1, alvo: 'Gabirú', texto: 'Gabirú comemora sozinho por oito segundos, até olhar para trás.', manchete: 'Juiz enxerga linha que o próprio pintor não enxergou', post: ['@tio_da_solda', 'a trave tá firme. mais ou menos.'] },
    { id: 'gol', rot: 'Foi gol', gol: 'A', favor: 'A', alvo: 'Cabeção', texto: 'Gol do Poeirão. O goleiro mostra a marca da bola na cal, com os dois dedos.', manchete: 'Gol "quase" é aprovado por arredondamento', post: ['@baixada_ate_morrer', 'se em cima da linha vale, meu boleto de ontem também'] }
  ]
},
{
  min: 62, titulo: 'O homem na lateral',
  chamada: 'Jogo morno. A torcida ficou quieta de repente, e não foi por sua causa.',
  dur: 4.2, T: 4.2, ref: [20, 17], evento: 1, parada: 1, som: 'choque',
  atores: [
    { id: 'titular', time: 'S', k: [[0, 30, 28.6, 'para'], [4.2, 27, 21, 'para']], segue: 1 },
    { id: 'x1', time: 'A', k: [[0, 16, 12, 'para']] }, { id: 'x2', time: 'B', k: [[0, 30, 10, 'para']] }
  ],
  bola: [[0, 22, 14]],
  fala: 'Tem um homem com o seu uniforme parado dentro do campo. É o juiz titular, o que sumiu na quinta-feira. Ele aponta para o seu relógio.',
  verdade: 'Pessoa não autorizada em campo: para o jogo e pede a retirada, seja quem for. Paralisação: 1 minuto.',
  opcoes: [
    { rot: 'Parar e pedir que ele saia', certo: 1, ef: [4, 6, 2, -4], texto: 'Você apita. Ele apita junto, no mesmo tom. Quando a poeira baixa, só tem o apito dele no chão.', manchete: 'Invasor é retirado; ninguém lembra de ter retirado', post: ['@liga_municipal', 'O titular continua de atestado. Não comentamos mais nada.'] },
    { rot: 'Perguntar o que ele quer', ef: [0, -2, 0, -12], texto: '"Eles sempre pedem mais um minuto", ele diz. Você pisca. Está falando com a bandeira de escanteio.', manchete: 'Árbitro conversa com bandeira de escanteio e perde a discussão', post: ['@dona_neide', 'Dei uma água com açúcar pra ele. Pros dois.'] },
    { rot: 'Oferecer o apito a ele', ef: [-6, -8, 0, 8], texto: 'Ele sorri, balança a cabeça e aponta de volta para você. Por algum motivo, isso alivia.', manchete: 'Juiz tenta devolver emprego no meio do expediente', post: ['@tiozao_do_alambrado', 'não tinha ninguém ali não, gente. tinha?'] },
    { rot: 'Fingir que não viu', ef: [-2, -4, 0, -8], parada: 0, texto: 'Você segue o jogo. Ele também, sempre três passos atrás. Ninguém passa a bola perto dele.', manchete: 'Partida tem dois juízes, segundo quem não quis se identificar', post: ['@poeirao_raiz', 'contei 23 em campo. não vou contar de novo'] }
  ]
},
{
  min: 72, titulo: 'Falta com sobra',
  chamada: 'O Baixada pressiona. O ala corre na frente, o pivô vem livre do lado. Biluga já escolheu a canela.',
  dur: 5, T: 3.6, ref: [30, 22], foco: ['ala', 'biluga'], eixo: [1, 0],
  atores: [
    { id: 'ala', time: 'B', k: [[0, 34, 10], [3.6, 19, 11, 'corre'], [3.9, 17.6, 11, 'cai'], [5, 17.2, 11, 'cai']] },
    { id: 'biluga', time: 'A', k: [[0, 14, 7], [3.2, 16.8, 9.6, 'corre'], [3.6, 17.4, 9.8, 'carrinho'], [5, 17.6, 9.4, 'carrinho']] },
    { id: 'pivo', time: 'B', k: [[0, 35, 17], [3.6, 17, 16, 'corre'], [5, 9.6, 15, 'corre']] }
  ],
  bola: [[0, 33.2, 10], [3.4, 18.8, 11.2], [4, 16.4, 15.8], [5, 9, 15]],
  visao: ['Tem um homem no chão e outro correndo com a bola. Você não ligou um ao outro.', 'Foi falta, pelo barulho. E a bola sobrou para alguém, pelo grito.',
    'Você viu: falta de Biluga, mas a bola sobrou limpa para o pivô, sozinho na frente do gol.'],
  var: 'Falta foi, professor, mas olha o pivô livre ali! Se parar agora, eu mesmo desço aí.',
  cartao: null,
  verdade: 'Houve falta, mas a bola sobrou para o pivô livre: lei da vantagem.',
  marcas: [
    { id: 'vantagem', rot: 'Dar vantagem', certo: 1, gol: 'B', alvo: 'Biluga', texto: 'Você abre os braços e deixa correr. Gol do Baixada. Por um segundo, parece futebol.', manchete: 'Juiz não apita e recebe os primeiros aplausos da vida', post: ['@regra_na_unha', 'VANTAGEM. emoldura esse homem'] },
    { id: 'falta', rot: 'Falta', meio: 1, favor: 'A', alvo: 'Biluga', texto: 'Falta correta, hora errada. O pivô chuta a bola no gol mesmo assim, só para você ver.', manchete: 'Apito salva Poeirão na cara do gol', post: ['@baixada_ate_morrer', 'ele parou o NOSSO ataque pra nos ajudar'] },
    { id: 'simulacao', rot: 'Simulação', favor: 'A', alvo: 'o ala', texto: 'O ala mostra a canela. Dá para ler a marca da chuteira.', manchete: 'Canela com logotipo não convence árbitro', post: ['@costureira_da_vila', 'Canela eu não conserto.'] }
  ]
},
{
  min: 84, titulo: 'Paredão e o tempo',
  chamada: 'O goleiro do Poeirão agarrou a bola e está fazendo amizade com ela.',
  dur: 4, T: 4, ref: [13, 18], evento: 1, parada: 1, som: 'vaia',
  atores: [
    { id: 'goleiroa', time: 'G', k: [[0, 3, 14, 'mao'], [4, 5, 14.6, 'mao']] },
    { id: 'pivo', time: 'B', k: [[0, 14, 11], [4, 8.6, 12, 'bracos']] }, { id: 'x1', time: 'B', k: [[0, 16, 16], [4, 10, 16.4, 'bracos']] }
  ],
  bola: [[0, 3.6, 14, .9], [4, 5.6, 14.6, .9]],
  fala: 'Paredão segura a bola há quarenta segundos. Já amarrou uma chuteira, depois a outra, e agora está desamarrando a primeira.',
  verdade: 'Goleiro com a bola nas mãos por mais de 8 segundos: escanteio para o adversário, pela regra de 2025. Paralisação: 1 minuto.',
  opcoes: [
    { rot: 'Escanteio para o Baixada', certo: 1, ef: [8, 5, 0, 0], texto: 'Silêncio. Alguém abre o livro de regras. Silêncio maior. Está lá.', manchete: 'Juiz aplica regra nova e meio bairro acha que ele inventou', post: ['@regra_na_unha', 'ele LEU a atualização. eu sou fã.'] },
    { rot: 'Pedir para ele soltar logo', ef: [-3, -5, 0, -2], texto: '"Já vai, professor." Não vai.', manchete: 'Goleiro promete soltar bola até o fim do mês', post: ['@baixada_ate_morrer', 'meu filho nasceu, cresceu e ele não soltou'] },
    { rot: 'Vermelho direto', ef: [-7, -3, 0, -5], texto: 'Paredão sai devagar, claro. Leva mais dois minutos para atravessar o campo.', manchete: 'Expulso por cera, goleiro faz cera para sair', post: ['@uniao_dos_goleiros', 'Assembleia extraordinária hoje, 20h.'] },
    { rot: 'Contar até oito em voz alta', ef: [1, 2, 0, 3], texto: 'A torcida conta junto. No sete ele solta. Todo mundo comemora como se fosse ano-novo.', manchete: 'Contagem regressiva reúne torcidas rivais', post: ['@memes_da_varzea', 'FELIZ 85 MINUTOS'] }
  ]
}
];

/* índice em LANCES ou NOVOS (via titulo) → o que muda na versão alternativa */
const VARIANTES = {
  'Carrinho no meio-campo': {
    atores: [
      { id: 'juninho', time: 'A', k: [[0, 12, 13], [4.1, 27, 14, 'corre'], [4.5, 28.6, 14.4, 'cai'], [5, 29, 14.4, 'cai']] },
      { id: 'tonhao', time: 'B', k: [[0, 33, 10], [3.3, 29.6, 13, 'corre'], [3.7, 28.6, 13.2, 'carrinho'], [5, 28, 12.6, 'carrinho']] },
      { id: 'x1', time: 'B', k: [[0, 24, 20], [4, 25, 17.6], [5, 25.5, 17.3, 'para']] }],
    bola: [[0, 12.8, 13], [3.7, 26.8, 13.9], [4.1, 28.6, 17], [5, 31, 22]],
    visao: ['Você viu poeira. Muita poeira. E ouviu um grito em dó maior.', 'Teve carrinho e teve queda. A bola saiu para um lado estranho, o que pode dizer alguma coisa.',
      'Você viu tudo: Tonhão tirou a bola limpa, primeiro e só ela. Juninho tropeçou depois, na própria pressa.'],
    var: 'Professor, por incrível que pareça... foi na bola. O Tonhão. Na bola. Vou mandar no grupo.',
    cartao: null, verdade: 'Desarme limpo: Tonhão tocou só na bola e a queda veio depois. Segue o jogo.',
    marcas: [
      { id: 'falta', rot: 'Falta', favor: 'A', alvo: 'Tonhão', texto: 'O primeiro carrinho limpo da vida do Tonhão, e você marcou falta. Ele chora de verdade.', manchete: 'Zagueiro acerta a bola pela primeira vez e é punido', post: ['@tonhao_reboco', 'eu treinei esse carrinho a semana toda'] },
      { id: 'segue', rot: 'Segue o jogo', certo: 1, alvo: 'Tonhão', texto: 'Tonhão olha para você, emocionado. Ninguém nunca tinha acreditado nele.', manchete: 'Tonhão acerta a bola; juiz confirma, ciência investiga', post: ['@tonhao_reboco', 'mãe, foi na bola'] }]
  },
  'Queda na área': {
    atores: [
      { id: 'juninho', time: 'A', k: [[0, 23, 7], [4.1, 38, 12.2, 'corre'], [4.35, 39.4, 12.6, 'cai'], [5, 39.8, 12.8, 'cai']] },
      { id: 'marcao', time: 'B', k: [[0, 35, 6], [3.7, 38.6, 10.4, 'corre'], [4.1, 39, 11, 'carrinho'], [5, 38.8, 10.8, 'carrinho']] },
      { id: 'x1', time: 'B', k: [[0, 30, 9], [4.1, 35.2, 15.5], [5, 35.6, 15.6, 'para']] },
      { id: 'x2', time: 'A', k: [[0, 24, 18], [4.1, 34, 18.5], [5, 34.5, 18.5, 'bracos']] }],
    visao: ['Alguém caiu. A torcida gritou. É tudo o que você tem.', 'As pernas estavam próximas. Vindo do Juninho pode ser teatro, mas o Marcão estava no chão.',
      'Você viu: Marcão deu o bote, errou a bola e acertou o pé de apoio. Desta vez o ator se machucou de verdade.'],
    var: 'Professor, dessa vez pegou mesmo! O menino que mentia lobo, sabe? Então. O lobo veio.',
    cartao: 'amarelo', verdade: 'Marcão errou a bola e derrubou Juninho em chance clara, mas disputando o lance: pênalti com amarelo.',
    marcas: [
      { id: 'simulacao', rot: 'Simulação', favor: 'B', alvo: 'Juninho Flecha', texto: 'Juninho mostra o tornozelo, a testemunha e um laudo. Ninguém nunca vai acreditar nele.', manchete: 'Ator se machuca em cena e plateia aplaude', post: ['@mae_do_juninho', 'Dessa vez era VERDADE, seu juiz.'] },
      { id: 'penalti', rot: 'Pênalti', certo: 1, gol: 'A', alvo: 'Marcão', texto: 'Juninho converte mancando. Marcão pede desculpa, o que assusta todo mundo.', manchete: 'Pênalti em Juninho é real; cartório reconhece firma', post: ['@cineclube_varzea', 'baseado em fatos reais. nota 9'] },
      { id: 'segue', rot: 'Segue o jogo', favor: 'B', alvo: 'Marcão', texto: 'O jogo segue. Juninho sai de maca e, por hábito, faz uma reverência.', manchete: 'Juiz não cai na conversa nem na verdade', post: ['@poeirao_raiz', 'o cara tá de MACA'] }]
  },
  'Lançamento nas costas da zaga': {
    chamada: 'Bola longa do Poeirão. O bandeirinha Edmilson é primo do atacante Gabirú e ninguém sabe como anda o clima na família.',
    atores: [
      { id: 'gabiru', time: 'A', k: [[0, 24, 11], [3, 30.8, 11.5, 'corre'], [5, 41, 13, 'corre'], [5.2, 41.5, 13, 'bracos']] },
      { id: 'marcao', time: 'B', k: [[0, 28, 16], [3, 32, 15.5], [5.2, 38, 14.5]] },
      { id: 'tonhao', time: 'B', k: [[0, 27, 8], [3, 30.6, 8.4], [5.2, 37, 10.5]] },
      { id: 'meia', time: 'A', k: [[0, 14, 14], [3, 19, 14], [5.2, 20, 14, 'para']] },
      { id: 'bandeira', time: 'L', k: [[0, 27, 29], [3, 30, 29, 'ergue'], [5.2, 30, 29, 'ergue']] }],
    visao: ['De onde você estava, todo mundo parecia na mesma linha. Inclusive a barraquinha.', 'Eles saíram quase juntos. Quase para que lado, você não sabe.',
      'Você estava na linha: Marcão dava condição, com um passo de sobra, na hora do passe.'],
    extra: 'Edmilson está com a bandeira levantada, com muita vontade. Ele e Gabirú brigaram no grupo da família.',
    var: 'Tava na mesma linha não, tava atrás! O Marcão dormiu. Essa bandeira aí é por causa da herança.',
    verdade: 'Posição legal: Marcão dava condição. Edmilson levantou a bandeira por causa de uma herança. Gol válido.',
    marcas: [
      { id: 'impedimento', rot: 'Impedimento', favor: 'B', alvo: 'Gabirú', texto: 'Gol legal anulado. Edmilson dobra a bandeira devagar, em paz com a família.', manchete: 'Herança decide impedimento na várzea', post: ['@gabiru_9', 'Edmilson, a casa da vó é de NÓS DOIS'] },
      { id: 'gol', rot: 'Validar o gol', certo: 1, gol: 'A', alvo: 'Edmilson', texto: 'Gol do Poeirão. Edmilson continua com a bandeira levantada até o fim da tarde, por princípio.', manchete: 'Juiz contraria bandeirinha e entra no inventário', post: ['@edmilson_bandeira', 'Levantei e levanto de novo. No juízo.'] }]
  },
  'Bola no braço': {
    atores: [
      { id: 'ala', time: 'B', k: [[0, 20, 24], [3, 9, 22.4, 'corre'], [5, 8.4, 22, 'para']] },
      { id: 'biluga', time: 'A', k: [[0, 12, 12], [3.4, 7, 16.4, 'corre'], [3.7, 6.8, 16.8, 'para'], [5, 6.8, 16.8, 'para']] },
      { id: 'pivo', time: 'B', k: [[0, 20, 13], [4, 7.6, 12.4], [5, 7.4, 12.6, 'bracos']] },
      { id: 'x1', time: 'A', k: [[0, 14, 10], [4, 10.4, 14], [5, 10.4, 14.2, 'para']] }],
    visao: ['A bola mudou de ideia no meio do caminho. Por quê? Mistério.', 'Bateu no braço. Ou no ombro. Ou naquela região que a regra muda todo ano.',
      'Você viu: bateu no braço, mas ele estava colado no corpo. Biluga nem teve tempo de saber que tinha braço.'],
    var: 'Bateu no braço, mas tá coladinho, ó. Parece um pinguim. Pinguim pode, né?',
    verdade: 'Braço colado ao corpo, em posição natural, sem ampliar o corpo: segue o jogo.',
    marcas: [
      { id: 'penalti', rot: 'Pênalti', gol: 'B', favor: 'B', alvo: 'Biluga', texto: 'O Baixada converte. Biluga pergunta onde deveria guardar o braço da próxima vez.', manchete: 'Lateral é punido por ter vindo com os dois braços', post: ['@biluga_lateral', 'domingo eu venho enrolado em papel filme'] },
      { id: 'segue', rot: 'Segue o jogo', certo: 1, alvo: 'Biluga', texto: 'Metade do campo grita "mão". Você segue firme e Biluga segue pinguim.', manchete: 'Braço colado é absolvido por unanimidade de um', post: ['@regra_na_unha', 'interpretação correta. preciso me sentar'] },
      { id: 'falta', rot: 'Falta fora da área', favor: 'B', alvo: 'Biluga', texto: 'Não foi mão e não foi fora. Você errou duas vezes com um sopro só.', manchete: 'Juiz bate recorde de erros por apito', post: ['@baixada_ate_morrer', 'nem a gente entendeu e era a nosso favor'] }]
  },
  'O último homem': {
    titulo: 'Contra-ataque perigoso', chamada: 'O pivô do Baixada dispara para o gol. Zé Muralha vem atrás e não pretende usar os pés. Conte os zagueiros.',
    atores: [
      { id: 'pivo', time: 'B', k: [[0, 27, 15], [4, 10.6, 14.4, 'corre'], [4.3, 8, 14.2, 'cai'], [5, 7.2, 14.2, 'cai']] },
      { id: 'muralha', time: 'A', k: [[0, 24, 11], [3.4, 12.6, 13.9, 'corre'], [4, 11.8, 14.2, 'puxa'], [5, 10.6, 14.6, 'bracos']] },
      { id: 'x1', time: 'A', k: [[0, 14, 17], [4, 6.4, 13.4], [5, 6, 13.4, 'para']] }, { id: 'x2', time: 'A', k: [[0, 13, 12], [4, 6.6, 16.6], [5, 6.4, 16.4, 'para']] }],
    visao: ['Um corpo caído dentro da área. De como foi parar lá, você tem apenas teorias.', 'Houve um puxão, a camisa esticou. Se tinha mais zagueiro na cobertura, você não juraria.',
      'Você viu: o puxão foi fora da área e ainda havia dois zagueiros na cobertura. Cortou um bom ataque, não um gol certo.'],
    var: 'O puxão foi fora da área, professor. E tinha dois na sobra, ó: um deles tava até amarrando a chuteira.',
    cartao: 'amarelo', verdade: 'Puxão fora da área com dois zagueiros na cobertura: falta com amarelo. Vermelho só em chance clara. Atendimento: 1 minuto.',
  }
};
