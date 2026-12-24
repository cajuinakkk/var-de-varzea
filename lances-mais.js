/* Segunda leva de lances, sorteados na carreira. Mesmo formato de lances.js. */
const MAIS = [
{
  min: 6, titulo: 'Goleiro passeador',
  chamada: 'Lançamento longo do Baixada. Paredão sai do gol com confiança, que é a única coisa que ele treina.',
  dur: 5, T: 3.8, ref: [26, 21], foco: ['goleiroa', 'pivo'], eixo: [1, .1],
  atores: [
    { id: 'goleiroa', time: 'G', k: [[0, 1.5, 14, 'para'], [3.4, 10.2, 12.4, 'corre'], [3.8, 11.2, 12.2, 'mao'], [5, 11.2, 12.2, 'mao']] },
    { id: 'pivo', time: 'B', k: [[0, 27, 9], [3.8, 13.6, 11.4, 'corre'], [5, 13, 11.2, 'bracos']] },
    { id: 'x1', time: 'A', k: [[0, 15, 18], [3.8, 6, 15], [5, 5.4, 14.6, 'para']] }, { id: 'x2', time: 'A', k: [[0, 14, 9], [3.8, 6.4, 11.4], [5, 6, 11.6, 'para']] }
  ],
  bola: [[0, 34, 13], [2, 22, 12, 6], [3.8, 11.8, 12.2, 1], [5, 11.8, 12.2, 1]],
  visao: ['O goleiro agarrou a bola em algum lugar entre o gol e o bairro vizinho.', 'Ele estava perto da linha da área. A linha, por sua vez, estava perto de sumir.',
    'Você viu: Paredão agarrou a bola dois passos fora da área, e ainda havia zagueiro na cobertura.'],
  var: 'Fora, professor! Dois passos fora. Ele até olhou pra linha e deu um tchauzinho.',
  cartao: 'amarelo',
  verdade: 'Fora da área o goleiro é um jogador comum: falta por mão. Com zagueiros na cobertura, amarelo.',
  marcas: [
    { id: 'falta', rot: 'Falta fora da área', certo: 1, alvo: 'Paredão', texto: 'Paredão explica que se empolgou. A cobrança acerta a barreira, o alambrado e um sorvete.', manchete: 'Goleiro descobre que área tem fim', post: ['@uniao_dos_goleiros', 'Ninguém avisou. Falta placa.'] },
    { id: 'segue', rot: 'Segue o jogo', favor: 'A', alvo: 'Paredão', texto: 'Paredão sai jogando com a mão até quase o meio-campo. Ninguém o impede, nem você.', manchete: 'Goleiro inaugura o handebol na liga municipal', post: ['@baixada_ate_morrer', 'daqui a pouco ele enterra'] },
    { id: 'penalti', rot: 'Pênalti', gol: 'B', favor: 'B', alvo: 'Paredão', texto: 'O Baixada converte. Paredão conta os passos até a linha em voz alta: um, dois.', manchete: 'Área cresce dois metros durante contra-ataque', post: ['@poeirao_raiz', 'a área tá em obra pelo visto'] }
  ]
},
{
  min: 13, titulo: 'Lateral que vira chute',
  chamada: 'Lateral para o Poeirão perto da área. Gabirú arremessa longe: ele descarrega caminhão de cimento.',
  dur: 5, T: 3.8, ref: [22, 19], foco: ['goleirob', 'x2'], eixo: [.2, 1],
  atores: [
    { id: 'gabiru', time: 'A', k: [[0, 36, 28, 'para'], [1, 36, 28, 'bracos'], [2, 36, 28, 'para'], [5, 36, 27, 'bracos']] },
    { id: 'goleirob', time: 'G', k: [[0, 43, 14, 'para'], [3.3, 42.6, 14.4, 'bracos'], [5, 42.6, 14.4, 'bracos']] },
    { id: 'x2', time: 'A', k: [[0, 38, 10], [3.8, 40.6, 12.4], [5, 40.8, 12.4, 'bracos']] }, { id: 'marcao', time: 'B', k: [[0, 37, 13], [3.8, 40, 16.6], [5, 40, 16.6, 'para']] }
  ],
  bola: [[0, 36, 28, 1.6], [1.2, 36, 28, 2.2], [2.6, 40, 20, 5.5], [3.8, 43, 14.9, 2.9], [4.2, 44.6, 13.6, 1], [5, 45.2, 13.4, 0]],
  visao: ['A bola entrou direto do lateral. Se alguém encostou, foi em segredo.', 'O goleiro pulou e a bola passou rente à luva. Rente de encostar ou rente de assustar?',
    'Você viu: a bola passou um palmo acima das mãos do goleiro. Entrou sem ninguém tocar.'],
  var: 'Não relou em ninguém, professor. Passou por cima da luva dele com folga. Folga de feriado.',
  cartao: null,
  verdade: 'Gol direto de lateral não vale. Ninguém tocou na bola: tiro de meta.',
  marcas: [
    { id: 'meta', rot: 'Tiro de meta', certo: 1, alvo: 'Gabirú', texto: 'Gabirú, que já estava sem camisa e no colo da torcida, desce devagar.', manchete: 'Gol mais bonito do ano não existiu, informa a regra', post: ['@regra_na_unha', 'regra 15!!! ELE SABE A REGRA 15'] },
    { id: 'gol', rot: 'Validar o gol', gol: 'A', favor: 'A', alvo: 'Cabeção', texto: 'Gol de lateral. O Baixada inteiro pede para bater lateral daqui para a frente.', manchete: 'Liga estuda contratar carregadores de cimento', post: ['@baixada_ate_morrer', 'então vale de MÃO agora. bom saber'] }
  ]
},
{
  min: 17, titulo: 'O homem que não fez nada',
  chamada: 'Chute de longe do Poeirão. Gabirú está sozinho lá na frente, adiantado, fazendo o que faz melhor: nada.',
  dur: 5, T: 3.6, ref: [21, 8], foco: ['goleirob', 'gabiru'], eixo: [1, .1],
  atores: [
    { id: 'juninho', time: 'A', k: [[0, 24, 17], [2.6, 32, 15.4, 'corre'], [5, 33, 15.4, 'bracos']] },
    { id: 'gabiru', time: 'A', k: [[0, 38, 7], [3.6, 40.4, 8, 'para'], [5, 40.4, 8, 'bracos']] },
    { id: 'goleirob', time: 'G', k: [[0, 43, 14, 'para'], [3.3, 42.8, 14.6, 'bracos'], [3.8, 42.8, 15.6, 'cai'], [5, 42.8, 15.8, 'cai']] },
    { id: 'marcao', time: 'B', k: [[0, 34, 12], [3.6, 36.6, 12.4], [5, 37, 12.4, 'para']] }
  ],
  bola: [[0, 24.8, 17], [2.6, 32.8, 15.4], [3.7, 44, 16, 1.2], [5, 45.2, 16, 0]],
  visao: ['Tinha alguém adiantado. Tinha um gol. Se uma coisa tem a ver com a outra, você não sabe.', 'Gabirú estava impedido, isso parece certo. Se atrapalhou o goleiro, depende de onde se olha.',
    'Você viu: Gabirú estava adiantado, mas longe da jogada. O goleiro enxergou o chute inteiro e pulou atrasado.'],
  extra: 'Edmilson levantou a bandeira, abaixou, levantou de novo e agora está coçando a orelha com ela.',
  var: 'O Gabirú tava lá do outro lado, professor, amarrando a chuteira. Só participou emocionalmente.',
  cartao: null,
  verdade: 'Estar adiantado não é infração. Gabirú não tocou na bola nem atrapalhou o goleiro: gol válido.',
  marcas: [
    { id: 'gol', rot: 'Validar o gol', certo: 1, gol: 'A', alvo: 'o goleiro', texto: 'Gol do Poeirão. Gabirú recebe os parabéns por não ter feito nada, no momento certo.', manchete: 'Atacante é decisivo ao não participar', post: ['@gabiru_9', 'muita gente critica minha omissão. hoje ela venceu'] },
    { id: 'impedimento', rot: 'Impedimento', favor: 'B', alvo: 'Gabirú', texto: 'Juninho pergunta o que o Gabirú fez. Pela primeira vez, a resposta "nada" é a defesa.', manchete: 'Golaço é anulado por presença de Gabirú no bairro', post: ['@poeirao_raiz', 'ele tava na outra PONTA. dava pra pedir uber'] }
  ]
},
{
  min: 27, titulo: 'Tonhão de novo',
  chamada: 'Juninho Flecha dá uma caneta no Tonhão. A torcida faz "olé". O Tonhão ouviu o "olé".',
  dur: 5, T: 4, ref: [13, 8], foco: ['juninho', 'tonhao'], eixo: [1, .3], parada: 1,
  atores: [
    { id: 'juninho', time: 'A', k: [[0, 14, 18], [2, 21, 17], [4, 28.6, 17.8, 'corre'], [4.2, 29.8, 18, 'cai'], [5, 30.2, 18, 'cai']] },
    { id: 'tonhao', time: 'B', k: [[0, 25, 16], [2, 22, 16.6], [3.7, 26.4, 17, 'corre'], [4, 27.4, 17.4, 'carrinho'], [5, 28.6, 17.6, 'carrinho']] }
  ],
  bola: [[0, 14.8, 18], [2, 22, 17.2], [4, 30.6, 18.2], [5, 34, 19]],
  visao: ['Um grito, uma nuvem e um silêncio de velório.', 'Foi por trás e foi forte. Quão forte é a pergunta que vale um cartão.',
    'Você viu: carrinho por trás, com as duas solas, na altura da canela. A bola já estava em outro CEP.'],
  var: 'Duas solas na canela, professor. Com trava. Tô com dor aqui e eu nem jogo.',
  cartao: 'vermelho',
  verdade: 'Duas solas na canela, com força excessiva e longe da bola: jogo brusco grave, falta e vermelho. Atendimento: 1 minuto.',
  marcas: [
    { id: 'falta', rot: 'Falta', certo: 1, alvo: 'Tonhão', texto: 'Juninho levanta uma perna da calça e faz inventário. Está tudo lá, só que em outra ordem.', manchete: 'Canela de Juninho entra para o patrimônio histórico', post: ['@mae_do_juninho', 'Já tô no portão. Com o rolo.'] },
    { id: 'segue', rot: 'Segue o jogo', favor: 'B', alvo: 'Tonhão', texto: 'Você mostra que foi na bola. A bola, a sete metros dali, não confirma.', manchete: 'Bola nega envolvimento em carrinho de Tonhão', post: ['@poeirao_raiz', 'só se a bola for o tornozelo'] },
    { id: 'simulacao', rot: 'Simulação', favor: 'B', alvo: 'Juninho Flecha', texto: 'Juninho ri de nervoso. Depois só de dor.', manchete: 'Raio-X de atacante é acusado de exagero', post: ['@posto_de_saude', 'Atendemos o ator. A fratura não estava no roteiro.'] }
  ]
},
{
  min: 44, titulo: 'Pé na altura do chapéu',
  chamada: 'Bola quicando no meio. O ala do Baixada vai de cabeça, Biluga vai de pé. Os dois miram o mesmo lugar.',
  dur: 5, T: 3.8, ref: [31, 22], foco: ['ala', 'biluga'], eixo: [1, -.1],
  atores: [
    { id: 'ala', time: 'B', k: [[0, 31, 12], [3.5, 23.4, 13, 'corre'], [3.8, 23.2, 13, 'para'], [5, 24, 12.6, 'bracos']] },
    { id: 'biluga', time: 'A', k: [[0, 12, 14], [3.6, 20, 13.6, 'corre'], [3.8, 20.3, 13.6, 'puxa'], [5, 20, 13.8, 'para']] }
  ],
  bola: [[0, 30, 22, 0], [1.6, 26, 18, 4], [2.6, 24, 15.4, 0], [3.8, 21.8, 13.3, 2.4], [5, 16, 8, 0]],
  visao: ['Um pé, uma cabeça e uma dúvida.', 'O pé estava alto, o ala recuou a cabeça. Se foi susto ou pancada, faltou ângulo.',
    'Você viu: o pé passou na frente do rosto do ala, que se encolheu. Não encostou, mas foi perigoso.'],
  var: 'Não pegou não, professor, mas ó o cabelo dele mexendo com o vento do chute.',
  cartao: null,
  verdade: 'Pé alto que põe o adversário em risco, sem contato: jogo perigoso, tiro livre indireto.',
  marcas: [
    { id: 'indireto', rot: 'Jogo perigoso, tiro indireto', certo: 1, alvo: 'Biluga', texto: 'O ala ajeita o cabelo e agradece. Biluga pergunta até que altura pode ir o pé dele.', manchete: 'Pé de Biluga recebe limite de altura', post: ['@biluga_lateral', 'primeiro o braço, agora a perna. vou jogar de quê'] },
    { id: 'direto', rot: 'Falta com contato', meio: 1, favor: 'B', alvo: 'Biluga', texto: 'Era falta, mas a mais leve. O Baixada bate direto e a bola some no quintal da Dona Neide.', manchete: 'Vento de chute é considerado contato físico', post: ['@dona_neide', 'Mais uma bola. Já dá pra montar um time.'] },
    { id: 'segue', rot: 'Segue o jogo', favor: 'A', alvo: 'Biluga', texto: 'O ala passa os próximos dez minutos conferindo se ainda tem sobrancelha.', manchete: 'Sobrancelha escapa por pouco em lance normal', post: ['@baixada_ate_morrer', 'o pé tava na altura do WI-FI'] }
  ]
},
{
  min: 69, titulo: 'Defesa ou passeio?',
  chamada: 'Pênalti para o Poeirão. Cabeção dança em cima da linha. Vigie os pés dele, não a dança.',
  dur: 4.6, T: 3, ref: [32, 22], foco: ['gabiru', 'goleirob'], modo: 'linha', dicaLinha: 'Corra até a linha do gol e veja onde está o goleiro na hora do chute.',
  atores: [
    { id: 'gabiru', time: 'A', k: [[0, 33, 13, 'para'], [1.6, 33, 13, 'corre'], [3, 37.2, 13.9, 'corre'], [4.6, 38, 14, 'bracos']] },
    { id: 'goleirob', time: 'G', k: [[0, 43.9, 14, 'para'], [2.2, 43.8, 14, 'corre'], [3, 41.9, 14.3, 'bracos'], [3.3, 41.4, 15.2, 'cai'], [4.6, 41.4, 15.4, 'cai']] },
    { id: 'x1', time: 'B', k: [[0, 32, 8, 'para']] }, { id: 'x2', time: 'A', k: [[0, 32, 20, 'para']] }
  ],
  bola: [[0, 37.6, 14], [3, 37.6, 14], [3.35, 41, 15, .8], [4.6, 36, 20, 0]],
  visao: ['O goleiro defendeu. De onde ele partiu é assunto dele.', 'Ele se mexeu antes do chute. Goleiro sempre se mexe. A questão é quanto.',
    'Você viu: na hora do chute, Cabeção já estava dois passos à frente da linha, com os dois pés.'],
  var: 'Professor, quando o Gabirú chutou, o goleiro já tava quase dando a mão pra ele.',
  cartao: null,
  verdade: 'O goleiro precisa ter ao menos parte de um pé na linha. Saiu com os dois e defendeu: repete, com advertência verbal.',
  marcas: [
    { id: 'repete', rot: 'Repetir a cobrança', certo: 1, gol: 'A', alvo: 'Cabeção', texto: 'Na segunda, Gabirú marca. Cabeção ficou na linha, colado, como quem posa para documento.', manchete: 'Goleiro é devolvido à linha e pênalti ao cobrador', post: ['@regra_na_unha', 'olhou o PÉ do goleiro. eu tô tremendo'] },
    { id: 'vale', rot: 'A defesa valeu', favor: 'B', alvo: 'Cabeção', texto: 'O Baixada comemora. Gabirú mede com passos a distância que o goleiro andou. Dá quase um aluguel.', manchete: 'Goleiro defende pênalti na metade do caminho', post: ['@poeirao_raiz', 'mais um passo e ele cobrava o pênalti'] }
  ]
},
{
  min: 75, titulo: 'O puxão comprido',
  chamada: 'O pivô do Baixada entra em velocidade. Zé Muralha segura a camisa dele e parece não ter planos de soltar.',
  dur: 5, T: 4, ref: [27, 21], foco: ['pivo', 'muralha'], eixo: [1, .05], parada: 1,
  atores: [
    { id: 'pivo', time: 'B', k: [[0, 25, 11], [4, 7.4, 12.6, 'corre'], [4.2, 6.6, 12.8, 'cai'], [5, 6.2, 12.8, 'cai']] },
    { id: 'muralha', time: 'A', k: [[0, 21, 8], [2.8, 14.6, 11.8, 'corre'], [3.3, 12.4, 12.1, 'puxa'], [4.05, 9.2, 12.5, 'puxa'], [5, 8.6, 12.4, 'bracos']] },
    { id: 'x1', time: 'A', k: [[0, 10, 16], [4, 4.4, 13], [5, 4.4, 13.2, 'para']] }, { id: 'x2', time: 'A', k: [[0, 10, 9], [4, 4.6, 10.4], [5, 4.6, 10.6, 'para']] }
  ],
  bola: [[0, 24, 11], [4, 6.2, 12.6], [5, 2, 9.6]],
  visao: ['Uma camisa muito esticada e dois homens dentro dela.', 'O puxão começou fora da área. Onde terminou é que são elas.',
    'Você viu: Zé Muralha puxou fora, continuou puxando e só soltou dentro da área. Havia dois zagueiros na cobertura.'],
  var: 'Ele puxou desde a semana passada, professor. Só largou lá dentro, ó, já depois da linha.',
  cartao: 'amarelo',
  verdade: 'Puxão que começa fora e continua dentro da área é pênalti. Sem disputar a bola, cortando bom ataque: amarelo. Atendimento: 1 minuto.',
  marcas: [
    { id: 'penalti', rot: 'Pênalti', certo: 1, gol: 'B', alvo: 'Zé Muralha', texto: 'O Baixada converte. A camisa do pivô agora serve no pivô e em mais dois.', manchete: 'Puxão atravessa fronteira e perde imunidade', post: ['@costureira_da_vila', 'Essa não tem conserto. Vira rede.'] },
    { id: 'falta', rot: 'Falta fora da área', meio: 1, favor: 'A', alvo: 'Zé Muralha', texto: 'O puxão começou ali, é verdade. Mas ele fez a viagem inteira.', manchete: 'Juiz marca o embarque e ignora o destino', post: ['@baixada_ate_morrer', 'começou fora e terminou DENTRO, igual meu casamento'] },
    { id: 'segue', rot: 'Segue o jogo', favor: 'A', alvo: 'Zé Muralha', texto: 'Zé Muralha esconde a manga da camisa nas costas. É a manga do outro.', manchete: 'Zagueiro sai de campo com mais tecido do que entrou', post: ['@ze_muralha', 'coleciono'] }
  ]
},
/* ---- confusões ---- */
{
  min: 2, titulo: 'Dois homens de preto',
  chamada: 'Apito inicial. O goleiro Cabeção estreia uniforme novo, comprado com orgulho e sem consulta.',
  dur: 3.4, T: 3.4, ref: [30, 18], evento: 1, parada: 1,
  atores: [
    { id: 'goleirob', time: 'N', k: [[0, 43, 14, 'para'], [3.4, 33.4, 16.4, 'corre']] },
    { id: 'x1', time: 'A', k: [[0, 24, 12], [3.4, 27.4, 14.4]] }, { id: 'x2', time: 'B', k: [[0, 38, 20], [3.4, 34, 20]] }
  ],
  bola: [[0, 22, 14]],
  fala: 'Cabeção está todo de preto, igual a você. Um zagueiro já reclamou com ele de uma falta. Ele marcou.',
  verdade: 'O goleiro precisa usar cor diferente dos outros jogadores e da arbitragem: troca antes de seguir. Paralisação: 1 minuto.',
  opcoes: [
    { rot: 'Mandar o goleiro trocar de camisa', certo: 1, ef: [6, 6, 0, 0], texto: 'Ele volta com um colete de obra laranja. É visível de outros municípios.', manchete: 'Goleiro troca de roupa e juiz volta a ser único', post: ['@cabecao_1', 'gastei 45 reais naquela camisa'] },
    { rot: 'Trocar a sua camisa', ef: [1, -6, 0, 2], texto: 'Você apita com uma camisa de vereador, tamanho GG. O candidato tinha perdido.', manchete: 'Árbitro faz campanha sem querer durante 88 minutos', post: ['@memes_da_varzea', 'vota no juiz, ele erra mas apita'] },
    { rot: 'Deixar assim', ef: [-7, -5, 0, -5], parada: 0, texto: 'Aos dez minutos, Cabeção dá um amarelo. O jogador aceita.', manchete: 'Goleiro apita melhor que juiz, aponta enquete', post: ['@enquete_da_varzea', 'Quem é o árbitro? 61% o goleiro'] }
  ]
},
{
  min: 25, titulo: 'O gandula',
  chamada: 'Bola para fora. O gandula tem nove anos, um primo no Poeirão e um senso de justiça muito particular.',
  dur: 3.6, T: 3.6, ref: [24, 20], evento: 1, parada: 1, som: 'vaia',
  atores: [
    { id: 'gandula', time: 'M', k: [[0, 26, 28.6], [3, 30, 29, 'senta'], [3.6, 30, 29, 'senta']] },
    { id: 'ala', time: 'B', k: [[0, 24, 22], [3.6, 27, 26, 'bracos']] }, { id: 'x1', time: 'B', k: [[0, 30, 18], [3.6, 30, 24.6]] }
  ],
  bola: [[0, 26, 28.6], [3, 30, 29], [3.6, 30, 29]],
  fala: 'O gandula sentou em cima da bola. Diz que ela "está cansada". O Baixada quer cobrar o lateral há um minuto e meio.',
  verdade: 'Usa outra bola, afasta o gandula e desconta o tempo perdido no acréscimo. Paralisação: 1 minuto.',
  opcoes: [
    { rot: 'Trocar o gandula e a bola', certo: 1, ef: [6, 5, 0, -1], texto: 'A avó dele assume o posto. Ela devolve a bola antes de a bola sair.', manchete: 'Gandula é substituído pela avó e jogo ganha ritmo', post: ['@avo_do_gandula', 'No meu tempo se jogava. Anda.'] },
    { rot: 'Amarelo para o gandula', ef: [-2, -6, 0, 5], texto: 'Ele pede para ficar com o cartão. Você deixa. Agora está sem amarelo para o resto do jogo, moralmente.', manchete: 'Menino de nove anos é advertido e vira ídolo na escola', post: ['@tia_da_escola', 'Ele levou o cartão pra sala. Advertiu três.'] },
    { rot: 'Negociar com ele', ef: [2, -4, 0, 2], din: -10, parada: 2, texto: 'Ele aceita dez reais e um geladinho. É a negociação mais limpa que você fez no ano.', manchete: 'Árbitro paga resgate de bola em dinheiro e geladinho', post: ['@gandula_oficial', 'semana que vem são 15'] },
    { rot: 'Esperar a boa vontade', ef: [-6, -7, 0, -4], parada: 2, texto: 'Dois minutos. O menino cochila. A bola também.', manchete: 'Partida é suspensa por soneca', post: ['@baixada_ate_morrer', 'perdemos tempo pra uma criança. DORMINDO.'] }
  ]
},
{
  min: 34, titulo: 'A aliança do Marcão',
  chamada: 'Marcão ajeita a mão antes de marcar o escanteio. Alguma coisa brilha.',
  dur: 3.4, T: 3.4, ref: [30, 17], evento: 1, parada: 1,
  atores: [
    { id: 'marcao', time: 'B', k: [[0, 38, 13], [3.4, 32.6, 15.6, 'mao']] },
    { id: 'x1', time: 'B', k: [[0, 38, 18], [3.4, 34.6, 18]] }, { id: 'x2', time: 'A', k: [[0, 33, 10], [3.4, 31.6, 12.6]] }
  ],
  bola: [[0, 43.6, .5]],
  fala: 'Marcão está de aliança. "Não sai, professor. Doze anos que não sai." A esposa observa da arquibancada, de braços cruzados.',
  verdade: 'Desde julho de 2026, acessório que não é perigoso pode, se estiver bem coberto. Ele sai, cobre e volta com a sua autorização. Paralisação: 1 minuto.',
  opcoes: [
    { rot: 'Sair, cobrir bem e voltar', certo: 1, ef: [6, 5, 0, 0], texto: 'Marcão volta com o dedo embrulhado como múmia. A esposa descruza um dos braços.', manchete: 'Aliança é coberta e casamento segue em campo', post: ['@regra_na_unha', 'MUDOU EM 2026 E ELE SABIA. coberto pode!!'] },
    { rot: 'Só volta sem a aliança', ef: [-2, -2, 0, -3], texto: 'Era a regra até o meio de 2026. Vai detergente, vai óleo, vai o Marcão. A aliança não vai.', manchete: 'Juiz aplica regra vencida e zagueiro perde a pele do dedo', post: ['@esposa_do_marcao', 'Estava olhando. Continuo olhando.'] },
    { rot: 'Vermelho por aliança', ef: [-8, -4, 0, -4], texto: 'Marcão é expulso por ser casado. A torcida faz um minuto de silêncio.', manchete: 'Zagueiro é expulso por estado civil', post: ['@solteiros_da_vila', 'finalmente alguém do nosso lado'] },
    { rot: 'Dar os parabéns ao casal', ef: [-4, -6, 0, 7], parada: 0, texto: 'A esposa acena. No lance seguinte, a aliança arranha a testa do Gabirú, com as iniciais.', manchete: 'Atacante sai de campo com nome de casal na testa', post: ['@gabiru_9', 'tá escrito "Marcos e Sueli" aqui'] }
  ]
},
{
  min: 55, titulo: 'Todo mundo na briga',
  chamada: 'Alguém pisou no pé de alguém. Alguém falou da mãe de alguém. As duas coisas foram ouvidas.',
  dur: 4, T: 4, ref: [22, 21], evento: 1, parada: 3, som: 'vaia',
  atores: [
    { id: 'tonhao', time: 'B', k: [[0, 28, 12], [3, 23.4, 14.6, 'corre'], [4, 23.4, 14.6, 'puxa']] }, { id: 'muralha', time: 'A', k: [[0, 16, 12], [3, 20.8, 14.8, 'corre'], [4, 20.8, 14.8, 'puxa']] },
    { id: 'x1', time: 'A', k: [[0, 14, 18], [4, 19.6, 17, 'bracos']] }, { id: 'x2', time: 'B', k: [[0, 30, 17], [4, 24.8, 16.8, 'bracos']] },
    { id: 'x3', time: 'A', k: [[0, 18, 8], [4, 21, 11.8, 'bracos']] }, { id: 'x4', time: 'B', k: [[0, 28, 8], [4, 24, 12, 'bracos']] },
    { id: 'valdir', time: 'T', k: [[0, 27, 29], [4, 24.6, 19.4, 'corre']] }
  ],
  bola: [[0, 22, 14], [4, 14, 22]],
  fala: 'Pancadaria. Tonhão e Zé Muralha começaram. O resto entrou por educação. O pipoqueiro também.',
  verdade: 'Separa, identifica quem começou e expulsa os dois por conduta violenta. Paralisação: 3 minutos.',
  opcoes: [
    { rot: 'Expulsar os dois que começaram', certo: 1, ef: [7, 9, 0, -6], texto: 'Tonhão e Zé Muralha saem juntos, já combinando uma laje. O pipoqueiro pede desculpas.', manchete: 'Rivais são expulsos e fecham sociedade no vestiário', post: ['@tonhao_e_muralha', 'Reboco, laje e muro. Orçamento sem compromisso.'] },
    { rot: 'Amarelo para todo mundo', ef: [-4, -4, 0, -4], parada: 5, texto: 'São vinte e dois cartões. Você anota até o pipoqueiro. Demora cinco minutos e acaba a caneta.', manchete: 'Árbitro distribui 23 cartões e uma lesão no punho', post: ['@pipoqueiro_oficial', 'Primeiro amarelo da carreira. Emocionado.'] },
    { rot: 'Entrar no meio para separar', ef: [1, -3, 0, -13], texto: 'Você leva um tapa que não era para você. Provavelmente.', manchete: 'Juiz separa briga com o próprio rosto', post: ['@posto_de_saude', 'Ele de novo não.'] },
    { rot: 'Encerrar a partida', ef: [-7, -7, 0, -3], texto: 'Ninguém ouve. O jogo recomeça sozinho, sem você, por seis minutos. Vai bem.', manchete: 'Jogo é encerrado, mas ninguém avisa os jogadores', post: ['@poeirao_raiz', 'melhores seis minutos do campeonato'] }
  ]
},
{
  min: 64, titulo: 'O raio',
  chamada: 'O céu fechou. A torcida abre guarda-chuvas de metal com uma confiança admirável.',
  dur: 3.4, T: 3.4, ref: [22, 18], evento: 1, parada: 5, som: 'choque',
  atores: [
    { id: 'x1', time: 'A', k: [[0, 18, 13], [3.4, 20, 14.4]] }, { id: 'x2', time: 'B', k: [[0, 28, 13], [3.4, 25, 15]] },
    { id: 'valdir', time: 'T', k: [[0, 26, 29, 'bracos']] }
  ],
  bola: [[0, 22, 14]],
  objetos: [{ img: 'o.raio', x: 17, y: 15, de: 2.6 }],
  fala: 'Um raio caiu atrás do gol. O poste três está cantando. Seu Valdir grita que "raio não cai duas vezes" e ergue a bandeira de escanteio.',
  verdade: 'Raio por perto: para o jogo e tira todo mundo do campo até passar. Paralisação: 5 minutos.',
  opcoes: [
    { rot: 'Parar e tirar todos do campo', certo: 1, ef: [7, 5, 0, -2], texto: 'Cinco minutos no vestiário, os dois times, um guarda-chuva. O raio seguinte acerta a marca do pênalti.', manchete: 'Raio cai na marca do pênalti com campo vazio', post: ['@companhia_de_luz', 'Esse foi do céu mesmo. Não é nosso.'] },
    { rot: 'Seguir com cuidado', ef: [-9, -6, 0, -8], parada: 0, texto: 'O jogo segue com os cabelos de todo mundo em pé. Os do Cabeção não voltaram.', manchete: 'Partida continua entre raios e penteados novos', post: ['@mae_do_juninho', 'Meu filho chegou em casa LIGANDO A TV sem controle.'] },
    { rot: 'Abrigar todos embaixo da árvore', ef: [-6, -4, 0, -5], texto: 'Debaixo da única árvore, no único morro. Um bombeiro na torcida começa a chorar.', manchete: 'Árbitro reúne 22 atletas no pior lugar possível', post: ['@bombeiro_de_folga', 'eu só queria ver um jogo'] },
    { rot: 'Dar amarelo para o céu', ef: [-3, -4, 0, 5], texto: 'Você ergue o cartão. Troveja. Você guarda o cartão.', manchete: 'Céu recorre de advertência e apresenta provas', post: ['@memes_da_varzea', 'ele peitou DEUS e perdeu a rodinha'] }
  ]
},
{
  min: 71, titulo: 'Chuva de chinelo',
  chamada: 'A torcida do Baixada está nervosa. E, a partir de agora, parcialmente descalça.',
  dur: 3.6, T: 3.6, ref: [20, 8], evento: 1, parada: 1, som: 'vaia',
  atores: [
    { id: 'biluga', time: 'A', k: [[0, 14, 4], [3.4, 18, 2.2, 'corre'], [3.6, 18, 2.2, 'bracos']] },
    { id: 'x1', time: 'B', k: [[0, 26, 8], [3.6, 24, 5]] }, { id: 'x2', time: 'A', k: [[0, 12, 10], [3.6, 15, 6]] }
  ],
  bola: [[0, 15, 4], [3.4, 18.6, 2.2]],
  objetos: [{ img: 'o.chinelo', x: 19.4, y: 2.4, z: .6, de: 3 }],
  fala: 'Um chinelo acertou o Biluga na cobrança do lateral. Pé esquerdo, número 41. Um senhor pede da grade se dá para devolver.',
  verdade: 'Objeto que acerta jogador: o árbitro decide pela gravidade. Aqui, para o jogo, avisa os responsáveis pela segurança e relata na súmula. Paralisação: 1 minuto.',
  opcoes: [
    { rot: 'Parar, avisar e pôr na súmula', certo: 1, ef: [6, 5, 3, -2], texto: 'O chinelo é anexado à súmula, dentro de um saquinho. O dono assina como testemunha.', manchete: 'Chinelo 41 é protocolado; par segue foragido', post: ['@liga_municipal', 'Recebemos o chinelo. Pedimos o outro para perícia.'] },
    { rot: 'Devolver o chinelo', ef: [1, -5, 0, 3], texto: 'O senhor agradece, calça e arremessa de novo. Melhorou a pontaria.', manchete: 'Árbitro municia torcida adversária', post: ['@biluga_lateral', 'levei DUAS vezes do MESMO chinelo'] },
    { rot: 'Jogar o chinelo de volta', ef: [-7, -4, 0, 6], texto: 'Você acerta o pipoqueiro. A torcida aplaude de pé, metade descalça.', manchete: 'Juiz entra em guerra de chinelos e acerta civil', post: ['@pipoqueiro_oficial', 'Eu só vendo pipoca.'] },
    { rot: 'Fingir que não caiu nada', ef: [-5, -7, 0, -4], parada: 0, texto: 'Em cinco minutos há onze chinelos, uma bota e um melão.', manchete: 'Lateral do campo ganha seção de calçados', post: ['@dona_neide', 'Quem jogou o melão? Era meu.'] }
  ]
},
{
  min: 87, titulo: 'Bola murcha',
  chamada: 'Últimos minutos. A única bola oficial tem três remendos e uma história de vida.',
  dur: 4, T: 3.6, ref: [30, 20], evento: 1, parada: 1, som: 'choque',
  atores: [
    { id: 'juninho', time: 'A', k: [[0, 26, 11], [2.6, 35, 13, 'corre'], [4, 36, 13.2, 'bracos']] },
    { id: 'goleirob', time: 'G', k: [[0, 43, 14, 'para'], [3, 42.6, 14.4, 'bracos'], [4, 42.6, 14.4, 'bracos']] },
    { id: 'x1', time: 'B', k: [[0, 32, 9], [4, 38, 11]] }
  ],
  bola: [[0, 26.8, 11], [2.6, 35.8, 13], [3.1, 40, 13.6, 1.6], [3.6, 41.4, 13.4, 0], [4, 43, 13.2, 0]],
  murcha: 3.1,
  fala: 'Juninho chutou e a bola estourou no ar. A capa entrou voando no gol, devagar, como uma pizza. A câmara ficou.',
  verdade: 'Bola estourou em jogo: para, troca a bola e recomeça com bola ao chão, para o goleiro, porque estourou na área dele. Paralisação: 1 minuto.',
  opcoes: [
    { rot: 'Trocar e dar bola ao chão', certo: 1, ef: [7, 6, 0, 0], texto: 'A bola reserva é de vôlei. Ninguém comenta. Joga-se melhor.', manchete: 'Bola morre em serviço e é velada no círculo central', post: ['@bola_oficial', '2009 - hoje. Três remendos, nenhum arrependimento.'] },
    { rot: 'Validar o gol', gol: 'A', favor: 'A', ef: [-8, -6, 0, -4], texto: 'Você confirma o gol de uma capa. O Baixada exige que se conte só a parte que entrou.', manchete: 'Setenta por cento de uma bola faz gol inteiro', post: ['@baixada_ate_morrer', 'entrou 70% da bola. dá 0,7 gol. FAÇAM A CONTA'] },
    { rot: 'Mandar repetir o chute', gol: 'A', favor: 'A', ef: [-5, -4, 0, -2], texto: 'Juninho repete, com bola nova e sem ninguém na frente. Marca, com alguma vergonha.', manchete: 'Atacante ganha segunda chance que ninguém pediu', post: ['@regra_na_unha', 'isso só existe em pênalti. e em sonho.'] },
    { rot: 'Seguir com a capa', ef: [-6, -7, 0, 4], parada: 0, texto: 'O jogo termina com vinte e dois homens chutando uma panqueca.', manchete: 'Final de partida é disputado com panqueca', post: ['@memes_da_varzea', 'o drible da panqueca. eu vivi pra ver'] }
  ]
}
];

