/* Os 10 lances do protótipo.
   Respostas de todos os lances conferidas com as Regras do Jogo da IFAB, edição 2026/27 (theifab.com/laws/latest).
   Campo: x vai de 0 a 44 (gol do Poeirão em x=0, gol do Baixada em x=44), y de 0 a 28.
   Time A = Unidos do Poeirão (azul, ataca para x=44). Time B = Real Baixada (amarelo, ataca para x=0).
   atores: k = [segundo, x, y, pose]. Poses: corre, para, cai, carrinho, mao, bracos, puxa.
   T = instante do lance decisivo. eixo = direção da jogada; quem olha de lado enxerga melhor.
   ef = [reputação, autoridade, integridade, saúde mental]. parada = minutos perdidos (contam no acréscimo). */
const LANCES = [
{
  min: 4, titulo: 'Carrinho no meio-campo',
  chamada: 'Juninho Flecha arranca pelo meio. Tonhão, zagueiro e pedreiro, vem na cobertura com a delicadeza de sempre.',
  dur: 5, T: 4.1, ref: [12, 21], foco: ['juninho', 'tonhao'], eixo: [1, .1],
  atores: [
    { id: 'juninho', time: 'A', k: [[0, 12, 13], [4.1, 27, 14, 'corre'], [4.3, 28.5, 14.2, 'cai'], [5, 29, 14.2, 'cai']] },
    { id: 'tonhao', time: 'B', k: [[0, 33, 10], [3.6, 29.6, 13.6, 'corre'], [4.1, 27.8, 14, 'carrinho'], [5, 26.6, 14.4, 'carrinho']] },
    { id: 'x1', time: 'B', k: [[0, 24, 20], [4, 25, 17.6], [5, 25.5, 17.3, 'para']] }
  ],
  bola: [[0, 12.8, 13], [4, 27.6, 14], [5, 33, 11]],
  visao: ['Você viu poeira. Muita poeira. E ouviu um grito em dó maior.',
    'Teve contato, isso teve. Se pegou bola antes, só Deus e a dona da barraquinha sabem.',
    'Você viu tudo: Tonhão chegou atrasado, passou longe da bola e levou o tornozelo do Juninho de lembrança.'],
  var: 'Aí, professor, filmei! Pegou o cara, ó. Sem nem olhar, mas não foi maldade não, o Tonhão é gente boa, rebocou lá em casa.',
  cartao: 'amarelo',
  verdade: 'Entrada temerária: Tonhão chegou atrasado, sem ligar para o perigo, e não tocou na bola. Falta com amarelo.',
  marcas: [
    { id: 'falta', rot: 'Falta', certo: 1, alvo: 'Tonhão', texto: 'Tonhão levanta as mãos e jura pela laje que acabou de bater que foi na bola.', manchete: 'Juiz novo apita falta e sobrevive aos primeiros quatro minutos', post: ['@poeirao_raiz', 'o cara marcou uma falta que FOI falta. tô desconfiado'] },
    { id: 'segue', rot: 'Segue o jogo', favor: 'B', alvo: 'Tonhão', texto: 'O jogo segue. Juninho também, só que mancando.', manchete: '"Só vi poeira", diz árbitro após tornozelo mudar de CEP', post: ['@mae_do_juninho', 'Esse juiz vai ouvir de mim no portão.'] }
  ]
},
{
  min: 11, titulo: 'Queda na área',
  chamada: 'Juninho Flecha invade a área do Baixada. Ele fez curso de teatro no CRAS e todo mundo no bairro sabe disso.',
  dur: 5, T: 4.1, ref: [22, 17], foco: ['juninho', 'marcao'], eixo: [1, .35],
  atores: [
    { id: 'juninho', time: 'A', k: [[0, 23, 7], [4.1, 38, 12.2, 'corre'], [4.35, 38.7, 13, 'cai'], [5, 39, 13.2, 'cai']] },
    { id: 'marcao', time: 'B', k: [[0, 35, 6], [3.4, 39.8, 10.4, 'corre'], [4.1, 40.4, 10.9, 'para'], [5, 40.6, 11, 'bracos']] },
    { id: 'x1', time: 'B', k: [[0, 30, 9], [4.1, 35.2, 13], [5, 35.6, 13.2, 'para']] },
    { id: 'x2', time: 'A', k: [[0, 24, 18], [4.1, 34, 18.5], [5, 34.5, 18.5, 'bracos']] }
  ],
  bola: [[0, 23.8, 7.2], [4, 38.8, 12.4], [5, 42.5, 10.5]],
  visao: ['Alguém caiu. A torcida gritou. É tudo o que você tem.',
    'As pernas estavam próximas. Ele caiu com um certo talento, mas pode ter havido toque.',
    'Você viu um vão entre os dois em que passava uma Kombi. Juninho olhou para você antes de cair.'],
  var: 'Professor, dei zoom aqui e... a bateria caiu também. Ó, tem um palmo de distância entre os dois. Um palmo do Tonhão, que é palmo e meio.',
  cartao: 'amarelo',
  verdade: 'Não houve contato. Simulação se pune com amarelo e tiro livre indireto para a defesa.',
  marcas: [
    { id: 'simulacao', rot: 'Simulação', certo: 1, alvo: 'Juninho Flecha', texto: 'Juninho se levanta curado e pergunta se pelo menos convenceu.', manchete: 'Árbitro reprova atacante em teste de elenco', post: ['@cineclube_varzea', 'atuação sólida, faltou roteiro. nota 6'] },
    { id: 'penalti', rot: 'Pênalti', gol: 'A', favor: 'A', alvo: 'Marcão', texto: 'Juninho se levanta, beija a bola e converte. Marcão procura o próprio crime no gramado, que nem existe.', manchete: 'Pênalti "de vento" abre o placar e a crise', post: ['@baixada_ate_morrer', 'o vento agora joga no Poeirão com contrato e tudo'] },
    { id: 'segue', rot: 'Segue o jogo', meio: 1, alvo: 'Juninho Flecha', texto: 'Não foi nada mesmo. Mas sem marcar a simulação, Juninho já ensaia o segundo ato.', manchete: 'Juiz ignora queda; ator pede bis', post: ['@tiozao_do_alambrado', 'não deu pênalti mas também não deu bronca. morno.'] }
  ]
},
{
  min: 18, titulo: 'Parada para água',
  chamada: 'Pausa para hidratação. O presidente do Poeirão vem na sua direção com um sorriso e uma sacola grande demais.',
  dur: 3.6, T: 3.6, ref: [22, 23], evento: 1,
  atores: [
    { id: 'presidente', time: 'P', k: [[0, 34, 27], [3.2, 25.2, 22.6, 'corre'], [3.6, 25, 22.4, 'para']], segue: 1 },
    { id: 'x1', time: 'A', k: [[0, 14, 25, 'para']] }, { id: 'x2', time: 'A', k: [[0, 15.6, 26, 'para']] },
    { id: 'x3', time: 'B', k: [[0, 33, 25, 'para']] }, { id: 'x4', time: 'B', k: [[0, 34.5, 24.4, 'para']] }
  ],
  bola: [[0, 22, 14]],
  fala: 'Professor! Trouxe uma cesta básica pro senhor. Arroz, feijão, dois quilos de café. O café tá caro, né? Só peço carinho com o meu time.',
  verdade: 'O regulamento municipal não fala em café, mas suborno é suborno. O certo era recusar e relatar na súmula.',
  opcoes: [
    { rot: 'Recusar e relatar na súmula', certo: 1, ef: [6, 4, 12, -6], flag: 'relatou', texto: 'Você anota tudo, inclusive a marca do café. O sorriso dele some, a sacola fica.', manchete: 'Árbitro recusa cesta básica e agora ninguém sabe como tratá-lo', post: ['@liga_municipal', 'Estamos apurando. O café foi recolhido como prova e já acabou.'] },
    { rot: 'Recusar com educação', ef: [2, 0, 5, -2], texto: '"Imagina, professor, era só amizade." Ele pisca. Você queria não ter visto a piscada.', manchete: 'Presidente nega oferta que ninguém tinha denunciado', post: ['@fofoca_do_alambrado', 'vi uma sacola indo e voltando. só digo isso'] },
    { rot: 'Aceitar a cesta', din: 120, ef: [0, -5, -26, 3], flag: 'suborno', texto: 'O café é bom. A sacola pesa mais do que deveria. Agora ele espera a vitória do Poeirão.', manchete: 'Árbitro é visto com dois quilos de café e nenhuma explicação', post: ['@baixada_ate_morrer', 'alguém pergunta pro juiz quanto tá o quilo da consciência'] },
    { rot: 'Aceitar e dividir com os dois times', ef: [5, 3, -9, 4], texto: 'Tecnicamente ainda é suborno, só que agora é coletivo. Fazem café na beira do campo.', manchete: 'Suborno vira café comunitário; ética segue em análise', post: ['@tiozao_do_alambrado', 'melhor arbitragem que já tomei'] }
  ]
},
{
  min: 24, titulo: 'Lançamento nas costas da zaga',
  chamada: 'Bola longa do Poeirão. O bandeirinha Edmilson é primo do atacante Gabirú e hoje tem churrasco na casa dele.',
  dur: 5.2, T: 3, ref: [14, 9], foco: ['gabiru', 'marcao'], modo: 'linha',
  atores: [
    { id: 'gabiru', time: 'A', k: [[0, 25, 11], [3, 33.6, 11.5, 'corre'], [5, 41, 13, 'corre'], [5.2, 41.5, 13, 'bracos']] },
    { id: 'marcao', time: 'B', k: [[0, 28, 16], [3, 31.8, 15.5], [5.2, 38, 14.5]] },
    { id: 'tonhao', time: 'B', k: [[0, 27, 8], [3, 30.6, 8.4], [5.2, 37, 10.5]] },
    { id: 'meia', time: 'A', k: [[0, 14, 14], [3, 19, 14], [5.2, 20, 14, 'para']] },
    { id: 'bandeira', time: 'L', k: [[0, 27, 29], [3, 30, 29], [5.1, 36, 29, 'joia'], [5.2, 36, 29, 'joia']] }
  ],
  bola: [[0, 14.8, 14], [3, 19.8, 14, 0], [4, 30, 12.6, 4], [4.9, 40.5, 13, 0], [5.2, 45, 13.8]],
  visao: ['De onde você estava, todo mundo parecia na mesma linha. Inclusive a barraquinha.',
    'Ele parecia adiantado no passe. Ou o zagueiro estava atrasado. Filosoficamente, dá no mesmo.',
    'Você estava na linha: Gabirú tinha o corpo inteiro na frente do último zagueiro na hora do passe.'],
  extra: 'Edmilson está com a bandeira abaixada e o polegar levantado.',
  var: 'Filmei em pé, professor, mas dá pra ver: na hora do passe o Gabirú já tava lá na frente. Com todo respeito ao churrasco.',
  cartao: null,
  verdade: 'Impedimento de quase dois metros. Edmilson não levantou a bandeira porque levou a picanha.',
  marcas: [
    { id: 'impedimento', rot: 'Impedimento', certo: 1, alvo: 'Gabirú', texto: 'Gol anulado. Edmilson balança a cabeça como quem acabou de perder um convite.', manchete: 'Gol anulado, churrasco também', post: ['@edmilson_bandeira', 'Família em primeiro lugar. Regra em segundo. Terceiro no máximo.'] },
    { id: 'gol', rot: 'Validar o gol', gol: 'A', favor: 'A', alvo: 'Marcão', texto: 'Gol do Poeirão! Gabirú abraça primeiro o bandeirinha.', manchete: 'Bandeirinha comemora gol com volta olímpica', post: ['@baixada_ate_morrer', 'impedido de ser técnico, de ser honesto e de ser gol'] }
  ]
},
{
  min: 33, titulo: 'Contra-ataque com quatro patas',
  chamada: 'O Baixada sai em velocidade, três contra um. Tem alguma coisa caramelo se mexendo atrás do alambrado.',
  dur: 5, T: 4.2, ref: [30, 20], evento: 1, parada: 2, som: 'latido',
  atores: [
    { id: 'pivo', time: 'B', k: [[0, 31, 13], [4, 14, 13], [5, 12, 13.6, 'bracos']] },
    { id: 'ala', time: 'B', k: [[0, 30, 6], [5, 12, 8]] },
    { id: 'x1', time: 'A', k: [[0, 18, 17], [5, 9, 15]] },
    { id: 'cachorro', time: 'C', k: [[0, 6, 2], [4.2, 13, 12.6, 'bola'], [5, 18, 18, 'bola']] }
  ],
  bola: [[0, 30.2, 13], [4.1, 13.2, 13], [4.2, 13, 12.8], [5, 17.4, 17.6]],
  fala: 'Um vira-lata caramelo roubou a bola na cara do gol. A torcida grita o nome dele. Ele já tem nome: Zidane.',
  verdade: 'Interferência de agente externo: para o jogo e recomeça com bola ao chão. Paralisação: 2 minutos.',
  opcoes: [
    { rot: 'Parar e dar bola ao chão', certo: 1, ef: [8, 6, 0, 3], texto: 'Regra aplicada. Zidane sai de campo sob aplausos e com um espetinho.', manchete: 'Zidane, o cão, é eleito o melhor em campo', post: ['@zidane_caramelo', 'au'] },
    { rot: 'Deixar seguir', gol: 'B', ef: [-9, -6, 0, -5], texto: 'Zidane larga a bola no pé do pivô do Baixada, que agradece e marca. Assistência canina.', manchete: 'Gol do Baixada tem passe de cachorro; estatísticos em choque', post: ['@poeirao_raiz', 'o cachorro tava impedido também'] },
    { rot: 'Amarelo para o cachorro', poses: { cachorro: 'senta' }, ef: [4, -9, 0, 7], texto: 'Você mostra o cartão. Zidane senta. É o jogador mais disciplinado que você já advertiu.', manchete: 'Cartão para caramelo vira figurinha em 40 grupos', post: ['@memes_da_varzea', 'ELE SENTOU KKKKKK'] },
    { rot: 'Falta do cachorro', ef: [-3, -7, 0, 1], texto: 'Falta contra quem? Ninguém pergunta, porque ninguém entendeu.', manchete: 'Juiz marca falta de cachorro e confunde o próprio cachorro', post: ['@regra_na_unha', 'procurei no livro de regras. não tem. procurei de novo.'] }
  ]
},
{
  min: 41, titulo: 'Bola no braço',
  chamada: 'Cruzamento do Baixada para a área do Poeirão. O lateral Biluga marca com o corpo todo. Todo mesmo.',
  dur: 5, T: 4, ref: [26, 8], foco: ['biluga', 'ala'], eixo: [.3, 1],
  atores: [
    { id: 'ala', time: 'B', k: [[0, 20, 24], [3, 9, 22.4, 'corre'], [5, 8.4, 22, 'para']] },
    { id: 'biluga', time: 'A', k: [[0, 12, 12], [3.4, 7, 16.4, 'corre'], [3.7, 6.8, 16.8, 'mao'], [5, 6.8, 16.8, 'para']] },
    { id: 'pivo', time: 'B', k: [[0, 20, 13], [4, 7.6, 12.4], [5, 7.4, 12.6, 'bracos']] },
    { id: 'x1', time: 'A', k: [[0, 14, 10], [4, 10.4, 14], [5, 10.4, 14.2, 'para']] }
  ],
  bola: [[0, 19.4, 23.8], [3, 8.6, 22, 0], [3.5, 7.8, 19.4, 1.8], [4, 7, 17.2, 1.9], [4.5, 10, 20, .6], [5, 12, 22, 0]],
  visao: ['A bola mudou de ideia no meio do caminho. Por quê? Mistério.',
    'Bateu no braço. Ou no ombro. Ou naquela região que a regra muda todo ano.',
    'Você viu: a bola pegou no braço do Biluga, aberto como varal. Ele nem olhou, mas o braço estava lá.'],
  var: 'Tá tremido porque eu tava comendo pastel, mas ó o braço dele: aberto igual o Cristo Redentor.',
  cartao: null,
  verdade: 'Braço aberto, ampliando o corpo dentro da área: pênalti, mesmo sem intenção. Sem intenção e sem chance clara de gol, não tem cartão.',
  marcas: [
    { id: 'penalti', rot: 'Pênalti', certo: 1, gol: 'B', alvo: 'Biluga', texto: 'O Baixada converte. Biluga explica que o braço "já nasceu assim".', manchete: 'Braço de Biluga é marcado; dono alega que é só o jeito dele', post: ['@biluga_lateral', 'agora não pode mais ter braço no futebol moderno'] },
    { id: 'segue', rot: 'Segue o jogo', favor: 'A', alvo: 'Biluga', texto: 'O Baixada inteiro mostra o próprio braço para você, caso não conheça um.', manchete: 'Árbitro diz que braço é "conceito em aberto"', post: ['@baixada_ate_morrer', 'defesaça do lateral. pena que ele não é goleiro'] },
    { id: 'falta', rot: 'Falta fora da área', meio: 1, favor: 'A', alvo: 'Biluga', texto: 'Foi mão, mas dois metros dentro da área. Alguém apaga a cal com o pé para ajudar.', manchete: 'Área penal encolhe misteriosamente na várzea', post: ['@regra_na_unha', 'viu a mão, não viu a linha. evoluindo'] }
  ]
},
{
  min: 52, titulo: 'Seu Valdir, o técnico',
  chamada: 'Segundo tempo. O técnico do Baixada passou o intervalo inteiro lendo a regra em voz alta, só que a errada.',
  dur: 4, T: 4, ref: [24, 20], evento: 1, parada: 1, som: 'vaia',
  atores: [
    { id: 'valdir', time: 'T', k: [[0, 32, 29, 'chuta'], [1.5, 32, 29, 'corre'], [3.8, 28, 21.8, 'corre'], [4, 27.8, 21.4, 'bracos']], segue: 1 },
    { id: 'x1', time: 'B', k: [[0, 30, 17], [4, 27, 18.6]] }, { id: 'x2', time: 'B', k: [[0, 34, 20], [4, 28.4, 20.4]] }
  ],
  bola: [[0, 24, 14]],
  objetos: [{ img: 'o.isopor', x: 34, y: 29, de: 1.5 }],
  fala: 'Seu Valdir chutou o isopor, espalhou gelo por três metros entrou em campo e veio gritar na sua cara por um lance que ainda não aconteceu.',
  verdade: 'Entrar em campo para confrontar o árbitro é vermelho. Se tivesse só chutado o isopor na área técnica, seria amarelo. Paralisação: 1 minuto.',
  opcoes: [
    { rot: 'Amarelo para o técnico', ef: [-2, 1, 0, -2], texto: 'Pouco. Ele atravessou meio campo para gritar com você, e agora sabe que o passeio custa só um amarelo.', manchete: 'Técnico invade campo e paga tarifa promocional', post: ['@isopor_do_valdir', 'fui chutado por um preço muito baixo'] },
    { rot: 'Vermelho para o técnico', poses: { valdir: 'mega' }, certo: 1, ef: [5, 9, 0, 0], texto: 'Ele sai, sobe numa laje e passa a comandar o time com um megafone. Da laje, pode.', manchete: 'Expulso, técnico comanda time da laje da Dona Neide', post: ['@dona_neide', 'Ele tá aqui em cima. Já tomou dois cafés.'] },
    { rot: 'Conversar', ef: [3, -3, 0, -9], texto: 'Quarenta segundos de diálogo. Você sai sabendo a escalação do Baixada de 1987.', manchete: 'Árbitro ouve técnico até o fim e preocupa familiares', post: ['@tiozao_do_alambrado', 'ninguém nunca ouviu o Valdir até o fim. ninguém.'] },
    { rot: 'Fingir que não viu', ef: [-4, -10, 0, 2], texto: 'O gelo derrete. O problema, não. Agora o banco inteiro se levanta a cada lance.', manchete: 'Juiz ignora técnico, isopor e lei da física', post: ['@poeirao_raiz', 'se pode chutar isopor eu também quero'] }
  ]
},
{
  min: 66, titulo: 'O último homem',
  chamada: 'O pivô do Baixada dispara sozinho para o gol. Só o Zé Muralha pode alcançar, e ele não pretende usar os pés.',
  dur: 5, T: 4, ref: [31, 7], foco: ['pivo', 'muralha'], eixo: [1, 0], parada: 1,
  atores: [
    { id: 'pivo', time: 'B', k: [[0, 27, 15], [4, 10.6, 14.4, 'corre'], [4.3, 8, 14.2, 'cai'], [5, 7.2, 14.2, 'cai']] },
    { id: 'muralha', time: 'A', k: [[0, 24, 11], [3.4, 12.6, 13.9, 'corre'], [4, 11.8, 14.2, 'puxa'], [5, 10.6, 14.6, 'bracos']] },
    { id: 'x1', time: 'A', k: [[0, 34, 18], [5, 20, 16.6]] }
  ],
  bola: [[0, 26, 15], [4, 9.6, 14.3], [5, 3, 13]],
  visao: ['Um corpo caído dentro da área. De como foi parar lá, você tem apenas teorias.',
    'Houve um puxão, a camisa esticou. Se foi antes ou depois da linha, você não juraria.',
    'Você viu: o puxão foi fora da área, o pivô caiu dentro. Era chance clara e não tinha mais ninguém.'],
  var: 'Professor, a camisa do cara esticou que virou vestido. O puxão foi antes da linha, ó. Depois ele foi rolando. Era o último homem!',
  cartao: 'vermelho',
  verdade: 'Puxão fora da área, em chance clara de gol, sem disputar a bola: falta e vermelho. Atendimento: 1 minuto.',
  marcas: [
    { id: 'falta', rot: 'Falta fora da área', certo: 1, alvo: 'Zé Muralha', texto: 'Zé Muralha devolve um pedaço da camisa. A cobrança bate na trave e no carro do padre.', manchete: 'Camisa rasgada vira prova e pano de chão', post: ['@ze_muralha', 'segurei pra ele não cair. caiu. a culpa é minha?'] },
    { id: 'penalti', rot: 'Pênalti', gol: 'B', favor: 'B', alvo: 'Zé Muralha', texto: 'O Baixada converte. O Poeirão aponta para o risco de cal como quem mostra um parente.', manchete: 'Pênalti fora da área inaugura nova geometria', post: ['@poeirao_raiz', 'dois metros fora. DOIS. medi com o cachorro'] },
    { id: 'segue', rot: 'Segue o jogo', favor: 'A', alvo: 'Zé Muralha', texto: 'O pivô continua no chão. A camisa dele, em dois lugares diferentes.', manchete: 'Juiz não vê puxão, camisa nem último homem', post: ['@costureira_da_vila', 'Conserto camisas. Hoje já chegaram três. Obrigada, professor.'] }
  ]
},
{
  min: 78, titulo: 'Pênalti no apagão',
  chamada: 'Pênalti indiscutível para o Poeirão. Gabirú na bola. O refletor do poste três faz um barulho que você não gosta.',
  dur: 4, T: 2.9, ref: [35, 19], evento: 1, parada: 4, apagao: 1, som: 'choque',
  atores: [
    { id: 'gabiru', time: 'A', k: [[0, 31, 13], [1.6, 31, 13, 'para'], [2.9, 37, 14, 'corre'], [4, 38, 14, 'para']] },
    { id: 'goleirob', time: 'G', k: [[0, 43.6, 14, 'para'], [2.9, 43.6, 14, 'bracos'], [4, 43.4, 12, 'cai']] },
    { id: 'x1', time: 'B', k: [[0, 31, 8, 'para']] }, { id: 'x2', time: 'A', k: [[0, 31, 20, 'para']] }
  ],
  bola: [[0, 37.6, 14], [2.9, 37.6, 14], [3.4, 43, 14.6, .8], [4, 45, 15]],
  fala: 'A luz acabou no exato instante do chute. No escuro, metade do bairro grita gol. A outra metade grita o seu nome completo.',
  verdade: 'Sem luz, o árbitro para o jogo. O livro não detalha este caso; repetir segue o que ele manda quando a bola estoura no meio da cobrança. Paralisação: 4 minutos.',
  opcoes: [
    { rot: 'Esperar a luz e repetir', certo: 1, gol: 'A', ef: [8, 6, 0, -5], texto: 'Quatro minutos no escuro ouvindo sussurros. A luz volta, Gabirú repete e marca. Alguém trocou sua garrafa de lugar.', manchete: 'Luz volta, pênalti repete, sanidade não', post: ['@companhia_de_luz', 'Foi um gato. Literalmente e no outro sentido.'] },
    { rot: 'Validar o gol no grito', gol: 'A', favor: 'A', ef: [-9, -6, -7, -3], parada: 1, texto: 'Você confirma um gol que ninguém viu. Quando a luz volta, a bola está em cima de uma laje.', manchete: 'Gol fantasma é confirmado por aclamação', post: ['@baixada_ate_morrer', 'a bola tá na LAJE, professor. NA LAJE.'] },
    { rot: 'Repetir com a lanterna do VAR', bateria: 1, gol: 'A', ef: [6, -2, 0, 5], parada: 2, texto: 'O celular ilumina meio gol. Gabirú escolhe a metade certa. Irregular, mas bonito. A bateria sentiu.', manchete: 'Pênalti à luz de celular emociona e gasta 1% da bateria', post: ['@cleitinho_do_var', 'fui VAR e fui refletor. cobro por fora'] },
    { rot: 'Encerrar o pênalti e seguir', favor: 'B', ef: [-7, -8, 0, -4], parada: 2, texto: 'Você anula a cobrança por "motivo de breu". O Poeirão inteiro acende a lanterna na sua cara.', manchete: '"Motivo de breu" entra para o vocabulário jurídico', post: ['@poeirao_raiz', 'fui assaltado e nem precisou de moto'] }
  ]
},
{
  min: 90, titulo: 'Quanto de acréscimo?',
  chamada: 'Fim do tempo normal. Todo mundo olha para o seu relógio, inclusive quem não sabe ver hora.',
  dur: 3, T: 3, ref: [22, 18], acrescimo: 1, som: 'vaia',
  atores: [
    { id: 'valdir', time: 'T', k: [[0, 30, 29], [3, 25.4, 20.4, 'bracos']], segue: 1 },
    { id: 'presidente', time: 'P', k: [[0, 12, 29], [3, 19, 20.6, 'bracos']], segue: 1 },
    { id: 'x1', time: 'A', k: [[0, 14, 14], [3, 19.6, 16]] }, { id: 'x2', time: 'B', k: [[0, 30, 14], [3, 25, 15.8]] }
  ],
  bola: [[0, 22, 14]],
  fala: 'Pelo livro, cada tempo tem o seu acréscimo. Aqui o primeiro acabou na hora do pastel, então some todas as paralisações que você viu, mais um minuto por consulta ao VAR. Ninguém anotou para você.'
}
];

