/* Partida com times de verdade: competições de 2026, uniformes e craques em versão trocadilho.
   Sem escudos, patrocínios ou nomes reais de jogadores. Paródia sem ligação com clubes, atletas ou entidades. */

/* Cores: P preto, B branco, V vermelho, G verde, A azul, M marinho, C celeste, Y amarelo, L laranja, R grená, X roxo, D dourado, N marrom, K creme, T azul-piscina */
const TINTA = { P: '#1b191e', B: '#f7f4ea', V: '#c9202b', G: '#0b7a3d', A: '#1c49ab', M: '#13254f', C: '#79bfe9', Y: '#ffcf1f', L: '#ef7a1c', R: '#7b1d35', X: '#5d2d93', D: '#d2a12a', N: '#5c3422', K: '#f2e4c2', T: '#1c8dce' };

/* id | nome | artigo (o/a) | desenho | cores da camisa | calção | meia
   desenhos: liso, listras (em pé), faixas (deitadas), faixa (uma no peito), diagonal, mangas, tricolor (São Paulo), dupla (Coritiba) */
const CLUBES = Object.fromEntries(`
fla|Flamengo|o|faixas|VP|B|V
pal|Palmeiras|o|liso|GB|B|G
flu|Fluminense|o|listras|RGB|B|B
vas|Vasco|o|diagonal|PB|P|P
bot|Botafogo|o|listras|PB|P|P
cor|Corinthians|o|liso|BP|P|B
sao|São Paulo|o|tricolor|BVP|B|B
san|Santos|o|liso|BP|B|B
rbb|Bragantino|o|liso|BV|B|B
mir|Mirassol|o|liso|YG|G|Y
cam|Atlético-MG|o|listras|PB|P|B
cru|Cruzeiro|o|liso|AB|B|A
gre|Grêmio|o|listras|TPB|P|B
int|Internacional|o|liso|VB|B|V
cap|Athletico-PR|o|listras|VP|P|P
cfc|Coritiba|o|dupla|BG|P|B
cha|Chapecoense|a|liso|GB|G|G
bah|Bahia|o|liso|BA|A|V
vit|Vitória|o|faixas|VP|P|V
rem|Remo|o|liso|MB|M|M
amg|América-MG|o|listras|GP|P|G
ath|Athletic|o|listras|PB|P|P
acg|Atlético-GO|o|faixas|VP|P|V
ava|Avaí|o|listras|AB|A|A
bsp|Botafogo-SP|o|listras|VPB|B|B
crb|CRB|o|liso|VB|B|V
cea|Ceará|o|listras|PB|P|B
cri|Criciúma|o|liso|YP|P|Y
cui|Cuiabá|o|liso|YG|G|Y
for|Fortaleza|o|faixas|AVB|A|A
goi|Goiás|o|liso|GB|B|G
juv|Juventude|o|listras|GB|B|G
lon|Londrina|o|listras|CB|A|B
nov|Novorizontino|o|listras|YP|P|Y
nau|Náutico|o|listras|VB|V|V
ope|Operário-PR|o|listras|PB|P|P
pon|Ponte Preta|a|diagonal|BP|P|B
sbe|São Bernardo|o|liso|YP|P|Y
spo|Sport|o|faixas|VP|P|V
vil|Vila Nova|o|liso|VB|B|V
edl|Estudiantes|o|listras|VB|P|B
cus|Cusco|o|liso|DP|P|D
dim|Ind. Medellín|o|liso|VA|A|V
nac|Nacional-URU|o|liso|BA|A|V
uni|Universitario|o|liso|KV|K|P
coq|Coquimbo Unido|o|listras|YP|P|Y
tol|Tolima|o|liso|RD|R|R
bol|Bolívar|o|liso|CB|C|C
lag|La Guaira|o|liso|LA|B|B
riv|Ind. Rivadavia|o|liso|AB|A|A
boc|Boca Juniors|o|faixa|AY|A|A
uca|U. Católica|a|faixa|BA|A|B
bar|Barcelona-EQU|o|liso|YP|P|Y
pen|Peñarol|o|listras|YP|P|P
sfe|Santa Fe|o|mangas|VB|B|V
pla|Platense|o|faixa|BN|N|B
cer|Cerro Porteño|o|listras|VA|B|A
jun|Junior|o|listras|VB|A|V
cri2|Sporting Cristal|o|liso|CB|C|C
ldu|LDU|a|liso|BV|B|B
lan|Lanús|o|liso|RB|R|R
alw|Always Ready|o|diagonal|BV|B|B
idv|Ind. del Valle|o|listras|PA|P|P
ros|Rosario Central|o|listras|AY|A|A
lib|Libertad|o|listras|PB|P|P
ucv|U. Central-VEN|a|liso|RY|R|R
str|The Strongest|o|listras|YP|P|P
tac|Dep. Táchira|o|listras|YP|P|Y
dma|2 de Mayo|o|liso|AB|B|A
ali|Alianza Lima|o|listras|AB|A|A
jup|Juventud-URU|o|liso|AV|A|A
uce|U. Católica-EQU|a|liso|CB|B|C
crb2|Carabobo|o|liso|RB|R|R
hua|Huachipato|o|listras|AP|P|P
liv|Liverpool-URU|o|listras|PA|P|P
ohi|O'Higgins|o|liso|CP|P|C
arg|Argentinos Jrs|o|liso|VB|V|V
npo|Nacional Potosí|o|diagonal|BV|P|B
gua|Guaraní-PAR|o|listras|YP|P|P
ame|América de Cali|o|liso|VB|V|V
tig|Tigre|o|faixa|AV|A|A
mac|Macará|o|liso|CB|B|C
aat|Alianza Atlético|o|liso|BA|A|B
cie|Cienciano|o|liso|VB|V|V
apc|Puerto Cabello|o|liso|AB|A|A
mil|Millonarios|o|liso|AB|B|A
bri|Boston River|o|listras|VG|V|V
slo|San Lorenzo|o|listras|AV|A|A
dcu|Dep. Cuenca|o|liso|VP|P|V
rec|Recoleta|o|liso|YP|P|Y
rac|Racing|o|listras|CB|M|B
car|Caracas|o|liso|VP|V|V
ipe|Ind. Petrolero|o|liso|VB|B|V
ptn|Palestino|o|listras|BVG|B|B
tor|City Torque|o|liso|CB|C|C
rie|Dep. Riestra|o|liso|PB|P|P
oli|Olimpia|o|faixa|BP|P|B
aud|Audax Italiano|o|liso|GB|B|G
bce|Barracas Central|o|listras|VB|V|V
rvp|River Plate|o|diagonal|BV|P|B
blo|Blooming|o|liso|CB|C|C
gbi|Guabirá|o|liso|VB|V|V
sab|Bulo Bulo|o|liso|GB|B|G
uch|U. de Chile|a|liso|AV|A|A
cob|Cobresal|o|liso|LB|B|L
anl|Atl. Nacional|o|listras|GB|B|G
buc|Bucaramanga|o|liso|YG|G|Y
lfc|Libertad-EQU|o|liso|LP|P|L
ore|Orense|o|liso|GY|G|G
gar|Dep. Garcilaso|o|liso|CB|B|C
mel|Melgar|o|listras|VP|P|P
tri|Trinidense|o|listras|AY|A|A
nas|Nacional-PAR|o|faixa|BAV|A|V
def|Defensor|o|liso|XB|B|X
rcm|Racing-URU|o|listras|GB|B|G
mon|Monagas|o|listras|AR|A|A
met|Metropolitanos|o|liso|XB|X|X
`.trim().split('\n').map(l => { const [id, nome, art, p, c, calcao, meia] = l.split('|'), [c1, c2, c3] = [...c].map(x => TINTA[x]); return [id, { id, nome, art, p, c1, c2, c3: c3 || c2, calcao: TINTA[calcao], meia: TINTA[meia] }]; }));

