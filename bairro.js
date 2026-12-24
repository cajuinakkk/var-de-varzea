/* O bairro entre os jogos: mapa, lugares, moradores e pistas. As regras de andar e conversar ficam em jogo.js.
   Mapa em unidades: x cresce para a direita-baixo, y para a esquerda-baixo. */
const MAPA = { larg: 46, alt: 38 };
/* prédios: canto x, y, largura, profundidade, altura, cor da frente, cor do lado, placa [texto, fundo, letra] */
const PREDIOS = [
  { id: 'casa', x: 4, y: 6, w: 5.4, d: 5, h: 4, c1: '#57a5a0', c2: '#3f8580', placa: ['Sua casa', '#fff6e6', '#24130c'] },
  { x: 11.4, y: 5.6, w: 5.6, d: 5.4, h: 5.4, c1: '#b8593a', c2: '#94432b', tijolo: 1 },
  { id: 'mercado', x: 27, y: 5.4, w: 6.4, d: 5.6, h: 4.2, c1: '#ffcd2b', c2: '#c88f0c', placa: ['Mercadinho 2 Irmãos', '#d9281e', '#fff6e6'] },
  { id: 'bar', x: 36.4, y: 5.6, w: 6, d: 5.4, h: 4, c1: '#d9281e', c2: '#8f150e', placa: ['Bar do Tião', '#1b3f9c', '#ffcd2b'] },
  { id: 'radio', x: 28, y: 20.5, w: 5.4, d: 5, h: 5.6, c1: '#7a3fb0', c2: '#55277f', placa: ['Rádio Várzea FM', '#fff6e6', '#55277f'], antena: 1 },
  { id: 'liga', x: 36.6, y: 20, w: 6, d: 5.5, h: 4.6, c1: '#e9e2d2', c2: '#bdb49e', placa: ['Liga Municipal', '#1b3f9c', '#fff6e6'] },
  { id: 'titular', x: 38, y: 32, w: 4.6, d: 4.4, h: 3.8, c1: '#5b5a63', c2: '#3c3b44', escuro: 1 },
  { x: 28, y: 32, w: 5.4, d: 4.6, h: 4.8, c1: '#e8b04a', c2: '#c48c2f' }
];
/* lugares onde dá para agir: ponto na calçada, em frente à porta */
const LUGARES = {
  casa: { nome: 'Sua casa', x: 6.6, y: 12.2 }, mercado: { nome: 'Mercadinho', x: 30.2, y: 12.2 }, bar: { nome: 'Bar do Tião', x: 39.4, y: 12.2 },
  feira: { nome: 'Pastel da Dona Neide', x: 17.4, y: 21.6 }, pelada: { nome: 'Campinho', x: 10, y: 29.4 }, radio: { nome: 'Rádio Várzea FM', x: 30.6, y: 26.8 },
  liga: { nome: 'Liga Municipal', x: 39.6, y: 26.8 }, titular: { nome: 'Casa do juiz titular', x: 40.2, y: 37.2 }
};
/* o que cada lugar oferece. gasta = usa um período do dia */
const ATIVIDADES = {
  feira: { img: 'o.pastel', texto: '"Chegou na hora! O ajudante sumiu de novo. Bota o avental, meu filho."', opcoes: [
    { rot: 'Fritar pastel até o fim da feira', gasta: 1, din: 60, ef: [-1, 0, 0, -4], resp: 'Três clientes pediram para revisar o recheio no VAR. Você cheira a óleo até quinta.' },
    { rot: 'Comer um pastel (R$ 12)', din: -12, ef: [0, 0, 0, 5], uma: 1, resp: 'De queijo. Por dois minutos, ninguém no mundo está impedido.' }] },
  pelada: { img: 'M.corre0', texto: 'As crianças param o jogo quando veem você. "Tio, apita pra gente? Mas apita direito, hein."', opcoes: [
    { rot: 'Apitar a pelada das crianças', gasta: 1, ef: [1, 6, 1, 5], resp: 'Placar final: 14 a 14. Ninguém reclamou de nada. Você quase chora no caminho de casa.' },
    { rot: 'Treinar corrida em volta do campinho', gasta: 1, ef: [0, 3, 0, 1], treino: 1, resp: 'Oito voltas. Na sétima, o Zidane passou por você de costas. Suas pernas vão lembrar disso no próximo jogo.' }] },
  radio: { img: 'T.mega', texto: '"Estamos AO VIVO! Os telefones não param. A maioria é a mesma pessoa."', opcoes: [
    { rot: 'Dar entrevista', gasta: 1, ef: [6, -1, 0, -5], resp: 'Você falou bem. O locutor perguntou onde você mora, no ar, e respondeu por você.' },
    { rot: 'Gravar vinheta (R$ 45)', gasta: 1, din: 45, ef: [1, -3, 0, 2], resp: '"Rádio Várzea, apita mais alto!" Vai tocar de meia em meia hora até o fim dos tempos.' }] },
  liga: { img: 'i.int', texto: 'Uma sala, um ventilador e uma pilha de súmulas de 1998. A secretária pede que você não encoste em nada.', opcoes: [
    { rot: 'Revisar as súmulas', gasta: 1, ef: [1, 0, 8, -2], resp: 'Você corrige quarenta erros, onze deles seus. A secretária oferece uma bala.' },
    { rot: 'Estudar a regra na biblioteca', gasta: 1, ef: [3, 4, 0, -4], resp: 'A biblioteca é um livro. Você lê duas vezes.' }] },
  bar: { img: 'V.festa', texto: 'O Tião abaixa a televisão quando você entra. "Senta aí, professor. Hoje ninguém fala de futebol." Todo mundo fala de futebol.', opcoes: [
    { rot: 'Tomar um refrigerante com o pessoal (R$ 15)', gasta: 1, din: -15, ef: [1, -2, -1, 12], resp: 'Você contou a do cachorro. Eles contaram a sua do pênalti, só que melhor.' },
    { rot: 'Jogar dominó valendo', gasta: 1, ef: [0, 1, -3, 3], aposta: 40, resp: '' }] },
  titular: { img: 'S.para', texto: 'A porta está trancada. Pela janela dá para ver a mesa posta, um uniforme passado e um relógio parado aos 44 minutos.', opcoes: [
    { rot: 'Bater na porta', ef: [0, 0, 0, -4], uma: 1, resp: 'Alguém bate de volta, do lado de dentro, no mesmo ritmo.' }] }
};
/* onde encontrar quem mandou recado */
const ENCONTROS = { 'Mãe': ['casa', 'i.celular'], 'Presidente do clube': [24.8, 13, 'P'], 'Rádio Várzea FM': ['radio', 'T'], 'Número desconhecido': [18.6, 13, 'i.celular'], 'Cleitinho do VAR': [25.4, 27.6, 'V'], 'Gabirú': [15.6, 27.6, 'A'], 'Dona Neide': ['feira', 'i.rep'], 'Corregedoria da liga': ['liga', 'i.int'] };
const MORADORES = [
  { x: 14, y: 13, time: 'A', tipo: 2, falas: ['Foi pênalti, viu?', 'Bom dia, ladrão. Digo, professor.', 'Minha sogra apita melhor.'] },
  { x: 34.6, y: 13.4, time: 'B', tipo: 5, falas: ['Meu cunhado viu você no mercado. Comprou arroz.', 'Domingo tem que dar mais acréscimo.', 'Eu também seria juiz, mas tenho amigos.'] },
  { x: 25, y: 22, time: 'A', tipo: 7, falas: ['O poste três tá fazendo barulho de novo.', 'Quinta-feira eu ouvi um apito. Três da manhã.', 'Não olha para trás, não. Brincadeira.'] },
  { x: 35, y: 29.6, time: 'B', tipo: 6, falas: ['Essa casa aí? Ninguém entra. Ninguém sai, também.', 'Ele sempre pedia mais um minuto.', 'O relógio dele parou aos 44.'] },
  { x: 8.6, y: 24.6, time: 'M', tipo: 0, falas: ['Tio, me dá um cartão?', 'A bola é minha.', 'Eu vou ser VAR quando crescer.'] },
  { x: 21, y: 20.4, time: 'V', tipo: 0, falas: ['Professor, a bateria tá em 3%. Sempre.', 'Filmei um cachorro impedido hoje.', 'Pastel e VAR: melhor emprego.'] }
];
/* O mistério do juiz titular: uma pista por visita, escondida em lugares diferentes. Com 4, abre o sétimo final */
const PISTAS = [
  { x: 19.2, y: 8.2, img: 'i.aut', nome: 'Um apito com iniciais', texto: 'As iniciais são do juiz titular. Está quente, como se alguém tivesse acabado de usar.' },
  { x: 2.4, y: 33.6, img: 'i.caderno', nome: 'Uma súmula incompleta', texto: 'Data: quinta-feira. Placar: 0 a 0. No campo "minutos finais", ele escreveu e riscou: "falta um".' },
  { x: 44.2, y: 16.4, img: 'i.celular', nome: 'Um celular trincado', texto: 'Só tem uma gravação. Torcida gritando, luz caindo, e a voz dele: "Calma. Eu ainda não apitei o final."' },
  { x: 35, y: 35.6, img: 'i.livro', nome: 'O livro de regras dele', texto: 'Uma frase sublinhada: "O tempo pode ser aumentado pelo árbitro, mas não reduzido." Na margem: "então eu espero".' },
  { x: 25.4, y: 3, img: 'i.oculos', nome: 'Os óculos dele', texto: 'Você põe os óculos. O bairro está igual, mas tem um homem parado no círculo central, olhando o relógio.' }
];
FINAIS.titular = { img: 'S.para', nome: 'O último minuto', manchete: 'Jogo de quinta-feira termina, com semanas de atraso', texto: 'Meia-noite, campo vazio. Ele está no círculo central, esperando. A luz caiu naquela quinta antes do apito final, e ele não ia embora sem terminar o serviço. Você levanta a placa: +1. Vocês dois apitam juntos. Pela primeira vez em semanas, o relógio dele anda. "Boa arbitragem", diz, e sai pelo portão. A rua inteira dorme bem.' };