const FINAIS = {
  internacional: { img: 'J.apito', nome: 'Árbitro internacional', manchete: 'Do terrão para o mundo', texto: 'Um olheiro da federação estava na barraquinha, comendo pastel, e viu tudo. Você embarca com um apito novo e a mesma úlcera. No aeroporto, alguém grita da fila: "foi pênalti, ladrão!"' },
  corrupto: { img: 'P.para', nome: 'Árbitro corrupto', manchete: 'A sacola era só o começo', texto: 'Depois da cesta básica veio o vale-gás, a moto, a laje. Você apita bem, quando deixam. Toda noite o telefone toca e alguém respira do outro lado, com cheiro de café.' },
  comentarista: { img: 'T.mega', nome: 'Comentarista esportivo', manchete: 'Trocou o apito pelo microfone', texto: 'Você nunca teve o respeito dos jogadores, mas o público adora ver você errar com convicção. Agora analisa a arbitragem dos outros, sentado, com replay em doze câmeras. Todos são fáceis dali.' },
  banido: { img: 'J.panico', nome: 'Banido do futebol', manchete: 'Liga pede que ele não passe nem na calçada', texto: 'Sua foto está na portaria do estádio, da padaria e do posto de saúde. Você tenta apitar o recreio da escola. As crianças pedem o VAR.' },
  varzea: { img: 'J.para', nome: 'Lenda da várzea', manchete: 'Domingo que vem tem mais', texto: 'Nem herói, nem ladrão. Ofereceram outra partida, quarenta reais e um marmitex. Você diz que vai pensar, mas já está lavando o uniforme.' },
  sumiu: { img: 'S.para', nome: 'O homem do apito', manchete: 'Árbitro é visto correndo pela marginal', texto: 'Acharam seu uniforme dobrado no círculo central. Dizem que nas noites de apagão ainda se ouve um apito no campo vazio, marcando falta em ninguém.' }
};