/* Segundo uniforme de quem não se resolve com o branco padrão: desenho | cores | calção | meia */
const RESERVAS = Object.fromEntries(`
sao|listras|VPB|P|P
san|listras|PB|P|P
cor|liso|PB|B|P
bah|listras|AVB|A|A
cfc|liso|GB|G|G
vas|diagonal|BP|B|B
rvp|liso|VB|V|V
uca|liso|AB|A|A
oli|liso|PB|P|P
nac|liso|VB|V|V
ldu|liso|AB|A|A
`.trim().split('\n').map(l => { const [id, p, c, a, m] = l.split('|'), [c1, c2, c3] = [...c].map(x => TINTA[x]); return [id, { p, c1, c2, c3: c3 || c2, calcao: TINTA[a], meia: TINTA[m] }]; }));

const LIGAS = {
  a: { nome: 'Série A', ids: 'cam cap bah bot rbb cha cor cfc cru fla flu gre int mir pal rem san sao vas vit' },
  b: { nome: 'Série B', ids: 'amg ath acg ava bsp cea crb cri cui for goi juv lon nau nov ope pon sbe spo vil' },
  l: { nome: 'Libertadores', ids: 'fla edl cus dim nac uni coq tol flu bol lag riv boc cru uca bar pen cor sfe pla pal cer jun cri2 ldu lan alw mir idv ros lib ucv str tac dma ali jup uce crb2 hua liv ohi bah arg npo bot gua' },
  s: { nome: 'Sul-Americana', ids: 'ame tig mac aat cam cie apc jup sao mil bri ohi san slo dcu rec rac car ipe bot gre ptn tor rie oli vas aud bce rvp rbb blo crb2 gbi sab uch cob anl buc lfc ore gar mel tri nas def rcm mon met' }
};
for (const l of Object.values(LIGAS)) l.ids = l.ids.split(' ');