const Bairro = (() => {
  const { iso } = Campo, A = 12, nova = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const OX = 560, OY = 90, MW = 1260, MH = 700; let chao = null;
  let sem = 11; const rnd = () => (sem = sem * 16807 % 2147483647) / 2147483647;
  const ARVORES = [[2.6, 13.2], [19, 11.2], [25.6, 9.4], [44.4, 11], [3, 20.6], [18.6, 32.4], [26, 30], [44.6, 28.6], [2.6, 30.6], [35, 18.9]];
  const POSTES = [[10.4, 13.6], [20.6, 13.6], [34.8, 12.8], [44, 13.4], [19.6, 25], [25.4, 19.4], [35, 28.4], [44.4, 31.4], [6, 20.4]];
  const FIXOS = [{ img: 'o.pastel', x: 16, y: 20.4 }, { img: 'o.muro', x: 7, y: 35.6 }, { img: 'o.alambrado', x: 13.6, y: 35.4 }, { img: 'o.banco', x: 14.4, y: 24.4 }, { img: 'o.caixa', x: 43.6, y: 36 }];
  const solidos = [...PREDIOS, { x: 14.6, y: 19.4, w: 2.8, d: 1.3 }, { x: 5, y: 35, w: 4.6, d: .8 }, { x: 11.6, y: 34.9, w: 4.4, d: .8 }];
  function bate(x, y) { if (x < .8 || y < 1.2 || x > MAPA.larg - .8 || y > MAPA.alt - .4) return true; return solidos.some(b => x > b.x - .45 && x < b.x + b.w + .45 && y > b.y - .45 && y < b.y + b.d + .45); }
  function anda(o, dx, dy) { if (!bate(o.x + dx, o.y)) o.x += dx; if (!bate(o.x, o.y + dy)) o.y += dy; }
  function monta() {
    sem = 11; const c = nova(MW * 2, MH * 2), g = c.getContext('2d'); g.fillStyle = '#6d8a45'; g.fillRect(0, 0, MW * 2, MH * 2); g.setTransform(2, 0, 0, 2, OX * 2, OY * 2);
    const quad = (cor, x, y, w, d) => { g.fillStyle = cor; g.beginPath(); [[x, y], [x + w, y], [x + w, y + d], [x, y + d]].forEach(([a, b], i) => g[i ? 'lineTo' : 'moveTo'](...iso(a, b))); g.fill(); };
    quad('#7d9a4f', -1, -1, 48, 40);
    for (const [x, y, w, d] of [[1, 2, 18.6, 11.4], [25, 2, 20.4, 11.4], [25, 19, 20.4, 9.6], [25, 31.4, 20.4, 7]]) quad('#c9bfa8', x, y, w, d); // quadras calçadas
    for (const [x, y, w, d] of [[1, 2, 18.6, 11.4], [25, 2, 20.4, 11.4], [25, 19, 20.4, 9.6], [25, 31.4, 20.4, 7]]) { g.strokeStyle = 'rgba(90,76,56,.28)'; g.lineWidth = .6; for (let i = 0; i <= w; i += 1.6) { g.beginPath(); g.moveTo(...iso(x + i, y)); g.lineTo(...iso(x + i, y + d)); g.stroke(); } for (let i = 0; i <= d; i += 1.6) { g.beginPath(); g.moveTo(...iso(x, y + i)); g.lineTo(...iso(x + w, y + i)); g.stroke(); } }
    quad('#4b4a50', -1, 14, 48, 4.4); quad('#4b4a50', 20.4, -1, 4, 40); quad('#4b4a50', 24, 28.8, 23, 2.4);
    g.fillStyle = '#ffcd2b'; for (let x = 0; x < 46; x += 2.4) if (x < 19.6 || x > 24.4) quad('#e8c33a', x, 16.1, 1.2, .18); for (let y = 0; y < 38; y += 2.4) if (y < 13.4 || y > 18.6) quad('#e8c33a', 22.3, y, .18, 1.2);
    for (let i = 0; i < 6; i++) { quad('#f3eee2', 19, 14.3 + i * .7, 1.1, .36); quad('#f3eee2', 24.8, 14.3 + i * .7, 1.1, .36); }
    quad('#c66335', 2, 21.6, 15.6, 12.4); quad('#d57a47', 6.6, 25, 6, 5.6); // campinho
    const linha = (x1, y1, x2, y2) => { const n = Math.hypot(x2 - x1, y2 - y1) * 8; for (let i = 0; i < n; i++) if (rnd() > .16) { const [x, y] = iso(x1 + (x2 - x1) * i / n, y1 + (y2 - y1) * i / n); g.fillStyle = '#fff6e6'; g.fillRect(x, y, 2, 1.4); } };
    linha(2.6, 22.2, 17, 22.2); linha(2.6, 33.4, 17, 33.4); linha(2.6, 22.2, 2.6, 33.4); linha(17, 22.2, 17, 33.4); linha(9.8, 22.2, 9.8, 33.4);
    for (let i = 0; i < 1500; i++) { const x = rnd() * 48 - 1, y = rnd() * 40 - 1, [a, b] = iso(x, y), rua = (y > 14 && y < 18.4) || (x > 20.4 && x < 24.4), terra = x > 2 && x < 17.6 && y > 21.6 && y < 34; g.fillStyle = rua ? ['#55545b', '#434248'][i % 2] : terra ? ['#a44b26', '#dc8a57'][i % 2] : ['rgba(70,90,40,.35)', 'rgba(255,255,240,.25)'][i % 2]; g.fillRect(a, b, 2, 1); }
    chao = c; for (const b of PREDIOS) b.fig = predio(b);
  }
  function predio(b) { // desenha o prédio num canvas próprio, para poder ficar na frente ou atrás do juiz
    const H = b.h * A, L = (b.w + b.d) * A, c = nova((L + 8) * 2, (L / 2 + H + 40) * 2), g = c.getContext('2d'), ox = b.d * A + 4, oy = H + 34; g.setTransform(2, 0, 0, 2, ox * 2, oy * 2);
    const face = (lado, fn) => { const [x, y] = lado ? iso(b.w, b.d) : iso(0, b.d); g.save(); g.transform(1, lado ? -.5 : .5, 0, 1, x, y - H); fn((lado ? b.d : b.w) * A, H); g.restore(); };
    const jan = (u, v, w = 13, h = 13) => { g.fillStyle = '#24130c'; g.fillRect(u, v, w, h); g.fillStyle = b.escuro ? '#16161c' : '#8fc3de'; g.fillRect(u + 1.5, v + 1.5, w - 3, h - 3); g.fillStyle = '#24130c'; g.fillRect(u + w / 2 - .6, v, 1.2, h); };
    const parede = (cor, L, H) => { g.fillStyle = cor; g.fillRect(0, 0, L, H); if (b.tijolo) { g.fillStyle = 'rgba(40,12,4,.24)'; for (let v = 4; v < H; v += 4) { g.fillRect(0, v, L, .8); for (let u = v % 8 ? 0 : 4; u < L; u += 8) g.fillRect(u, v - 4, .8, 4); } } g.fillStyle = 'rgba(0,0,0,.16)'; g.fillRect(0, H - 6, L, 6); };
    face(1, (L, H) => { parede(b.c2, L, H); jan(L * .22, H * .36); jan(L * .6, H * .36); });
    face(0, (L, H) => {
      parede(b.c1, L, H); const px = L / 2 - 8; g.fillStyle = '#24130c'; g.fillRect(px, H - 27, 16, 27); g.fillStyle = b.escuro ? '#2b1a14' : b.id ? '#8b5a2b' : '#6b4a34'; g.fillRect(px + 1.5, H - 25.5, 13, 25.5); g.fillStyle = '#ffcd2b'; g.fillRect(px + 11, H - 13, 2, 2);
      if (b.escuro) { g.fillStyle = '#6b4a34'; g.save(); g.translate(L / 2, H - 14); g.rotate(.5); g.fillRect(-13, -1.6, 26, 3.4); g.rotate(-1); g.fillRect(-13, -1.6, 26, 3.4); g.restore(); }
      jan(L * .1, H - 26); jan(L * .9 - 13, H - 26); if (b.h > 5) { jan(L * .15, 9); jan(L * .62, 9); }
      if (b.placa) { const [t, f, l] = b.placa, y = b.h > 5 ? H - 45 : 5; g.fillStyle = '#24130c'; g.fillRect(3, y - 1, L - 6, 15); g.fillStyle = f; g.fillRect(4, y, L - 8, 13); g.fillStyle = l; g.font = '400 13px "Jersey 10", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, L / 2, y + 7, L - 12); }
    });
    g.fillStyle = b.escuro ? '#2a2930' : '#a8a49c'; g.beginPath(); [[0, 0], [b.w, 0], [b.w, b.d], [0, b.d]].forEach(([x, y], i) => { const [p, q] = iso(x, y); g[i ? 'lineTo' : 'moveTo'](p, q - H); }); g.fill(); g.strokeStyle = 'rgba(36,19,12,.5)'; g.lineWidth = 1; g.stroke();
    const [mx, my] = iso(b.w / 2, b.d / 2); if (b.antena) { g.strokeStyle = '#24130c'; g.lineWidth = 2; g.beginPath(); g.moveTo(mx, my - H); g.lineTo(mx, my - H - 32); g.moveTo(mx - 9, my - H - 24); g.lineTo(mx + 9, my - H - 24); g.moveTo(mx - 6, my - H - 30); g.lineTo(mx + 6, my - H - 30); g.stroke(); } else if (!b.escuro) Campo.carimba(g, 'o.caixa', mx, my - H + 5, 2);
    return { c, w: c.width / 2, h: c.height / 2, ox, oy };
  }
  const escuro = nova(4, 4);
  /* c = {juiz, gente:[], pistas:[], marcas:[{x,y,cor}], cam, t, noite, perto} */
  function desenha(ctx, W, H, c, k) {
    if (!chao) return; ctx.setTransform(k, 0, 0, k, 0, 0); const cx = Math.round((W / 2 - c.cam[0]) * k) / k, cy = Math.round((H / 2 - c.cam[1]) * k) / k, P = (x, y) => { const [a, b] = iso(x, y); return [cx + a, cy + b]; };
    ctx.fillStyle = '#6d8a45'; ctx.fillRect(0, 0, W, H); ctx.imageSmoothingEnabled = false; ctx.drawImage(chao, cx - OX, cy - OY, MW, MH); ctx.imageSmoothingEnabled = true;
    for (const m of c.marcas) { const [x, y] = P(m.x, m.y), r = 11 + Math.sin(c.t * 4) * 2; ctx.strokeStyle = m.cor; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(x, y, r * 1.5, r * .75, 0, 0, 7); ctx.stroke(); }
    const j = c.juiz, tudo = [...PREDIOS.map(b => ({ s: b.x + b.y + (b.w + b.d) / 2, predio: b })), ...ARVORES.map(([x, y]) => ({ s: x + y, x, y, arvore: 1 })), ...POSTES.map(([x, y]) => ({ s: x + y, x, y, poste: 1 })), ...[...FIXOS, ...c.pistas].map(o => ({ s: o.x + o.y, ...o })), ...[...c.gente, j].map(a => ({ s: a.x + a.y, ...a, gente: 1 }))].sort((a, b) => a.s - b.s);
    const letreiros = []; // nomes e falas ficam por cima de tudo
    for (const o of tudo) {
      if (o.predio) { const b = o.predio, f = b.fig, [x, y] = P(b.x, b.y); if (x + f.w < -60 || x - f.w > W + 60) continue; const atras = j.x < b.x + b.w && j.y < b.y + b.d, [a, d] = P(j.x, j.y), tapa = atras && a > x - f.ox && a < x - f.ox + f.w && d > y - b.h * A + Math.abs(a - x) * .5 && d < y - f.oy + f.h; ctx.globalAlpha = tapa ? .42 : 1; ctx.drawImage(f.c, x - f.ox, y - f.oy, f.w, f.h); ctx.globalAlpha = 1; continue; }
      const [x, y] = P(o.x, o.y); if (x < -90 || x > W + 90 || y < -40 || y > H + 150) continue; ctx.fillStyle = 'rgba(30,20,10,.3)';
      if (o.arvore) { ctx.beginPath(); ctx.ellipse(x, y, 20, 9, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#5a3b22'; ctx.fillRect(x - 3, y - 26, 6, 27); for (const [a, b, r, cor] of [[0, -40, 20, '#3e6b2a'], [-10, -36, 13, '#4f8434'], [9, -46, 13, '#5d9a3c'], [-3, -52, 11, '#76b24a']]) { ctx.fillStyle = cor; ctx.beginPath(); ctx.arc(x + a, y + b, r, 0, 7); ctx.fill(); } continue; }
      if (o.poste) { ctx.beginPath(); ctx.ellipse(x, y, 5, 2.4, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#24130c'; ctx.fillRect(x - 1.6, y - 62, 3.2, 62); ctx.fillRect(x - 1, y - 62, 13, 2.6); ctx.fillStyle = c.noite > .3 ? '#ffe9a0' : '#d8d2c0'; ctx.fillRect(x + 7, y - 60, 6, 3.4); continue; }
      if (o.img && !o.gente) { const sobe = o.pista ? 4 + Math.sin(c.t * 3) * 3 : 0; if (o.pista) { ctx.fillStyle = `rgba(255,236,150,${.25 + Math.sin(c.t * 5) * .15})`; ctx.beginPath(); ctx.ellipse(x, y, 16, 8, 0, 0, 7); ctx.fill(); } Campo.carimba(ctx, o.img, x, y - sobe, k, { dir: o.dir || 1 }); continue; }
      ctx.beginPath(); ctx.ellipse(x, y - 1, o.time === 'K' ? 40 : 13, o.time === 'K' ? 11 : 5, 0, 0, 7); ctx.fill(); let alt = 46;
      if (o.img) Campo.carimba(ctx, o.img, x, y - 6 - Math.abs(Math.sin(c.t * 4)) * 4, k); else { const corre = o.pose === 'corre', s = Campo.boneco(ctx, o, x, y - (corre ? [0, 3, 0, 2][o.q] : 0), k, corre ? [.05, 0, -.05, 0][o.q] : 0, c.t); alt = Math.min(s.h, 60); }
      if (o.nome || o.fala) letreiros.push([o, x, y, alt]);
    }
    for (const [o, x, y, alt] of letreiros) {
      if (o.nome) { ctx.font = '400 13px "Jersey 10", monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const w = ctx.measureText(o.nome).width; ctx.fillStyle = o.cor || '#24130c'; ctx.fillRect(x - w / 2 - 4, y - alt - 14, w + 8, 13); ctx.fillStyle = o.cor ? '#24130c' : '#fff6e6'; ctx.fillText(o.nome, x, y - alt - 7); }
      if (o.fala) { ctx.font = '500 9.5px Barlow, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const w = ctx.measureText(o.fala).width + 12, X = Math.max(w / 2 + 3, Math.min(W - w / 2 - 3, x)); ctx.fillStyle = '#24130c'; ctx.fillRect(X - w / 2 - 1.5, y - alt - 23.5, w + 3, 18); ctx.fillStyle = '#fff6e6'; ctx.fillRect(X - w / 2, y - alt - 22, w, 15); ctx.fillStyle = '#24130c'; ctx.fillText(o.fala, X, y - alt - 14); }
    }
    if (c.noite > 0) {
      if (escuro.width !== W || escuro.height !== H) { escuro.width = W; escuro.height = H; } const e = escuro.getContext('2d'); e.globalCompositeOperation = 'source-over'; e.clearRect(0, 0, W, H); e.fillStyle = c.noite < .5 ? `rgba(206,84,48,${c.noite * .7})` : `rgba(12,14,54,${c.noite * .78})`; e.fillRect(0, 0, W, H);
      if (c.noite >= .5) { e.globalCompositeOperation = 'destination-out'; const luz = (x, y, r, f) => { const q = e.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(0,0,0,${f})`); q.addColorStop(1, 'rgba(0,0,0,0)'); e.fillStyle = q; e.fillRect(x - r, y - r, r * 2, r * 2); }; for (const [a, b] of POSTES) { const [x, y] = P(a, b); luz(x + 8, y - 6, 74, .8); luz(x + 9, y - 58, 18, 1); } for (const b of PREDIOS) if (b.id && !b.escuro) { const [x, y] = P(b.x + b.w / 2, b.y + b.d + .6); luz(x, y - 14, 46, .7); } const [x, y] = P(j.x, j.y); luz(x, y - 16, 44, .5); }
      ctx.drawImage(escuro, 0, 0);
    }
  }
  return { monta, desenha, bate, anda };
})();