Object.assign(VARIANTES, {
  'Goleiro passeador': {
    atores: [
      { id: 'goleiroa', time: 'G', k: [[0, 1.5, 14, 'para'], [3.4, 6.4, 12.6, 'corre'], [3.8, 7, 12.4, 'mao'], [5, 7, 12.4, 'mao']] },
      { id: 'pivo', time: 'B', k: [[0, 25, 9], [3.8, 9.6, 11.4, 'corre'], [5, 9.2, 11.2, 'bracos']] },
      { id: 'x1', time: 'A', k: [[0, 15, 18], [3.8, 5, 16], [5, 4.6, 15.8, 'para']] }, { id: 'x2', time: 'A', k: [[0, 14, 9], [3.8, 5, 9.4], [5, 5, 9.6, 'para']] }],
    bola: [[0, 34, 13], [2, 20, 12, 6], [3.8, 7.6, 12.4, 1], [5, 7.6, 12.4, 1]],
    visao: ['O goleiro agarrou a bola em algum lugar entre o gol e o bairro vizinho.', 'Ele estava perto da linha da área. A linha, por sua vez, estava perto de sumir.',
      'Você viu: Paredão agarrou a bola dentro da área, com dois passos de sobra. O pivô reclama por esporte.'],
    var: 'Dentro, professor. Dessa vez ele ficou em casa. Tô até estranhando.',
    cartao: null, verdade: 'Dentro da própria área o goleiro pode usar as mãos: segue o jogo.',
    marcas: [
      { id: 'falta', rot: 'Falta fora da área', favor: 'B', alvo: 'Paredão', texto: 'Paredão aponta para o chão, para a linha e para o céu, nessa ordem.', manchete: 'Goleiro é punido por trabalhar no local de trabalho', post: ['@uniao_dos_goleiros', 'Greve. Sem data. Sem mãos.'] },
      { id: 'segue', rot: 'Segue o jogo', certo: 1, alvo: 'Paredão', texto: 'Paredão acena para você, comovido. Quase solta a bola no aceno.', manchete: 'Goleiro usa as mãos dentro da lei', post: ['@paredao_1', 'dessa vez eu contei os passos'] },
      { id: 'penalti', rot: 'Pênalti', gol: 'B', favor: 'B', alvo: 'Paredão', texto: 'Pênalti por o goleiro ter agarrado a bola na área. O Baixada bate antes que alguém explique.', manchete: 'Defesa é proibida em caráter experimental', post: ['@poeirao_raiz', 'ele é o GOLEIRO'] }]
  },
  'Lateral que vira chute': {
    bola: [[0, 36, 28, 1.6], [1.2, 36, 28, 2.2], [2.6, 40, 20, 5.5], [3.7, 42.7, 14.6, 2.1], [4.2, 44.6, 12.8, 1], [5, 45.2, 12.6, 0]],
    visao: ['A bola entrou direto do lateral. Se alguém encostou, foi em segredo.', 'O goleiro pulou e a bola passou rente à luva. Rente de encostar ou rente de assustar?',
      'Você viu: a bola desviou nas mãos do goleiro antes de entrar. Ele olha para as luvas com mágoa.'],
    var: 'Relou, professor! Relou na luva! Se ele tivesse ficado de braço cruzado não era nada!',
    verdade: 'De lateral, gol direto não vale, mas a bola desviou no goleiro antes de entrar: gol válido.',
    marcas: [
      { id: 'meta', rot: 'Tiro de meta', favor: 'B', alvo: 'Gabirú', texto: 'Cabeção esconde as luvas atrás das costas. Uma delas ainda está tremendo.', manchete: 'Luva se cala e gol é anulado', post: ['@gabiru_9', 'pergunta pra LUVA. pergunta!!'] },
      { id: 'gol', rot: 'Validar o gol', certo: 1, gol: 'A', alvo: 'Cabeção', texto: 'Gol do Poeirão, de Cabeção, contra. Era só ter deixado passar.', manchete: 'Goleiro transforma lateral em gol com as próprias mãos', post: ['@regra_na_unha', 'se ele não toca, é tiro de meta. a vida é isso'] }]
  },
  'O homem que não fez nada': {
    chamada: 'Chute de longe do Poeirão. Gabirú está lá na frente, adiantado, parado, com a imobilidade de um armário.',
    atores: [
      { id: 'juninho', time: 'A', k: [[0, 24, 17], [2.6, 32, 15.4, 'corre'], [5, 33, 15.4, 'bracos']] },
      { id: 'gabiru', time: 'A', k: [[0, 38, 10], [3, 41, 14.6, 'corre'], [3.6, 41, 14.8, 'para'], [5, 40.6, 14.6, 'bracos']] },
      { id: 'goleirob', time: 'G', k: [[0, 43, 14, 'para'], [3.6, 43, 14.4, 'para'], [5, 43, 14.4, 'bracos']] },
      { id: 'marcao', time: 'B', k: [[0, 34, 12], [3.6, 36.6, 12.4], [5, 37, 12.4, 'para']] }],
    visao: ['Tinha alguém adiantado. Tinha um gol. Se uma coisa tem a ver com a outra, você não sabe.', 'Gabirú estava impedido, isso parece certo. Se atrapalhou o goleiro, depende de onde se olha.',
      'Você viu: Gabirú estava adiantado e bem na frente do goleiro, tapando a visão dele como um armário.'],
    var: 'Ele tampou o goleiro inteiro, professor. O Cabeção só viu a bola na volta.',
    verdade: 'Adiantado e tapando a visão do goleiro: interferiu no adversário. Impedimento.',
    marcas: [
      { id: 'gol', rot: 'Validar o gol', gol: 'A', favor: 'A', alvo: 'Cabeção', texto: 'Cabeção pergunta se foi gol. Ele realmente não sabe.', manchete: 'Goleiro descobre pelo rádio que levou gol', post: ['@cabecao_1', 'eu só vi as costas do Gabirú. costas largas.'] },
      { id: 'impedimento', rot: 'Impedimento', certo: 1, alvo: 'Gabirú', texto: 'Gabirú jura que não fez nada. Fez: ficou.', manchete: 'Atacante é punido por ser opaco', post: ['@gabiru_9', 'agora sou culpado de ter LARGURA'] }]
  },
  'Tonhão de novo': {
    atores: [
      { id: 'juninho', time: 'A', k: [[0, 14, 18], [2, 21, 17], [4, 28.6, 17.8, 'corre'], [4.3, 29.6, 18, 'cai'], [5, 30, 18, 'cai']] },
      { id: 'tonhao', time: 'B', k: [[0, 25, 16], [2, 22, 16.6], [3.8, 26.2, 17.2, 'corre'], [4, 26.8, 17.4, 'puxa'], [5, 27.4, 17.4, 'bracos']] }],
    visao: ['Um grito, uma nuvem e um silêncio de velório.', 'Foi por trás e teve queda. Quão forte é a pergunta que vale um cartão.',
      'Você viu: Tonhão puxou a camisa por trás e cortou o contra-ataque. Feio, mas sem violência.'],
    var: 'Só puxou a camisa, professor. Pro Tonhão isso é quase um abraço.',
    cartao: 'amarelo', verdade: 'Puxão por trás para matar o contra-ataque, sem força excessiva: falta e amarelo. Atendimento: 1 minuto.',
    marcas: [
      { id: 'falta', rot: 'Falta', certo: 1, alvo: 'Tonhão', texto: 'Tonhão solta a camisa e a alisa com cuidado, como quem devolve roupa emprestada.', manchete: 'Zagueiro usa as mãos e, desta vez, poupa os tornozelos', post: ['@mae_do_juninho', 'Era camisa nova. Mas ele voltou andando, então tá bom.'] },
      { id: 'segue', rot: 'Segue o jogo', favor: 'B', alvo: 'Tonhão', texto: 'Juninho continua no chão, com a gola na altura do umbigo.', manchete: 'Camisa vira vestido e juiz elogia o caimento', post: ['@costureira_da_vila', 'Gola em V agora é gola em U.'] },
      { id: 'simulacao', rot: 'Simulação', favor: 'B', alvo: 'Juninho Flecha', texto: 'Tonhão ainda está com um pedaço da camisa na mão quando você acusa o Juninho.', manchete: 'Prova do crime é ignorada na mão do zagueiro', post: ['@cineclube_varzea', 'desta vez o figurino entregou tudo'] }]
  },
  'Pé na altura do chapéu': {
    atores: [
      { id: 'ala', time: 'B', k: [[0, 31, 12], [3.6, 22.4, 13.2, 'corre'], [3.9, 22.6, 13.2, 'cai'], [5, 23, 13.2, 'cai']] },
      { id: 'biluga', time: 'A', k: [[0, 12, 14], [3.6, 20.4, 13.6, 'corre'], [3.8, 20.9, 13.5, 'puxa'], [5, 20, 13.8, 'bracos']] }],
    parada: 1,
    visao: ['Um pé, uma cabeça e uma dúvida.', 'O pé estava alto e o ala caiu. Se foi susto ou pancada, faltou ângulo.',
      'Você viu: a chuteira acertou a testa do ala. Dá para ler o número: 42.'],
    var: 'Pegou, professor, pegou! O barulho foi de porta de geladeira.',
    cartao: 'amarelo', verdade: 'Pé alto com contato na cabeça: falta, tiro livre direto, e amarelo pela entrada temerária. Atendimento: 1 minuto.',
    marcas: [
      { id: 'indireto', rot: 'Jogo perigoso, tiro indireto', meio: 1, favor: 'A', alvo: 'Biluga', texto: 'Era mais que perigoso, já tinha acontecido. O ala mostra o 42 na testa.', manchete: 'Lance "perigoso" deixa número de chuteira em atleta', post: ['@posto_de_saude', 'Perigoso seria antes. Isso aqui já é depois.'] },
      { id: 'direto', rot: 'Falta com contato', certo: 1, alvo: 'Biluga', texto: 'Biluga pede desculpas ao ala, ao time do ala e à testa.', manchete: 'Testa e chuteira se encontram em lance infeliz', post: ['@biluga_lateral', 'eu calço 42. agora ele também'] },
      { id: 'segue', rot: 'Segue o jogo', favor: 'A', alvo: 'Biluga', texto: 'O ala se levanta e corre com elegância na direção do estacionamento.', manchete: 'Jogador atordoado tenta marcar gol em Kombi', post: ['@carro_do_ovo', 'Quase entrou. Bola na trave do para-choque.'] }]
  },
  'Defesa ou passeio?': {
    atores: [
      { id: 'gabiru', time: 'A', k: [[0, 33, 13, 'para'], [1.6, 33, 13, 'corre'], [3, 37.2, 13.9, 'corre'], [4.6, 38, 14, 'para']] },
      { id: 'goleirob', time: 'G', k: [[0, 43.9, 14, 'para'], [2.2, 43.9, 13.6, 'corre'], [3, 43.8, 14.4, 'bracos'], [3.4, 43, 15.4, 'cai'], [4.6, 43, 15.6, 'cai']] },
      { id: 'x1', time: 'B', k: [[0, 32, 8, 'para']] }, { id: 'x2', time: 'A', k: [[0, 32, 20, 'para']] }],
    bola: [[0, 37.6, 14], [3, 37.6, 14], [3.45, 42.6, 15.3, .8], [4.6, 37, 21, 0]],
    visao: ['O goleiro defendeu. De onde ele partiu é assunto dele.', 'Ele se mexeu antes do chute. Goleiro sempre se mexe. A questão é quanto.',
      'Você viu: Cabeção dançou, mas estava com o pé na linha na hora do chute. Defesa limpa.'],
    var: 'Pé na linha, professor. Bonito até. Vou pôr música e postar.',
    verdade: 'Havia um pé na linha na hora do chute: defesa válida, segue o jogo.',
    marcas: [
      { id: 'repete', rot: 'Repetir a cobrança', gol: 'A', favor: 'A', alvo: 'Cabeção', texto: 'Gabirú marca na segunda. Cabeção mostra a marca do pé na cal, inteirinha, com os cinco dedos.', manchete: 'Defesa da vida de goleiro dura quinze segundos', post: ['@cabecao_1', 'liguei pra minha mãe. tive que ligar de novo.'] },
      { id: 'vale', rot: 'A defesa valeu', certo: 1, alvo: 'Gabirú', texto: 'Cabeção chora abraçado à trave. A trave, soldada pelo tio do Gabirú, balança.', manchete: 'Goleiro defende pênalti e pede para ninguém mexer em nada', post: ['@uniao_dos_goleiros', 'FERIADO DE NOVO.'] }]
  },
  'O puxão comprido': {
    atores: [
      { id: 'pivo', time: 'B', k: [[0, 27, 11], [3.6, 12, 12.4, 'corre'], [4, 10.8, 12.6, 'corre'], [4.2, 10.2, 12.8, 'cai'], [5, 9.8, 12.8, 'cai']] },
      { id: 'muralha', time: 'A', k: [[0, 23, 8], [2.8, 17.6, 11.8, 'corre'], [3.3, 15.2, 12, 'puxa'], [4.05, 12.8, 12.5, 'puxa'], [5, 12.2, 12.4, 'bracos']] },
      { id: 'x1', time: 'A', k: [[0, 10, 16], [4, 5.4, 14], [5, 5.4, 14.2, 'para']] }, { id: 'x2', time: 'A', k: [[0, 10, 9], [4, 5.6, 10.4], [5, 5.6, 10.6, 'para']] }],
    bola: [[0, 26, 11], [4, 9.6, 12.6], [5, 4, 9.6]],
    visao: ['Uma camisa muito esticada e dois homens dentro dela.', 'O puxão começou fora da área. Onde terminou é que são elas.',
      'Você viu: Zé Muralha puxou e soltou, tudo antes da linha da área. Havia dois zagueiros na cobertura.'],
    var: 'Foi comprido, professor, mas foi tudo do lado de fora. A linha ficou só olhando.',
    verdade: 'O puxão começou e terminou fora da área: falta com amarelo por cortar bom ataque. Atendimento: 1 minuto.',
    marcas: [
      { id: 'penalti', rot: 'Pênalti', gol: 'B', favor: 'B', alvo: 'Zé Muralha', texto: 'O Baixada converte. Zé Muralha deita ao lado da linha para mostrar que ainda sobra um Zé Muralha.', manchete: 'Zagueiro usa o próprio corpo como trena', post: ['@ze_muralha', 'meço 1,84. dava eu inteiro.'] },
      { id: 'falta', rot: 'Falta fora da área', certo: 1, alvo: 'Zé Muralha', texto: 'O pivô queria o pênalti. Leva a falta, meia manga e um pedido de desculpas.', manchete: 'Puxão para antes da fronteira e paga só a multa', post: ['@regra_na_unha', 'falta e amarelo. nem uma vírgula fora'] },
      { id: 'segue', rot: 'Segue o jogo', favor: 'A', alvo: 'Zé Muralha', texto: 'Zé Muralha esconde a manga da camisa nas costas. É a manga do outro.', manchete: 'Zagueiro sai de campo com mais tecido do que entrou', post: ['@costureira_da_vila', 'Eu avisei que era melhor abotoar.'] }]
  },
  'Entrou ou não entrou?': {
    bola: [[0, 28.8, 9], [2.8, 36.8, 11.4], [3.5, 43.9, 14.8, 2.7], [3.9, 44.8, 15, 0], [4.3, 43, 15.2, 1], [5, 41, 17, 0]],
    visao: ['A bola bateu na trave, no chão, no destino. A linha você não viu.', 'Quicou perto da linha. Perto de que lado é justamente a pergunta.',
      'Você estava na linha: a bola quicou inteira lá dentro e voltou, com efeito e com pressa.'],
    var: 'ENTROU, professor! Entrou, bateu lá dentro e saiu correndo, igual visita que esqueceu o fogão ligado!',
    verdade: 'A bola passou inteira pela linha antes de voltar: gol.',
    marcas: [
      { id: 'segue', rot: 'Não entrou, segue', favor: 'B', alvo: 'Gabirú', texto: 'Tem uma marca de bola dentro do gol, funda, redonda. Cabeção pisa em cima devagar.', manchete: 'Marca de bola dentro do gol é atribuída a tatu', post: ['@tio_da_solda', 'eu tava atrás. ENTROU.'] },
      { id: 'gol', rot: 'Foi gol', certo: 1, gol: 'A', alvo: 'Cabeção', texto: 'Gol do Poeirão. Gabirú beija a trave e sai com ferrugem na boca.', manchete: 'Bola entra, sai e juiz percebe a visita', post: ['@regra_na_unha', 'por ISSO se corre até a linha'] }]
  },
  'Recuo para o goleiro': {
    bola: [[0, 17, 16], [2.2, 12.4, 15.6, 2.4], [2.6, 11.4, 15.4, 2.1], [4, 4.6, 14.3, .8], [5, 4.6, 14.3, .9]],
    visao: ['O goleiro está com a bola. Como ela chegou lá é um segredo entre os dois.', 'Veio do Biluga, isso é certo. Com que parte do Biluga é outra conversa.',
      'Você viu: Biluga recuou de cabeça. A bola veio alta e ele nem usou o pé.'],
    var: 'Foi de cabeça, professor. A primeira vez que o Biluga usa ela. Pode, né?',
    verdade: 'Recuo de cabeça é permitido: o goleiro pode agarrar. Segue o jogo.',
    marcas: [
      { id: 'indireto', rot: 'Tiro livre indireto', favor: 'B', alvo: 'Paredão', texto: 'Biluga aponta para a própria cabeça, repetidas vezes. Fica ambíguo.', manchete: 'Lateral usa a cabeça e é punido pela novidade', post: ['@biluga_lateral', 'braço não, perna não, cabeça não. SOBROU O QUÊ'] },
      { id: 'segue', rot: 'Segue o jogo', certo: 1, alvo: 'Paredão', texto: 'O Baixada cerca você pedindo recuo. Você bate na própria testa, explicando. Eles concordam com o gesto.', manchete: 'Juiz mostra a testa e encerra a discussão', post: ['@regra_na_unha', 'cabeça PODE. alguém enquadra essa súmula'] },
      { id: 'penalti', rot: 'Pênalti', gol: 'B', favor: 'B', alvo: 'Paredão', texto: 'Mão do goleiro, na área do goleiro. O Baixada bate rápido, antes que você pense melhor.', manchete: 'Árbitro marca pênalti por goleiro ter sido goleiro', post: ['@poeirao_raiz', 'proibiram o goleiro. é oficial.'] }]
  }
});