/* Craques. Ordem: goleiro, zagueiro, lateral, meia, ponta, centroavante. "-" = inventado pelo jogo.
   Visual: tom de pele 0-3, cabelo (p preto, c castanho, l loiro, r ruivo, g grisalho) e b barba, k careca, f faixa, G fortão. */
const CRAQUES = Object.fromEntries(`
fla|Rôssio 0pb|Léo Pereirão 1pbG|Vareta 0cb|Arrasca-Eita 0cb|Samuca Lindo 2p|Pedrada 1pb
pal|Carlão Miguelão 1pG|Gustavo Gol-mez 1pbG|Giaí, Giaí 0c|Andréas Pedreira 0cb|Marição 2p|Flaco Lopes 0c
flu|Fabião Eterno 1gG|Inácio Santo 2pG|Reneê 2kb|Ganso Maestro 1p|Canóbio 0c|Rúlqui 1pbG
vas|Léo Jardineiro 1p|Roberto Renan 2pG|Puma Rodrigues 1p|Tiago Mendão 2pb|André Gomes 3p|Davi Golias 2pG
bot|Gabriel Batistão 1pG|Ferra-Reis 0cbG|Alex Teles 0cb|Montorro 0c|Mateus Martinho 2p|Artur Cabraal 2pbG
cor|Hugo Souzão 3pG|Gustavão Henrique 1pG|Mateuzinho 2l|Garro-Bala 0c|Mênfis Depois 2pbf|Iúri Alberto 0c
sao|Rafa Paredão 1p|Sabinão 2pG|Vendell 2p|Danielzinho Pé 1p|Luciano Bravo 2pb|Calhéri 0pb
san|Brazinha 1p|Luan Pêras 2pG|Escobal 0pb|Rolaiser 0c|Ronyrústico 2p|Gabigolaço 1lb
rbb|Volpi Pintor 0cb|Gustavão Marques 2pG|Capixaba Jr 2p|Érico Ramirez 1p|Lucas Barbudo 1pb|Pitta-Pum 2pG
mir|Valter Muro 1cG|João Vitória 2pG|Reinaldão 2kb|Duda Meia 1p|Alessom 2p|Edson Cariocão 2p
cam|Everção 2pG|Ruan Trator 2pG|Renan Lódi 0c|Bernardinho 1p|Cuelho 0c|Cassierrão 3pG
cru|Otávio Muralha 1pG|Fabrício Brunão 2pG|Fagnerzinho 1pb|Mateus Pereirinha 1l|Arrôio 3p|Caio Jorjão 1p
gre|Everton Luva 1gG|Noriéga 1pG|Marlom Brando 2p|Vilassanti 1p|Amuzuzu 3p|Vinição Carlos 2pG
int|Mateus da Cunha 0cG|Mercadinho 1kbG|Bernabeu 0c|Alan Patrício 1pb|Carboneiro 3p|Alê Randro 1p
cap|Santinho 1p|Aguirrão 1pG|Esquivél 0c|João Cruzado 1p|Mendonça 2p|Viveiros 3pG
cfc|Pedro Ranger 1cG|Jaci Tarde 2pG|Bruno Melado 1p|Josuelo 0cb|Lavéga 0c|Breno Lopão 2p
cha|Andersão 1pG|Duda Doma 0cG|Bruno Pachequinho 1p|Giovane Augusto 2p|Garcês 1p|Túlio Edu 1pb
bah|Ronaldão Luva 1pG|Davi Duarte 2pG|Luciano Jubá 2p|Everton Ribeirinho 1pb|Érico Pulga 2l|William Zé 1pbG
vit|Lucas Arcanjão 1pG|Cacau 2pG|Luan Cândidato 1p|Mateuzinho Bahia 2p|Ériquinho 2p|Renêgol 2pb
rem|Marcelo Rangéu 1pG|Marlão 2pG|Marcelim 2p|Pikachuva 2p|Vítor Bom 1p|Jajá Volta 2l
nov|Jordí Muralhão 1pG|Edu Brócolis 1cG|Sanderzinho 2p|Rômulo e Remo 1cb|Bianquinho 1p|Robssom 2p
crb|Vitor Castanho 1p|Fábio Alemanha 0lbG|Rereda 2p|Danielzito 1c|Dadá Belo Monte 2pb|Mikael Jéquissom 2pG
spo|Tiago Coutão 1pG|Marcelo Ajuda 2pG|Felipim 2p|De Pena Leve 0cb|Barletão 2p|Perotinho 0cG
acg|Paulo Vitório 1pG|Adriano Martelo 2pG|Guilherme Galopes 1p|Terans Terês 0c|Giovany Suado 2p|Gustavo Coutim 1pG
ope|Vaguinerd 1cG|Miranda Lá 2pG|Mikael Doca 2p|Boschilinha 0c|Ailon Muski 2p|Caio Dantesco 1pG
goi|Tadeu Certo 1pbG|Lucas Ribeirão 2pG|Djalma Alma 3p|Lourençol 0cb|Pedrinho Pão 1p|Kadu Cado 2p
juv|Jandrêi 0cG|Rodrigo Sambou 2pG|Diogo Barbudo 1pb|Raízinho 2p|Fábio Limão 1p|Alisson Rubi 1pG
nau|Muriélio 0cbG|Gustavão Ríque 2pG|Arnaldão 2p|Uênderson 2p|Vini Aflito 2p|Paulo Sérgião 2kb
vil|Élton Leitinho 0cbG|Douglas Mentes 2pG|Will Formigão 1p|Marquinhos Gabi 1pb|André Luiz XV 2p|Janderzão 2pG
for|João Riacho 1pG|Tomás Cardume 0cG|Kaio Ríque 2p|Rodriguindo 1p|Luiz Fernandim 2p|Miritelha 0cb
ava|Bruno Ferradura 1pG|Reinaldo Pra Lá 2pG|João Vitrola 2p|Daniel Penhasco 1p|Jean Lucas Tá 2p|Vizeuzão 1pG
amg|Bruno Abrigo 1pG|Rafa Barcelona 1cG|Ostchegou 0c|Gui Parede 1p|Segóvia Já 0c|Bigode Grosso 1pb
bsp|Victor Souza Aí 1pG|Éricsson 2pG|Patrick Break 1c|Morélli 0cb|Quelvinho 2p|Rígor Gol 2pG
cea|Ricardão Luva 1pG|Luiz Oitavo 2pG|Bráian 2p|Mélqui 1p|Luca Lá 1p|Saulo Minério 2pb
cri|Áirton Ayrton 1cbG|Castanhão 0cbG|Marcelo Hermético 0c|Oteiro 1p|Vaguininho 2p|Iúri Tanque 2pG
cui|João Carlão 2pG|João Basta 1pG|Igor Inocente 1p|Pepê Legal 2p|Jean Dias Úteis 2p|Fábio Gomão 2pG
lon|Koslinsky 0cG|Iago Lincôm 2pG|Rafa Monteirão 1p|João Taverna 1p|Iago Tele 2p|Igor Baía 2pG
pon|Vini Ferrári 1cG|Gabriel Cará 2pG|Danilo Barcelona 1cb|Élviz Presley 1pb|Davi da Hora 2p|Brandãozão 2pG
sbe|Alex Asas 1gbG|Gemerson 3pG|Pará Pará 2p|Lucas Fernandão 1p|Pedrinho Pá 1p|Fabrício Danone 2pb
ath|Luan Pólen 1cG|Lucas Beleza 1pG|Douglas Silvo 2p|Jota Jota 1p|Ian Lucro 2p|Max Mínimo 2pG
boc|Monteiro Luva 2pG|Di Lolo 0cG|Lauta Brancão 0c|Paredón 0cb|Vila Velha 3p|Merentião 0cb
rvp|Beltranco 0cG|Ota-Mendes 0pbG|Acunhado 0cb|Almadinha 0c|Correinha 1p|Driblussi 0cb
ros|Vérner Erro 0lG|Avilão 1pG|Coronel Sargento 1p|Di Maravilha 0p|Campássio 3p|Copette 0cbG
edl|Musleira 0gb|-|-|-|-|-
lan|-|-|-|Marcelim Moreno 0c|Toto Sálvia 0cb|-
riv|-|-|-|-|-|Arcebispo 1pG
uca|Bernedão 0cG|Gary Medalha 1pf|-|-|Montes e Vales 1p|Zampedrada 0cbG
pen|Uóchinton Guerra 0pbG|Maxi Oliveirão 1pG|-|Léo Canhotinha 0c|Abel Pipoca 2kb|Arezão 0cG
cer|Rofô 0cG|Velasquinho 1pG|Chaparrito 1p|Piris da Moto 1pb|Iturbinho 0p|Vegetal 0gG
jun|Silveirão 0cG|Penha Dura 3pG|Suarinho 3p|Rio Abaixo 2p|Teo Gutinho 2pb|Luís Murão 2pG
sfe|-|-|-|-|-|Rodaléguas 3pG
cri2|-|-|-|Iotubo 1p|-|Pirata Barquinho 0cb
uni|Romerito 1cG|Riverão 1pG|Andy Polar 2p|Conchinha 1p|Edinho Floris 1p|Valerão 1pG
ali|Duartão 1cG|-|-|-|Érique Castelo 3p|Girótti Tudo 0cG
bol|Carlos Lâmpada 0cG|-|-|-|-|-
ldu|-|Ricardo A-Dez 3pG|-|-|-|-
lib|-|-|-|-|-|Melgarrejo 1pb
idv|-|-|-|-|-|Carlos Gonzalão 1pG
dim|-|-|-|-|-|Frisbizão 0lG
nac|Luís Me Ria 3pG|Coutchão 0cG|Anchietinha 1p|Bógio Uógui 0cb|-|Maxi Gomão 0pbG
oli|Olveirão 0cG|-|Tim Pênalti 0c|-|-|-
uch|Castelão 1cG|-|-|Arranguinho 1pb|Assadinho 0c|Edu Vargão 1p
bar|Contrera Tudo 1pG|-|Byron Poeta 3p|-|-|-
anl|-|-|-|Jaime Rodrigues 1c|Marlos Moreninho 2p|-
mil|-|-|-|-|-|Falcão Grisalho 1gb
`.trim().split('\n').map(l => { const [id, ...js] = l.split('|'); return [id, js]; }));

/* Para completar elencos sem craque conhecido: nomes inventados, com sotaque local. */
const INVENTADOS = {
  br: ['Pancada', 'Tampinha', 'Pipoca', 'Magrão', 'Rodinho', 'Carlão Laje', 'Dudu Canela', 'Bira Ventania', 'Nenê Trator', 'Bigode', 'Xandão', 'Juca Bala', 'Canhota', 'Foguinho', 'Tatu', 'Berinjela', 'Marreta', 'Catraca', 'Sorriso', 'Batata'],
  es: ['Tanque Rojas', 'Pulga Benítez', 'Chino Quiroga', 'Flaco Medina', 'Toro Cáceres', 'Loco Ibarra', 'Beto Paz', 'Pichón Vera', 'Mago Salas', 'Tuerca Nadal', 'Tigre Ocampo', 'Zurdo Peña', 'Ratón Duarte', 'Canario Ríos', 'Lobo Luna', 'Colo Barrios', 'Muñeco Soto', 'Rayo Pinto', 'Piojo Ledesma', 'Gringo Funes']
};
/* Papéis dos personagens fixos dos lances: posição no elenco acima */
const PAPEL = { goleiroa: 0, goleirob: 0, marcao: 1, muralha: 1, tonhao: 2, biluga: 2, meia: 3, gabiru: 4, ala: 4, juninho: 5, pivo: 5 };
const APELIDO = { juninho: ['Juninho Flecha', 'Juninho'], gabiru: ['Gabirú'], biluga: ['Biluga'], muralha: ['Zé Muralha'], goleiroa: ['Paredão'], tonhao: ['Tonhão'], marcao: ['Marcão'], goleirob: ['Cabeção'] };
const LADO = { juninho: 'A', gabiru: 'A', biluga: 'A', muralha: 'A', goleiroa: 'A', tonhao: 'B', marcao: 'B', goleirob: 'B', ala: 'B', pivo: 'B' };
/* Com clubes reais ficam de fora as cenas de suborno e as que falam da família do jogador */
const FORA_DO_REAL = ['Parada para água', 'A aliança do Marcão'];
