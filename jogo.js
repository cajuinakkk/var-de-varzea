/* Fluxo da partida: abertura → (chamada → rolando → decisão → rodinha? → resultado) x 10 → final */
{
const $ = s => document.querySelector(s), app = $('#app'), painel = $('#painel'), tela = $('#tela'), ctx = tela.getContext('2d');
const ATR = [['rep', 'Reputação'], ['aut', 'Autoridade'], ['int', 'Integridade'], ['men', 'Saúde mental']];
const NOMES = { juninho: 'Juninho', tonhao: 'Tonhão', marcao: 'Marcão', gabiru: 'Gabirú', biluga: 'Biluga', muralha: 'Zé Muralha', presidente: 'Presidente', valdir: 'Seu Valdir', cachorro: 'Zidane', bandeira: 'Edmilson', pivo: 'Pivô', ala: 'Ala', goleiroa: 'Paredão', goleirob: 'Cabeção', titular: 'Juiz titular', kombi: 'Carro do ovo', gandula: 'Gandula' };
const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;
const guarda = { le(k, p) { try { return JSON.parse(localStorage.getItem(k)) ?? p; } catch { return p; } }, poe(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };

/* cada cena é [título, versão]; a versão 1 usa VARIANTES */
const CENAS = {}; [...LANCES, ...NOVOS, ...MAIS].forEach(l => CENAS[l.titulo] = l);
const ULTIMO = LANCES[9].titulo, sorteia = l => l.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(v => v[1]);
const cena = t => [t, VARIANTES[t] && Math.random() < .5 ? 1 : 0];
const base = { i: 0, a: 0, b: 0, par: 0, flags: {}, log: [], times: ['Poeirão', 'Baixada'], nivel: 0 };
/* 18 cenas por carreira: em cada jogo, dois lances de olho e uma confusão. As que o jogador ainda não viu vêm primeiro. */
function montaMonte() {
  const vistos = guarda.le('var-vistos', []), pega = (ev, n) => sorteia(sorteia(Object.keys(CENAS).filter(t => t !== ULTIMO && !!CENAS[t].evento === ev)).sort((a, b) => vistos.includes(a) - vistos.includes(b)).slice(0, n));
  const olho = pega(false, SEMANAS * 2), conf = pega(true, SEMANAS);
  return Array.from({ length: SEMANAS }, (_, i) => [olho[i * 2], olho[i * 2 + 1], conf[i]]).flat().map(cena);
}
function marcaVisto(t) { // lista completa recomeça, para a próxima carreira voltar a variar
  let v = guarda.le('var-vistos', []); if (!v.includes(t)) v.push(t);
  if (v.length >= Object.keys(CENAS).length - 1) v = [t]; guarda.poe('var-vistos', v);
}
const novo = () => ({ ...structuredClone(base), dif, rep: 40, aut: 50, int: 70, men: 80, bat: 3 + DIFICULDADES[dif].bat, lista: LANCES.map(l => cena(l.titulo)) });
const novaCarreira = () => ({ ...structuredClone(base), dif, carreira: 1, sem: 1, din: 60, itens: [], ligas: [], maxNivel: 0, jogos: [], tal: [], rep: 25, aut: 40, int: 70, men: 80, bat: 3, lista: [], monte: montaMonte(), recados: sorteia(RECADOS.map((_, i) => i)), passo: 'convoca' });
let jogo = [];
const semAcento = n => n.toLowerCase().normalize('NFD').replace(/[^a-z]/g, '');
const nomeia = tx => tx.replace(/Poeirão/g, '\u0001').replace(/Baixada/g, '\u0002').replace(/poeirao/g, '\u0003').replace(/baixada/g, '\u0004').replace(/\u0001/g, S.times[0]).replace(/\u0002/g, S.times[1]).replace(/\u0003/g, semAcento(S.times[0])).replace(/\u0004/g, semAcento(S.times[1]));
/* ---------- times reais ---------- */
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), media = k => { const n = /^(listras|faixas|diagonais|duas|baixo)$/.test(k.p) ? .45 : /^(finas|aros|peito)$/.test(k.p) ? .3 : .12, a = rgb(k.c1), b = rgb(k.c2); return a.map((v, i) => v * (1 - n) + b[i] * n); };
const longe = (a, b) => Math.hypot(...a.map((v, i) => v - b[i])), claro = h => { const [r, g, b] = rgb(h); return r * .3 + g * .59 + b * .11 > 150; };
function uniformes(a, b) { // se as camisas se confundem, o visitante joga de reserva
  const A = CLUBES[a], B = CLUBES[b]; if (longe(media(A), media(B)) > 74) return [A, B, false];
  const R = RESERVAS[b]; if (R && longe(media(A), media(R)) > 105) return [A, { ...R, nome: B.nome, art: B.art, id: b + '-reserva' }, true];
  const cor = [B.c2, B.c1].find(c => !claro(c)) || '#1b191e', op = longe(rgb('#f7f4ea'), media(A)) > 105 ? '#f7f4ea' : [cor, '#1b191e'].sort((x, y) => longe(rgb(y), media(A)) - longe(rgb(x), media(A)))[0], det = op === '#f7f4ea' ? cor : '#f7f4ea';
  return [A, { ...B, id: b + '-reserva' + op, p: 'liso', c1: op, c2: det, c3: det, tri: false, manga: null, gola: det, punho: null, aro: null, calcao: op, meia: op }, true];
}
const LUVAS = ['#ff8a1f', '#a6e22e', '#19b5c4', '#ffd21f', '#8a4fd0', '#e8508a', '#3b3f4c', '#e23b2e'];
function goleiros(A, B) { // camisas de goleiro que não se confundem com ninguém em campo
  const outros = [media(A), media(B), rgb('#17151a')], l = [...LUVAS].map(c => [c, Math.min(...outros.map(o => longe(o, rgb(c))))]).sort((a, b) => b[1] - a[1]), a = l[0][0], b = l.slice(1).find(x => longe(rgb(x[0]), rgb(a)) > 120)[0];
  return [a, b].map(c => ({ id: 'gol' + c, p: 'liso', c1: c, c2: '#17151a', c3: '#17151a', calcao: '#26242b', meia: c, gola: '#17151a' }));
}
const elencos = {};
function elenco(id) { // seis jogadores: craques conhecidos e, onde falta, inventados sempre iguais
  if (elencos[id]) return elencos[id]; let n = [...id].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261); const sorte = m => { n = n + 0x6D2B79F5 | 0; let t = Math.imul(n ^ n >>> 15, 1 | n); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) % m; };
  const br = LIGAS.a.ids.includes(id) || LIGAS.b.ids.includes(id), lista = INVENTADOS[br ? 'br' : 'es'], usados = new Set();
  return elencos[id] = [0, 1, 2, 3, 4, 5].map(i => {
    let j = CRAQUES[id]?.[i]; if (!j || j === '-') { let q = sorte(lista.length); while (usados.has(q)) q = (q + 1) % lista.length; usados.add(q); const ap = br ? lista[q].split(' ')[0] + ['', '', ' Jr', ' Baiano', ' Gaúcho', ' Mineiro', ' Carioca', ' Paulista'][sorte(8)] : lista[q].replace(/ \S+$/, ' ') + lista[sorte(lista.length)].split(' ').pop(); j = `${ap} ${sorte(br ? 4 : 3)}${'pppccg'[sorte(6)]}${sorte(3) ? '' : 'b'}${sorte(9) ? '' : 'k'}${i === 1 ? 'G' : ''}`; }
    const m = j.match(/^(.*) (\d)([a-zA-Z]*)$/);
    // sem traços conhecidos: monta um rosto próprio a partir do tom, do cabelo e do nome
    const v = m[3], t = +m[2], F = (l, p) => { const x = sorte(100); let s = 0; for (let n = 0; n < l.length; n++) { s += p[n]; if (x < s) return l[n]; } return ''; };
    const vis = FEICOES[m[1]] || [t, v.includes('k') ? 'careca' : t > 1 ? F(['raspado', 'curto', 'cacheado', 'dread', 'black', 'tranca'], [42, 18, 16, 9, 8, 7]) : F(['curto', 'topete', 'lado', 'raspado', 'cacheado', 'tras', 'franja', 'espetado'], [28, 16, 12, 16, 9, 7, 5, 7]), { p: 'preto', c: 'castanho', l: 'loiro', g: 'grisalho' }[[...v].find(x => 'pclg'.includes(x))] || 'preto', v.includes('b') ? F(['barba', 'cavanhaque'], [70, 30]) : F(['', 'cerrada', 'mosca'], [58, 34, 8]), F(['', 'fino', 'redondo', 'quadrado', 'queixo', 'comprido', 'largo'], [22, 16, 14, 14, 12, 12, 10]), F(['', 'nariz', 'batata', 'narizinho', 'adunco'], [36, 20, 18, 14, 12]), F(['', 'orelhudo', 'sobrancelha', 'olhinho', 'dentes'], [48, 14, 16, 12, 10]), F(['', 'degrade'], [40, 60]), F(['', 'alto', 'baixo'], [60, 20, 20]), v.includes('G') ? 'forte' : ''].join(' ');
    return { nome: m[1], corpo: i === 0 ? 'G' : 'A', vis };
  });
}
const semSinal = n => n.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
function batiza(L) { // troca os personagens fixos pelos craques dos clubes escolhidos
  if (!S.real) return L; let tx = JSON.stringify(L);
  for (const [id, ns] of Object.entries(APELIDO)) {
    const a = L.atores.find(a => a.id === id), lado = a && 'AB'.includes(a.time) ? a.time : LADO[id], j = elenco(S.real[lado === 'A' ? 0 : 1])[PAPEL[id]];
    for (const n of ns) tx = tx.split(n).join(j.nome); tx = tx.replace(new RegExp(`(@[a-z_]*)${semSinal(ns[ns.length - 1])}`, 'g'), '$1' + semSinal(j.nome));
  }
  S.real.forEach((id, i) => { if (CLUBES[id].art !== 'a') return; const n = S.times[i].replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); // concordância: do Ponte Preta → da Ponte Preta
    for (const [m, f] of [['do', 'da'], ['no', 'na'], ['ao', 'à'], ['pelo', 'pela'], ['o', 'a'], ['O', 'A'], ['Do', 'Da'], ['No', 'Na']]) tx = tx.replace(new RegExp(`(^|[^\\p{L}])${m} (?=${n})`, 'gu'), `$1${f} `);
    tx = tx.split(S.times[i] + ' inteiro').join(S.times[i] + ' inteira').split(S.times[i] + ' parece mais compacto, mais confiante e mais numeroso').join(S.times[i] + ' parece mais compacta, mais confiante e mais numerosa'); });
  const N = JSON.parse(tx); N.atores = N.atores.filter(a => a.id !== 'presidente'); return N;
}
const VARZEA = { // rostos dos personagens fixos da várzea
  juninho: '2 raspado loiro b-preto risco dentes brinco magro degrade', gabiru: '3 dread cavanhaque olhao baixo', biluga: '1 calvo preto barba ruga gordo batata', muralha: '3 careca barba quadrado forte alto', goleiroa: '2 curto cavanhaque quadrado forte alto', tonhao: '1 careca bigodao quadrado sobrancelha monocelha forte alto', marcao: '1 curto preto barbao largo sobrancelha forte alto brinco', goleirob: '0 curto ruivo redondo largo sarda bochecha gordo', meia: '1 tras castanho tiara fino cerrada', ala: '2 moicano platinado cavanhaque fino', pivo: '3 black largo batata forte'
};
function veste(a, i) { // corpo, uniforme e nome de cada boneco na partida real
  if (!S.real) { a.vis = VARZEA[a.id]; return a; } if (a.time === 'N') { const g = elenco(S.real[1])[0]; a.nome = g.nome; a.vis = g.vis; return a; } const lado = a.time === 'G' ? (/b$/i.test(a.id) ? 1 : 0) : a.time === 'A' ? 0 : a.time === 'B' ? 1 : -1; if (lado < 0) return a;
  const e = elenco(S.real[lado]), p = PAPEL[a.id], j = e[a.time === 'G' ? 0 : p ?? 1 + i % 5]; a.vis = j.vis; if (a.time !== 'G') a.corpo = j.corpo; else a.kit = (veste.kits?.ch === S.real.join() ? veste.kits : veste.kits = Object.assign(goleiros(...uniformes(...S.real)), { ch: S.real.join() }))[lado]; if (a.nome) a.nome = j.nome; return a;
}
function preparaJogo() { // monta os lances, as camisas e o campo da partida atual
  jogo = S.lista.map(([t, v]) => batiza(JSON.parse(nomeia(JSON.stringify(v ? { ...CENAS[t], ...VARIANTES[t] } : CENAS[t])))));
  const kits = S.real && uniformes(...S.real); Campo.times(...(kits || S.times)); Campo.monta(S.nivel);
  const [A, B] = kits ? kits.slice(0, 2).map(k => [k.c1, 0, 0, 0, claro(k.c1) ? '#24130c' : '#fff']) : S.times.map(n => TIMES[n]), p = $('#placar').style; p.setProperty('--ca', A[0]); p.setProperty('--ta', A[4]); p.setProperty('--cb', B[0]); p.setProperty('--tb', B[4]);
  $('#na').textContent = S.times[0]; $('#nb').textContent = S.times[1];
}
const lance = () => jogo[S.i] || jogo[jogo.length - 1] || LANCES[0], fim = () => S.i >= jogo.length - 1, tem = id => S.itens?.includes(id), talento = id => S.tal?.includes(id);
const reais = n => (n < 0 ? '−' : '') + 'R$ ' + Math.abs(n);
let dif = guarda.le('var-dificuldade', 'varzea'); if (!DIFICULDADES[dif]) dif = 'varzea';
const D = () => DIFICULDADES[S.dif] || DIFICULDADES.varzea; // salvos antigos não têm S.dif
let S = novo(), semTempo = guarda.le('var-sem-tempo', false), mudo = false;
let fase = 'abertura', t = 0, relogio = 0, juiz = { x: 12, y: 21, dir: 1, anda: 0 }, alvo = null, visao = 0, cam = [0, 160], bando = null, festa = 0, blecaute = false, viu = 0;
const teclas = new Set();
window.claude?.hot?.snapshot(() => fase === 'abertura' || !checkpoint ? {} : { S: checkpoint });
let checkpoint = null;

/* ---------- som ---------- */
let ac;
const som = tipo => {
  if (mudo) return;
  try {
    ac = ac || new AudioContext(); ac.resume();
    const n = ac.currentTime, bip = (f, i, d, forma = 'square', v = .05, f2 = f) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = forma; o.frequency.setValueAtTime(f, n + i); o.frequency.linearRampToValueAtTime(f2, n + i + d); g.gain.setValueAtTime(v, n + i); g.gain.exponentialRampToValueAtTime(.0001, n + i + d); o.connect(g).connect(ac.destination); o.start(n + i); o.stop(n + i + d); };
    const chia = (d, f, v) => { const b = ac.createBuffer(1, ac.sampleRate * d, ac.sampleRate), x = b.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / x.length); const s = ac.createBufferSource(), q = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; q.type = 'bandpass'; q.frequency.value = f; g.gain.value = v; s.connect(q).connect(g).connect(ac.destination); s.start(); };
    if (tipo === 'apito') for (let i = 0; i < 9; i++) bip(i % 2 ? 2350 : 2150, i * .035, .05);
    if (tipo === 'latido') { bip(420, 0, .1, 'sawtooth', .09, 190); bip(450, .2, .12, 'sawtooth', .09, 180); }
    if (tipo === 'vaia') chia(1.5, 320, .35);
    if (tipo === 'gol') chia(1.8, 900, .35);
    if (tipo === 'choque') { bip(60, 0, .5, 'sawtooth', .12); bip(3000, .1, .06); bip(50, .5, .9, 'triangle', .15, 20); }
    if (tipo === 'clique') bip(500, 0, .05, 'square', .03);
  } catch {}
};

/* ---------- posições ---------- */
const interp = (k, t) => {
  let i = 0; while (i < k.length - 1 && k[i + 1][0] <= t) i++;
  const a = k[i], b = k[i + 1] || a, f = b === a ? 0 : Math.max(0, (t - a[0]) / (b[0] - a[0]));
  return { v: a.map((n, j) => typeof n === 'number' ? n + ((typeof b[j] === 'number' ? b[j] : n) - n) * f : n), a, b, f };
};
const BASE = { A: [[7, 6], [9, 21], [17, 9], [18, 20], [26, 23]], B: [[37, 7], [35, 21], [27, 5], [28, 19], [18, 24]] };
function bolaEm(L, t) { const p = interp(L.bola, t).v; return { x: p[1], y: p[2], z: p[3] || 0 }; }
function atoresEm(L, t) {
  const bola = bolaEm(L, t), out = [];
  L.atores.forEach((a, i) => {
    const { v, a: k0, b: k1, f } = interp(a.k, t);
    const dx = k1[1] - k0[1], dy = k1[2] - k0[2], mexe = Math.hypot(dx, dy) > .3 && f < 1;
    let pose = k0[3] || (mexe ? 'corre' : 'para');
    if (k1 !== k0 && k1[3] && ['cai', 'carrinho', 'mao', 'puxa', 'bracos'].includes(k1[3]) && k1[0] - t < .22) pose = k1[3];
    if (pose === 'corre' && !mexe) pose = 'para';
    const lado = (mexe && dx - dy) || (bola.x - v[1]) - (bola.y - v[2]);
    out.push({ id: a.id, x: v[1], y: v[2], time: a.time, pose, tipo: NOMES[a.id] ? [...a.id].reduce((n, c) => n + c.charCodeAt(0), 0) : i + 1 + a.id.length, dir: lado >= 0 ? 1 : -1, q: Math.floor(t * 9 + i) % 4, nome: NOMES[a.id], poeira: ['cai', 'carrinho'].includes(pose) && L.T && t > L.T - .3 && t < L.T + .9 ? Math.max(.1, t - L.T + .3) : 0 });
  });
  for (const time of ['A', 'B']) {
    const n = 5 - L.atores.filter(a => a.time === time).length;
    BASE[time].slice(0, Math.max(0, n)).forEach(([x, y], i) => {
      const px = x + (bola.x - 22) * .28 + Math.sin(t * .9 + i * 2) * .7, py = y + (bola.y - 14) * .2 + Math.cos(t * .8 + i) * .7;
      out.push({ id: time + i, x: px, y: py, time, pose: L.evento && t >= L.dur ? 'para' : 'corre', tipo: i * 3 + (time === 'A' ? 0 : 2), dir: bola.x - bola.y > px - py ? 1 : -1, q: Math.floor(t * 6 + i) % 4 });
    });
    if (!L.atores.some(a => a.id === 'goleiro' + time.toLowerCase())) out.push({ id: 'g' + time, x: time === 'A' ? .9 : 43.1, y: 14 + (bola.y - 14) * .12, time: 'G', pose: 'para', tipo: 2, dir: time === 'A' ? 1 : -1, q: 0 });
  }
  return out.map(veste);
}

const objetosEm = (L, t) => (L.objetos || []).filter(o => t >= (o.de || 0));

/* ---------- o ângulo do juiz ---------- */
function enxerga(L, t) {
  const as = atoresEm(L, Math.min(t, L.T)), [p, q] = L.foco.map(id => as.find(a => a.id === id));
  if (L.modo === 'linha') {
    const d = Math.abs(juiz.x - q.x), longe = Math.hypot(juiz.x - q.x, juiz.y - q.y);
    const boa = (tem('oculos') ? 3 : 2) * D().visao * (talento('aguia') ? 1.15 : 1);
    return { n: d < boa && longe < 17 ? 2 : d < 5 ? 1 : 0, motivo: d >= boa ? (juiz.x < q.x ? 'fora da linha, avance' : 'fora da linha, recue') : 'longe demais', para: [q.x, q.y] };
  }
  const P = [(p.x + q.x) / 2, (p.y + q.y) / 2], vx = P[0] - juiz.x, vy = P[1] - juiz.y, d = Math.hypot(vx, vy) || .1;
  const e = Math.hypot(...L.eixo), sen = Math.abs(vx * L.eixo[1] - vy * L.eixo[0]) / (d * e);
  const perto = d < 2.2 ? .5 : d < 10 ? 1 : Math.max(.15, 1 - (d - 10) / 11), lado = .3 + .7 * Math.min(1, sen * 1.25);
  const tapa = as.some(a => { if (L.foco.includes(a.id)) return false; const ax = a.x - juiz.x, ay = a.y - juiz.y, f = (ax * vx + ay * vy) / (d * d); return f > .08 && f < .88 && Math.hypot(ax - vx * f, ay - vy * f) < .75; });
  const s = perto * lado * (tapa ? .5 : 1) * (tem('oculos') ? 1.22 : 1) * D().visao * (talento('aguia') ? 1.1 : 1);
  return { n: s > .64 ? 2 : s > .36 ? 1 : 0, motivo: tapa ? 'tem gente na frente' : perto < lado ? (d < 2.2 ? 'perto demais' : 'longe demais') : 'olhe de lado', para: P };
}

/* ---------- laço ---------- */
let W = 400, H = 300, esc = 2, nit = 2; // esc: css por unidade; nit: pixels reais por unidade
const mede = () => { const r = tela.getBoundingClientRect(); esc = (r.width < 560 ? 1.4 : Math.max(2, r.width / 460)) * (fase === 'vestiario' ? (r.width < 560 ? 1.05 : 1.4) : 1); if (fase === 'abertura') esc = r.width < 560 ? 1.5 : Math.max(2.1, Math.min(3, r.width / 520)); if (fase === 'vestiario') esc = Math.max(.9, Math.min(esc, r.height / 226)); W = Math.max(120, Math.round(r.width / esc)); H = Math.max(100, Math.round(r.height / esc)); nit = esc * Math.min(2, devicePixelRatio || 1); const pw = Math.round(W * nit), ph = Math.round(H * nit); if (tela.width !== pw) tela.width = pw; if (tela.height !== ph) tela.height = ph; };
const olhoRO = new ResizeObserver(mede); olhoRO.observe(tela);
let antes = 0;
function quadro(agora) {
  const dt = Math.min(.05, (agora - antes) / 1000 || 0); antes = agora; relogio += dt; festa = Math.max(0, festa - dt);
  const L = lance();
  if (fase === 'rolando') {
    move(dt); t += dt;
    if (L.foco) {
      const v = enxerga(L, t); visao = v; const o = $('#olho'); o.dataset.q = v.n;
      const tx = v.n === 2 ? 'Boa visão' : (v.n === 1 ? 'Mais ou menos' : 'Não dá pra ver') + (D().dica ? ': ' + v.motivo : ''); if (o.textContent !== tx) o.textContent = tx;
      if (t < L.T) viu = v.n;
    }
    if (L.apagao && t >= L.T && !blecaute) { blecaute = true; som('choque'); }
    if (t >= L.dur) decide();
  }
  if (fase === 'abertura' && ini) passoInicio(dt); if (fase === 'acao') passoAcao(dt); if (fase === 'bairro') passoBairro(dt);
  if (fase === 'decisao' && prazo && !semTempo && !pausado) {
    resta -= dt; const b = $('#tempo'); if (b) { b.firstChild.style.width = Math.max(0, resta / prazo * 100) + '%'; b.classList.toggle('fim', resta < 5); }
    if (resta <= 0) { prazo = 0; estourou(); }
  }
  pinta(L); requestAnimationFrame(quadro);
}
const veloz = () => (tem('tenis') ? 9.6 : 7.6) * (talento('pulmao') ? 1.12 : 1) * (S.treino ? 1.08 : 1);
function move(dt) {
  let dx = 0, dy = 0; const k = c => teclas.has(c), E = k('ArrowLeft') || k('a'), D = k('ArrowRight') || k('d'), C = k('ArrowUp') || k('w'), B = k('ArrowDown') || k('s');
  if (E || D || C || B) { alvo = null; const sx = D - E, sy = B - C; dx = sx + sy; dy = sy - sx; }
  else if (alvo) { dx = alvo[0] - juiz.x; dy = alvo[1] - juiz.y; if (Math.hypot(dx, dy) < .25) dx = dy = 0; }
  const m = Math.hypot(dx, dy); juiz.anda = m > 0;
  if (m) { const v = veloz() * dt / m; juiz.x = Math.min(45, Math.max(-1, juiz.x + dx * v)); juiz.y = Math.min(29, Math.max(-1, juiz.y + dy * v)); if (Math.abs(dx - dy) > .1) juiz.dir = dx - dy > 0 ? 1 : -1; }
}
const surto = () => Math.max(0, Math.min(1, (52 - S.men) / 45));
function pinta(L) {
  if (fase === 'abertura') return ini && pintaInicio(); if (fase === 'vestiario') return pintaVestiario(); if (fase === 'bairro') return pintaBairro();
  const tt = fase === 'abertura' || fase === 'folga' ? relogio * .45 % 3 : t, atores = atoresEm(L, tt), bola = bolaEm(L, tt);
  const parado = fase === 'abertura' || fase === 'folga';
  for (const a of atores) if (poses[a.id]) a.pose = poses[a.id];
  if (!parado) {
    if (bando) { bando.f = Math.min(1, bando.f + .025); let i = 0; for (const a of atores) if (a.time === bando.time && i < 5) { const g = i++ * 1.26 + .4, x = juiz.x + Math.cos(g) * 2.4, y = juiz.y + Math.sin(g) * 2.4; a.x += (x - a.x) * bando.f; a.y += (y - a.y) * bando.f; a.pose = bando.f < 1 ? 'corre' : i % 2 ? 'bracos' : 'para'; a.q = Math.floor(relogio * 9 + i) % 4; a.dir = x > juiz.x ? -1 : 1; a.poeira = 0; } }
    atores.push({ juiz: 1, x: juiz.x, y: juiz.y, time: 'J', pose: fase === 'rolando' || fase === 'acao' && ac_ ? (juiz.anda ? 'corre' : 'para') : gesto === 'para' && surto() > .5 ? 'panico' : gesto, dir: juiz.dir, tipo: 1, q: Math.floor(relogio * 11) % 4, nome: 'Você' });
  } else atores.push({ juiz: 1, x: 22, y: 20, time: 'J', pose: fase === 'abertura' ? 'apito' : 'para', dir: 1, tipo: 1, q: 0 });
  if (fase === 'acao' && ac_) elencoAcao(atores);
  let [jx, jy] = Campo.iso(juiz.x, juiz.y), [bx, by] = fase === 'acao' ? [jx, jy] : Campo.iso(bola.x, bola.y);
  if (parado) { [jx, jy] = [bx, by] = Campo.iso(20, 9); }
  const lx = W * .36, ly = H * .32, mx = Math.max(jx - lx, Math.min(jx + lx, (jx + bx) / 2)), my = Math.max(jy - ly, Math.min(jy + ly, (jy + by) / 2)) - 10;
  const s = fase === 'chamada' ? 1 : .09; cam[0] += (mx - cam[0]) * s; cam[1] += (my - cam[1]) * s;
  const mn = lance().min;
  Campo.desenha(ctx, W, H, { atores, bola, cam, t: relogio, festa: festa > 0, noite: fase === 'abertura' || fase === 'folga' ? 0 : mn < 24 ? 0 : mn < 50 ? .2 + (mn - 24) * .01 : .55 + (mn - 50) * .008, apagao: blecaute, surto: fase === 'abertura' ? 0 : surto(), mira: fase === 'rolando' && L.foco && t < L.T ? { de: [juiz.x, juiz.y, 2.4], para: [...visao.para || [bola.x, bola.y], 1.4], q: visao.n || 0 } : null, objetos: parado ? [] : fase === 'acao' && ac_ ? ac_.obj : objetosEm(L, tt), sombras: fase === 'acao' && ac_ ? ac_.alvos : null, murcha: !parado && L.murcha && tt >= L.murcha }, nit);
  if (fase === 'rolando' && (Math.abs(bx - cam[0]) > W / 2 || Math.abs(by - cam[1]) > H / 2)) { // seta para a bola
    const g = Math.atan2(by - cam[1], bx - cam[0]), r = Math.min((W / 2 - 14) / Math.abs(Math.cos(g) || .01), (H / 2 - 14) / Math.abs(Math.sin(g) || .01));
    ctx.save(); ctx.translate(W / 2 + Math.cos(g) * r, H / 2 + Math.sin(g) * r); ctx.rotate(g); ctx.fillStyle = '#ffcd2b'; ctx.beginPath(); ctx.moveTo(9, 0); ctx.lineTo(-6, -8); ctx.lineTo(-6, 8); ctx.fill(); ctx.restore();
  }
}

/* ---------- telas ---------- */
let gesto = 'para', poses = {}, prazo = 0, resta = 0, pausado = false, marca = null, cartao = 'nenhum', usouVar = false, minutos = 5;
const foto = (n, c = 'foto') => { const u = Campo.retrato(n); return u ? `<img class="${c}" src="${u}" alt="">` : ''; };
const ICONE = { rep: 'i.rep', aut: 'i.aut', int: 'i.int', men: 'i.men' };
const show = (html, liga) => { painel.innerHTML = html; $('#mesa').scrollTop = 0; for (const [s, f] of Object.entries(liga)) painel.querySelectorAll(s).forEach(b => b.addEventListener('click', () => f(b))); };
const atualiza = () => {
  $('#barras').innerHTML = ATR.map(([k, n]) => `<div class="${S[k] < 30 ? 'baixo' : ''}">${foto(ICONE[k], 'ico')}<span>${n} <b>${S[k]}</b></span><i style="--v:${S[k]}%"></i></div>`).join('');
  $('#gols').textContent = `${S.a} x ${S.b}`; $('#relogio').textContent = lance().min + "'"; app.classList.toggle('surto', S.men < 25);
};
const muda = d => ATR.map(([k, n], i) => { const a = S[k], v = Math.round((d[i] || 0) * (d[i] > 0 ? D().ganho * (talento('pacto') ? 1.2 : 1) * (k === 'rep' && talento('fama') ? 1.15 : 1) : D().perda * (k === 'men' && talento('sangue') ? .75 : 1)) * (d[i] > 0 ? S.carreira ? 1.05 - a / 118 : 1.12 - a / 135 : S.carreira ? .95 + S.nivel * .15 : 1)); S[k] = Math.max(0, Math.min(100, a + v)); if (k === 'men' && S.men <= 0 && talento('reza') && !S.flags.rezou) { S.flags.rezou = 1; S.men = 25; } const r = S[k] - a; return r ? `<li class="${r > 0 ? 'p' : 'm'}">${n} ${r > 0 ? '+' : '−'}${Math.abs(r)}</li>` : ''; }).join('');
const setaFase = f => { fase = f; const inicio = f === 'abertura'; app.classList.toggle('inicio', inicio); if (!inicio) app.classList.remove('lendo'); for (const q of ['#logo', '#letreiro', '#conta']) $(q).hidden = !inicio; $('#mudo').hidden = f === 'vestiario' || f === 'abertura'; app.classList.toggle('rolando', f === 'rolando' || f === 'acao' || f === 'bairro' && !bai?.aberto); mede(); $('#olho').hidden = !(f === 'acao' || f === 'bairro' || f === 'rolando' && lance().foco); $('#ajuda').hidden = !(f === 'rolando' && S.i === 0 && !(S.sem > 1)); };

/* ---------- abertura: uma pelada que não acaba, com a bola na mão de quem olha ---------- */
let ini = null, apitosIni = 0;
const FALAS_INI = ['Foi na bola!', 'Eu nem encostei!', 'Olha o VAR!', 'Professor!!', 'Tá comprado!', 'Cadê o acréscimo?', 'Minha chuteira!', 'Foi teatro!', 'Isso é falta?', 'Vou falar com a minha mãe'];
const MANCHETES_INI = sorteia([...LANCES, ...NOVOS, ...MAIS].flatMap(l => (l.marcas || l.opcoes || []).map(o => o.manchete)).filter(Boolean));
function escalaInicio() { // sorteia dois clubes e põe todo mundo em campo
  const [a, b] = sorteia(LIGAS[sorteia(['a', 'a', 'b', 'l'])[0]].ids), kits = uniformes(a, b); Campo.times(kits[0], kits[1]);
  ini.nomes = [CLUBES[a].nome, CLUBES[b].nome]; ini.troca = 26;
  ini.time = [a, b].flatMap((id, l) => sorteia([1, 2, 3, 4, 5]).slice(0, 4).map((n, i) => { const j = elenco(id)[n], g = (l * 4 + i) / 8 * 6.28; return { x: 22 + Math.cos(g) * 13, y: 14 + Math.sin(g) * 9, time: 'AB'[l], corpo: j.corpo, vis: j.vis, nome: j.nome, est: 'corre', t: 0, dir: 1, tipo: i, vx: 0, vy: 0, v: 5.4 + Math.random() * 1.4 }; }));
}
function comecaInicio() {
  ini = { bola: { x: 22, y: 14, z: 0, vx: 6, vy: -4 }, juiz: { x: 22, y: 19, dir: 1, pose: 'corre', t: 0 }, cao: { x: 6, y: 24, dir: 1 }, mira: null, parado: 99, apito: 0, falas: [], obj: [], tremor: 0, luz: Math.random() * 60 };
  Campo.monta(sorteia([0, 1, 2, 3])[0]); escalaInicio(); cam = Campo.iso(22, 13);
}
function apitaInicio(x, y) { // clique no campo: para tudo, cartão e reclamação
  const c = ini; apitosIni++; som('apito'); c.apito = 1.5; c.juiz.pose = sorteia(['apito', 'amarelo', 'vermelho'])[0]; c.juiz.t = 1.5; c.tremor = calmo ? 0 : .3;
  const p = [...c.time].sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y)); p[0].fala = sorteia(FALAS_INI)[0]; p[0].ft = 2.2; if (p[1] && Math.random() < .6) { p[1].fala = sorteia(FALAS_INI)[0]; p[1].ft = 1.8; }
  if (Math.hypot(p[0].x - x, p[0].y - y) < 3) { p[0].est = 'cai'; p[0].t = 1.3; }
  for (let i = 0; i < 2; i++) c.obj.push({ img: sorteia(ARREMESSOS)[0], ax: x + (Math.random() - .5) * 6, ay: y + (Math.random() - .5) * 6, t: -Math.random() * .5 });
  $('#logo').classList.remove('pula'); void $('#logo').offsetWidth; $('#logo').classList.add('pula'); const n = $('#conta'); if (n) n.textContent = apitosIni === 1 ? 'Primeiro apito. Já tem gente reclamando.' : apitosIni < 10 ? `${apitosIni} apitos. O jogo mal começou.` : apitosIni < 25 ? `${apitosIni} apitos. A torcida pede calma.` : `${apitosIni} apitos. Você leva jeito para isso.`;
}
function passoInicio(dt) {
  const c = ini, b = c.bola; if (!c) return; c.luz += dt; c.troca -= dt; c.parado += dt; c.apito = Math.max(0, c.apito - dt); c.tremor = Math.max(0, c.tremor - dt); festa = c.apito > 0 ? .1 : festa;
  if (c.troca <= 0 && !c.apito) { escalaInicio(); som_('apito'); }
  if (c.mira && c.parado < 4) { const dx = c.mira[0] - b.x, dy = c.mira[1] - b.y, d = Math.hypot(dx, dy); b.vx = dx * 5; b.vy = dy * 5; const m = Math.hypot(b.vx, b.vy); if (m > 24) { b.vx *= 24 / m; b.vy *= 24 / m; } b.z = Math.max(0, b.z + (Math.min(1.4, d * .25) - b.z) * dt * 6); }
  else { b.vx *= 1 - .5 * dt; b.vy *= 1 - .5 * dt; b.z = Math.max(0, b.z - 3 * dt); }
  if (c.apito > 1.1) { b.vx *= .9; b.vy *= .9; }
  b.x += b.vx * dt; b.y += b.vy * dt; for (const [e, v, a, z] of [['x', 'vx', 1, 43], ['y', 'vy', 1, 27]]) { if (b[e] < a) { b[e] = a; b[v] = Math.abs(b[v]) * .8; } if (b[e] > z) { b[e] = z; b[v] = -Math.abs(b[v]) * .8; } }
  const perto = [...c.time].sort((p, q) => Math.hypot(p.x - b.x, p.y - b.y) - Math.hypot(q.x - b.x, q.y - b.y));
  c.time.forEach((p, i) => {
    p.ft = Math.max(0, (p.ft || 0) - dt); p.t -= dt; const dx = b.x - p.x, dy = b.y - p.y, d = Math.hypot(dx, dy) || 1, ordem = perto.indexOf(p);
    if (p.est === 'bote') { p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 1 - 2 * dt; p.vy *= 1 - 2 * dt; if (p.t <= 0) p.est = 'corre'; }
    else if (p.est === 'cai' || c.apito > 0) { if (p.est === 'cai' && p.t <= 0) p.est = 'corre'; }
    else if (ordem < 4) { // caça a bola, sem empilhar
      let vx = dx / d, vy = dy / d; for (const q of c.time) if (q !== p) { const ex = p.x - q.x, ey = p.y - q.y, e = Math.hypot(ex, ey) || 1; if (e < 2.4) { vx += ex / e * (2.4 - e); vy += ey / e * (2.4 - e); } }
      const m = Math.hypot(vx, vy) || 1; p.x += vx / m * p.v * dt; p.y += vy / m * p.v * dt; if (Math.abs(dx - dy) > .4) p.dir = dx - dy > 0 ? 1 : -1;
      if (d < 1.3 && p.t <= 0) { p.t = .5; if (c.parado > 4) { c.lado = -(c.lado || 1); const L = c.lado * (7 + Math.random() * 4), k = (Math.random() - .5) * 9; b.vx = (22 + L + k - b.x) * .95; b.vy = (14 - L + k - b.y) * .95; b.z = 1.2; } }
      if (d < 4.5 && d > 2 && p.t < -1.5 && Math.random() < dt * .5) { p.est = 'bote'; p.t = .8; p.vx = dx / d * 12; p.vy = dy / d * 12; const v = perto.find(q => q !== p && q.time !== p.time && Math.hypot(q.x - p.x, q.y - p.y) < 3.6); if (v) { v.est = 'cai'; v.t = 1.2; v.fala = sorteia(FALAS_INI)[0]; v.ft = 1.4; } }
    } else { const g = i / 8 * 6.28 + relogio * .15, tx = 22 + Math.cos(g) * 14, ty = 14 + Math.sin(g) * 9, ex = tx - p.x, ey = ty - p.y, e = Math.hypot(ex, ey) || 1; p.x += ex / e * Math.min(e, 3) * dt; p.y += ey / e * Math.min(e, 3) * dt; if (Math.abs(ex - ey) > .4) p.dir = ex - ey > 0 ? 1 : -1; }
  });
  const j = c.juiz; j.t -= dt; const jx = b.x - 4 - j.x, jy = b.y + 3 - j.y, jd = Math.hypot(jx, jy) || 1; if (j.t <= 0) { j.pose = jd > .8 ? 'corre' : 'para'; if (jd > .8) { j.x += jx / jd * Math.min(8, jd * 1.6) * dt; j.y += jy / jd * Math.min(8, jd * 1.6) * dt; if (Math.abs(jx - jy) > .4) j.dir = jx - jy > 0 ? 1 : -1; } }
  const z = c.cao, zx = b.x + 5 - z.x, zy = b.y + 4 - z.y, zd = Math.hypot(zx, zy) || 1; z.corre = zd > 2; if (z.corre) { z.x += zx / zd * 6 * dt; z.y += zy / zd * 6 * dt; z.dir = zx - zy > 0 ? 1 : -1; }
  c.obj = c.obj.filter(o => (o.t += dt) < 2.6);
}
const som_ = () => {}; // troca de times em silêncio
function pintaInicio() {
  const c = ini, q = i => Math.floor(relogio * 10 + i) % 4, atores = c.time.map((p, i) => ({ ...p, pose: c.apito > .2 && p.est === 'corre' ? (i % 2 ? 'bracos' : 'para') : { corre: 'corre', bote: 'carrinho', cai: 'cai' }[p.est], q: q(i), nome: null, poeira: p.est === 'bote' ? .4 : 0 }));
  atores.push({ juiz: 1, x: c.juiz.x, y: c.juiz.y, time: 'J', pose: c.juiz.pose, dir: c.juiz.dir, tipo: 1, q: q(0) }, { x: c.cao.x, y: c.cao.y, time: 'C', pose: c.cao.corre ? 'corre' : 'senta', dir: c.cao.dir, tipo: 0, q: q(3) });
  for (const [x, l] of [[1.2, 0], [42.8, 1]]) atores.push({ x, y: 14 + (c.bola.y - 14) * .18, time: 'G', pose: 'para', dir: l ? -1 : 1, tipo: 2 + l, q: 0 });
  const [bx, by] = Campo.iso(c.bola.x, c.bola.y), [mx, my] = Campo.iso(22, 13), alvoX = mx + (bx - mx) * .3, alvoY = my + (by - my) * .3; cam[0] += (alvoX - cam[0]) * .05; cam[1] += (alvoY - cam[1]) * .05;
  const treme = c.tremor > 0 ? Math.sin(relogio * 90) * 3 : 0, ciclo = (c.luz % 80) / 80, noite = ciclo < .3 ? 0 : ciclo < .5 ? (ciclo - .3) * 2.2 : ciclo < .85 ? .62 : Math.max(0, .44 - (ciclo - .85) * 3);
  const obj = c.obj.filter(o => o.t > 0).map(o => { const f = Math.min(1, o.t / 1.1); return { img: o.img, x: o.ax, y: -4 + (o.ay + 4) * f, z: 5 * (1 - f) + Math.sin(f * Math.PI) * 5, dir: Math.floor(o.t * 7) % 2 && f < 1 ? 1 : -1 }; });
  Campo.desenha(ctx, W, H, { atores, bola: c.bola, cam: [cam[0] + treme, cam[1]], t: relogio, festa: c.apito > 0, noite, surto: 0, objetos: obj }, nit);
  ctx.setTransform(nit, 0, 0, nit, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '400 13px "Jersey 10", monospace';
  for (const p of c.time) if (p.ft > 0) { const [x, y] = Campo.iso(p.x, p.y), X = W / 2 - cam[0] + x, Y = H / 2 - cam[1] + y - 62, w = ctx.measureText(p.fala).width + 12; ctx.fillStyle = '#24130c'; ctx.fillRect(X - w / 2 - 1.6, Y - 9.6, w + 3.2, 19.2); ctx.beginPath(); ctx.moveTo(X - 5, Y + 8); ctx.lineTo(X + 5, Y + 8); ctx.lineTo(X, Y + 16); ctx.fill(); ctx.fillStyle = '#fff6e6'; ctx.fillRect(X - w / 2, Y - 8, w, 16); ctx.fillStyle = '#24130c'; ctx.fillText(p.fala, X, Y + .5); }
}
function comoJogar() {
  app.classList.add('lendo');
  show(`<div class="menu ajuda"><h2>Como jogar</h2><div class="papel"><p><b>Corra para ver de lado.</b> Longe, atrás ou com gente na frente, você só enxerga poeira.</p><p><b>Marque e dê o cartão certo.</b> Cada decisão mexe nos quatro atributos.</p><p><b>O VAR é o Cleitinho.</b> O celular dele vive com uns 3% de bateria: cada consulta gasta 1% e um minuto de jogo.</p><p><b>Guarde as paralisações na cabeça.</b> No fim, o acréscimo é com você.</p><p><b>Na carreira,</b> são seis semanas, do terrão às copas, com times sorteados. A cada jogo você aprende um talento e, entre um e outro, anda pelo bairro: trabalha, treina, faz compras e foge de torcedor.</p><p><b>Fique esperto:</b> tem jogador que corre atrás, torcida que joga chinelo e um cachorro ladrão.</p></div>
  <label class="chk"><input type="checkbox" id="calma" ${semTempo ? 'checked' : ''}> Jogar sem cronômetro nas decisões</label><button class="op pri" id="volta0">Voltar</button></div>`, { '#volta0': () => { som('clique'); menuInicio(); } });
  $('#calma').addEventListener('change', e => { semTempo = e.target.checked; guarda.poe('var-sem-tempo', semTempo); });
}
function menuInicio() {
  app.classList.remove('lendo');
  const f = guarda.le('var-finais', []), sv = guarda.le('var-carreira', null), op = (id, t, d, c = '') => `<button class="op ${c}" id="${id}"><span>${t}<span>${d}</span></span></button>`;
  show(`<div class="menu">${sv ? op('continua', 'Continuar carreira', `Semana ${sv.sem}, ${(DIFICULDADES[sv.dif] || DIFICULDADES.varzea).nome}`, 'pri') : ''}${op('carreira', sv ? 'Nova carreira' : 'Começar carreira', 'Seis semanas, do terrão às copas', sv ? '' : 'pri')}<div class="par">${op('escolhe', 'Partida rápida', 'Escolha os times')}${op('vai', 'Partida de várzea', '10 lances')}</div>
  <div class="dif" role="group" aria-label="Dificuldade">${Object.entries(DIFICULDADES).map(([k, x]) => `<button class="op" data-d="${k}" aria-pressed="${k === dif}">${x.nome}</button>`).join('')}</div><p class="mini" id="difdesc">${DIFICULDADES[dif].desc}</p>
  <div class="par baixo"><button class="op" id="ajuda0">Como jogar</button><button class="op" id="som0">${mudo ? 'Ligar o som' : 'Desligar o som'}</button></div><p class="mini">Finais descobertos: ${f.length} de 7${f.length ? ' (' + f.map(k => FINAIS[k]?.nome).filter(Boolean).join(', ') + ')' : ''}</p></div>`,
  { '[data-d]': b => { dif = b.dataset.d; guarda.poe('var-dificuldade', dif); som('clique'); painel.querySelectorAll('[data-d]').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#difdesc').textContent = DIFICULDADES[dif].desc; },
    '#vai': () => { som('apito'); S = novo(); preparaJogo(); chamada(); }, '#escolhe': () => { som('clique'); vestiario(); }, '#carreira': () => { som('apito'); S = novaCarreira(); convoca(); }, '#continua': () => { som('apito'); S = sv; retoma(); },
    '#ajuda0': () => { som('clique'); comoJogar(); }, '#som0': b => { $('#mudo').click(); b.textContent = mudo ? 'Ligar o som' : 'Desligar o som'; } });
}
function abertura() {
  S = novo(); preparaJogo(); bando = null; blecaute = false; checkpoint = null; $('#placar').hidden = $('#barras').hidden = true; app.classList.remove('surto'); setaFase('abertura'); comecaInicio(); menuInicio();
}
let manchete = 0; setInterval(() => { if (fase !== 'abertura') return; const m = $('#manchete'); m.textContent = MANCHETES_INI[++manchete % MANCHETES_INI.length]; m.classList.remove('entra'); void m.offsetWidth; m.classList.add('entra'); }, 5200);
function chamada() {
  const L = lance(); checkpoint = JSON.parse(JSON.stringify(S));
  setaFase('chamada');  $('#placar').hidden = $('#barras').hidden = false;
  t = 0; viu = 0; visao = 0; alvo = null; bando = null; blecaute = false; gesto = 'para'; poses = {}; juiz = { x: L.ref[0], y: L.ref[1], dir: 1, anda: false }; atualiza();
  show(`<p class="mini">${S.carreira ? NIVEIS[S.nivel].nome + ', semana ' + S.sem + '. ' : ''}Lance ${S.i + 1} de ${jogo.length}</p><h2>${L.titulo}</h2><p>${L.chamada}</p>${L.modo === 'linha' ? `<div class="papel"><p>${L.dicaLinha || 'Para ver impedimento, fique na mesma linha do último zagueiro até a hora do passe.'}</p></div>` : ''}<button class="op pri" id="rola">Rolar a bola</button>`, { '#rola': () => { som('clique'); teclas.clear(); setaFase('rolando'); show(`<h2>${L.foco ? 'Corra!' : 'Fique de olho'}</h2><p>${L.foco ? (L.dicaLinha ? 'Vá até a linha de fundo.' : L.modo === 'linha' ? 'Acompanhe a linha da zaga.' : 'Chegue perto e olhe a jogada de lado.') : 'Alguma coisa vai acontecer.'}</p>`, {}); } });
  if (S.carreira) { guardaCarreira('chamada'); if (!L.acrescimo) marcaVisto(S.lista[S.i][0]); }
  $('#rola').focus({ preventScroll: true });
}
const barra = () => semTempo ? '' : '<div id="tempo"><i style="width:100%"></i></div>';
const fuga = () => S.men < 30 ? '<button class="op fuga" data-fuga>Largar o apito e correr</button>' : '';
function decide() {
  const L = lance(); t = L.dur; setaFase('decisao'); usouVar = false; marca = null; cartao = 'nenhum'; pausado = false;
  som(L.som || 'apito'); if (!calmo) { $('#campo').classList.remove('tremor'); void $('#campo').offsetWidth; $('#campo').classList.add('tremor'); }
  prazo = resta = (14 + S.men * .16 + (talento('relogio') ? 4 : 0)) * (1 - S.nivel * .07) * D().tempo;
  if (L.acrescimo) return acrescimo(L);
  const risco = riscada(L.opcoes || L.marcas);
  if (L.evento) return show(`${barra()}<h2>${L.titulo}</h2><p>${L.fala}</p>${L.opcoes.map((o, i) => o === risco ? '' : `<button class="op" data-o="${i}" ${o.bateria && S.bat < 1 ? 'disabled' : ''}>${o.rot}${o.bateria && S.bat < 1 ? ' (sem bateria)' : ''}</button>`).join('')}${fuga()}`, { '[data-o]': b => opcao(L, L.opcoes[b.dataset.o]), '[data-fuga]': foge });
  mesaDecisao(L);
}
const riscada = l => tem('livro') && l?.length > 2 ? l.findLast(o => !o.certo && !o.din) : null;
function mesaDecisao(L) {
  const m = L.marcas.find(m => m.id === marca);
  show(`${barra()}<div class="papel"><h3>${['Você viu poeira', 'Você viu mais ou menos', 'Você viu bem'][viu]}</h3><p>${L.visao[viu]}</p>${L.extra ? `<p>${L.extra}</p>` : ''}</div>
  ${usouVar ? `<div class="papel"><p><b>Cleitinho, do VAR:</b> ${L.var}</p></div>` : `<button class="op" id="var" ${S.bat < 1 ? 'disabled' : ''}>${foto('i.celular', 'ico')}${S.bat < 1 ? 'O celular do VAR morreu' : `Chamar o VAR (${S.bat}% de bateria)`}</button>`}
  <p><b>O que você marca?</b></p>${L.marcas.map(x => x === riscada(L.marcas) ? '' : `<button class="op" data-m="${x.id}" aria-pressed="${x.id === marca}">${x.rot}</button>`).join('')}
  <p><b>Cartão${m ? ' para ' + m.alvo : ''}</b></p><div class="cartoes">${[['nenhum', 'Sem cartão'], ['amarelo', 'Amarelo'], ['vermelho', 'Vermelho']].map(([c, n]) => `<button data-c="${c}" aria-pressed="${c === cartao}">${n}</button>`).join('')}</div>
  <button class="op pri" id="apita" ${marca ? '' : 'disabled'}>${marca ? 'Apitar' : 'Escolha uma marcação'}</button>${fuga()}`,
  { '#var': () => varLiga(L), '[data-fuga]': foge, '#apita': () => apita(L),
    '[data-m]': b => { marca = b.dataset.m; som('clique'); refaz(L, `[data-m="${marca}"]`); }, '[data-c]': b => { cartao = b.dataset.c; som('clique'); refaz(L, `[data-c="${cartao}"]`); } });
}
function refaz(L, foco) { const y = $('#mesa').scrollTop; mesaDecisao(L); $('#mesa').scrollTop = y; painel.querySelector(foco)?.focus({ preventScroll: true }); }

let varLaco = 0;
function varLiga(L) {
  S.bat--; S.par++; usouVar = true; pausado = true; som('clique');
  show(`<div class="gente">${foto(L.titulo === 'Bola no braço' ? 'V.pastel' : S.bat < 1 ? 'V.festa' : 'V.bateria')}<h2>VAR do Cleitinho</h2></div><div class="celular"><canvas width="600" height="450"></canvas><span>${S.bat}%</span></div><p>"${L.var}"</p><p class="mini">O relógio da decisão parou. O da partida, não: perdeu 1 minuto.</p><button class="op pri" id="volta">Voltar para o lance</button>`, { '#volta': () => { cancelAnimationFrame(varLaco); pausado = false; mesaDecisao(L); } });
  $('#volta').focus({ preventScroll: true });
  const cv = painel.querySelector('canvas'), g = cv.getContext('2d'), ini = performance.now();
  const roda = n => {
    if (!cv.isConnected) return;
    const f = (n - ini) / 1000 % 4, tt = Math.min(L.T + .12, L.T - 1.1 + f * .45), as = atoresEm(L, tt), a = as.find(a => a.id === L.foco[0]), b = as.find(a => a.id === L.foco[1]);
    const [x, y] = Campo.iso((a.x + b.x) / 2, (a.y + b.y) / 2), tr = calmo ? 0 : 2;
    Campo.desenha(g, 200, 150, { atores: as, bola: bolaEm(L, tt), cam: [x + Math.sin(n / 210) * tr, y - 20 + Math.cos(n / 170) * tr], t: n / 1000, noite: 0, surto: 0 }, 3);
    g.setTransform(3, 0, 0, 3, 0, 0); g.fillStyle = '#c98253'; g.beginPath(); g.ellipse(196, 146, 40, 24, -.7, 0, 7); g.fill(); g.fillStyle = '#e8b48f'; g.beginPath(); g.ellipse(178, 134, 11, 8, -.7, 0, 7); g.fill(); // o dedão
    varLaco = requestAnimationFrame(roda);
  };
  roda(ini);
}
const favorA = () => S.flags.suborno ? -9 : -2;
function apita(L) {
  prazo = 0; const m = L.marcas.find(x => x.id === marca), ideal = m.certo ? (L.cartao || 'nenhum') : L.cartao && !m.meio && marca === 'segue' ? cartao : 'nenhum';
  const cOk = m.certo ? cartao === ideal : null;
  let ef = m.certo ? [6, 5, 1, 3] : m.meio ? [-2, -4, 0, -4] : [-10, -7, m.favor === 'A' ? favorA() : 0, -9], nota = '';
  if (m.certo) { if (cOk) { ef[0] += 2; ef[1] += 2; } else { ef[0] -= 4; ef[1] -= 5; ef[3] -= 2; nota = ideal === 'nenhum' ? 'O cartão foi exagero.' : cartao === 'nenhum' ? 'Faltou o cartão ' + ideal + '.' : 'O cartão certo era o ' + ideal + '.'; } }
  else if (cartao === 'vermelho') { ef[0] -= 4; ef[1] -= 2; ef[3] -= 3; nota = 'E ainda teve um vermelho no meio.'; }
  if (m.certo && usouVar) nota += (nota ? ' ' : '') + 'Obrigado, Cleitinho.';
  const res = { L, m, certo: !!m.certo && cOk, quase: (m.certo && !cOk) || m.meio, ef, nota, gol: m.gol, dec: m.rot + (cartao === 'nenhum' ? '' : ' e ' + cartao), par: L.parada || 0 };
  som('apito'); gesto = cartao === 'nenhum' ? 'apito' : cartao;
  if ((!m.certo && !m.meio) || cartao === 'vermelho') { const alvoB = L.atores.find(a => NOMES[a.id] && (m.alvo.startsWith(NOMES[a.id]) || S.real && a.id in PAPEL && elenco(S.real[a.time === 'A' || a.id === 'goleiroa' ? 0 : 1])[PAPEL[a.id]].nome === m.alvo)); rodinha(res, m.favor === 'A' ? 'B' : m.favor === 'B' ? 'A' : alvoB ? (alvoB.id === 'goleirob' ? 'B' : alvoB.time === 'G' ? 'A' : alvoB.time) : 'A'); }
  else resultado(res);
}
function rodinha(r, time) {
  setaFase('rodinha'); bando = { time, f: 0 }; som('vaia');
  show(`<h2>Fechou a rodinha</h2><p>${S.real && CLUBES[S.real[time === 'A' ? 0 : 1]].art === 'a' ? 'A' : 'O'} ${S.times[time === 'A' ? 0 : 1]} ${S.real && CLUBES[S.real[time === 'A' ? 0 : 1]].art === 'a' ? 'inteira' : 'inteiro'} veio conversar. Todos ao mesmo tempo, todos com o dedo na sua cara.</p>
  <button class="op" data-r="0">Explicar a marcação</button><button class="op" data-r="1">Encarar em silêncio</button><button class="op" data-r="2">Amarelo para o que gritou mais alto</button>`,
  { '[data-r]': b => { const i = +b.dataset.r, forte = S.aut >= 45 || tem('apito'); const x = [talento('labia') ? [6, 1, 0, 0] : [3, -1, 0, -5], forte ? [0, 5, 0, -1] : [-1, -5, 0, -7], [-3, 4, 0, -2]][i];
    r.ef = r.ef.map((v, j) => v + x[j]); r.roda = ['Você explicou. Eles discordaram, mas por escrito.', forte ? 'Você encarou. Um a um, foram lembrando de compromissos.' : 'Você encarou. Eles encararam de volta. Eram onze.', 'O que gritou mais alto era o roupeiro. Levou amarelo mesmo assim.'][i]; bando = null; r.bravo = time; resultado(r); } });
}
function opcao(L, o) {
  prazo = 0; const ef = [...o.ef]; if (o.favor === 'A' && S.flags.suborno) ef[2] -= 6; if (o.flag) S.flags[o.flag] = 1; if (o.bateria) S.bat--; if (S.carreira && o.din) S.din += o.din;
  som('clique'); blecaute = false; gesto = /amarelo/i.test(o.rot) ? 'amarelo' : /vermelho|expulsar/i.test(o.rot) ? 'vermelho' : 'apito'; poses = o.poses || {}; resultado({ L, m: o, certo: !!o.certo, ef, gol: o.gol, dec: o.rot, par: o.parada ?? L.parada ?? 0, nota: S.carreira && o.din ? `(${reais(o.din)})` : '' });
}
function estourou() {
  const L = lance(); som('vaia'); blecaute = false; gesto = 'panico';
  const m = { texto: 'Você ficou parado com o apito na boca. O bairro inteiro decidiu por você, aos gritos.', manchete: 'Juiz congela e é confundido com poste', post: ['@companhia_de_luz', 'Informamos que este poste não é nosso.'] };
  resultado({ L, m, certo: false, ef: [-9, -11, 0, -9], dec: 'Não decidiu', par: L.parada || 0 });
}
function resultado(r) {
  setaFase('resultado'); cancelAnimationFrame(varLaco);
  if (r.gol) { S[r.gol === 'A' ? 'a' : 'b']++; festa = 3; som('gol'); }
  S.par += r.par || 0; S.log.push({ min: r.L.min, n: r.L.titulo, d: r.dec, ok: r.certo ? 2 : r.quase ? 1 : 0, h: r.m.manchete });
  const d = muda(r.ef); atualiza();
  show(`<h2>${r.certo ? 'Decisão certa' : r.quase ? 'Quase' : 'Decisão errada'}</h2><p>${r.roda ? r.roda + ' ' : ''}${r.m.texto}${r.nota ? ' ' + r.nota : ''}</p><ul class="deltas">${d}</ul>
  <div class="papel"><p class="manchete">${r.m.manchete}</p><p class="mini"><b>${r.m.post[0]}</b> ${r.m.post[1]}</p></div>
  <p class="mini"><b>O que valia:</b> ${r.L.verdade || r.verdade}</p><button class="op pri" id="prox">${fim() || S.men <= 0 ? 'Fim de jogo' : 'Próximo lance'}</button>`,
  { '#prox': () => { som('clique'); if (S.men <= 0) return final('sumiu'); if (S.carreira && S.rep <= 0) return final('banido'); if (r.acao) return r.acao(); const a = sorteiaAcao(r); if (a) return acao(a, r); segueJogo(); } });
  $('#prox').focus({ preventScroll: true });
}
function segueJogo() { if (S.men <= 0) return final('sumiu'); if (S.carreira && S.rep <= 0) return final('banido'); if (fim()) return S.carreira ? fimDeJogo() : final(); S.i++; chamada(); }
function acrescimo(L) {
  minutos = 5;
  show(`${barra()}<h2>${L.titulo}</h2><p>${L.fala}</p>${tem('caderno') ? `<div class="papel"><p><b>Caderninho:</b> ${S.par} minuto${S.par === 1 ? '' : 's'} de paralisação.</p></div>` : ''}<div class="passo"><button id="menos" aria-label="Tirar um minuto">−</button><output id="placa">+5</output><button id="mais" aria-label="Pôr um minuto">+</button></div><button class="op pri" id="sobe">Levantar a placa</button>${fuga()}`,
  { '#menos': () => { minutos = Math.max(0, minutos - 1); $('#placa').textContent = '+' + minutos; som('clique'); }, '#mais': () => { minutos = Math.min(20, minutos + 1); $('#placa').textContent = '+' + minutos; som('clique'); }, '[data-fuga]': foge,
    '#sobe': () => {
      prazo = 0; const d = minutos - S.par, verdade = `Foram ${S.par} minuto${S.par === 1 ? '' : 's'} de paralisação. Você deu ${minutos}.`;
      const r = Math.abs(d) <= 1 ? { certo: true, ef: [9, 8, 2, 2], m: { texto: 'Conta certa. Seu Valdir confere nos dedos, confere de novo e fica quieto.', manchete: 'Árbitro acerta acréscimo e assusta matemáticos do bairro', post: ['@regra_na_unha', 'eu conferi. bateu. tô emocionado'] } }
        : d < 0 ? { quase: d > -4, ef: [-5, -6, 0, -4], m: { texto: 'Acabou cedo. Quem precisava de um gol agora precisa de você, no estacionamento.', manchete: 'Jogo termina antes do pastel ficar pronto', post: ['@dona_neide', 'Encalhou quarenta pastel. Obrigada, viu.'] } }
        : { quase: d < 4, gol: S.a > S.b ? 'B' : 'A', ef: [-6, -6, S.flags.suborno && S.a <= S.b ? -9 : -2, -5], m: { texto: `O jogo não acabava nunca. No último minuto inventado, saiu gol ${S.real && CLUBES[S.real[S.a > S.b ? 1 : 0]].art === 'a' ? 'da' : 'do'} ${S.times[S.a > S.b ? 1 : 0]}.`, manchete: 'Acréscimo de juiz vira o segundo turno', post: ['@tiozao_do_alambrado', 'cheguei em casa e a novela já era outra'] } };
      som('apito'); resultado({ L, dec: `+${minutos} min`, verdade, ...r });
    } });
}
function foge() { prazo = 0; S.log.push({ min: lance().min, n: lance().titulo, d: 'Fugiu', ok: 0 }); final('sumiu'); }
function final(k) {
  let extra = '';
  if (!k && S.carreira) k = S.int < 20 || S.rep < 15 ? 'banido' : S.int < 42 ? 'corrupto' : S.maxNivel === 3 && S.rep >= 70 ? 'internacional' : S.aut < 42 ? 'comentarista' : 'varzea';
  if (!k) {
    if (S.flags.suborno) { if (S.a > S.b) { S.int = Math.max(0, S.int - 10); extra = 'O presidente do Poeirão mandou outra sacola. Mais pesada.'; } else { S.men = Math.max(0, S.men - 8); extra = 'O presidente do Poeirão quer a cesta básica de volta. Com o café.'; } }
    if (S.flags.relatou) extra = 'Seu relato na súmula abriu uma investigação contra o presidente do Poeirão.';
    k = S.men <= 0 ? 'sumiu' : S.rep < 22 || S.int < 12 ? 'banido' : S.int < 42 ? 'corrupto' : S.rep >= 75 && S.aut >= 58 ? 'internacional' : S.aut < 40 ? 'comentarista' : 'varzea';
  }
  if (S.carreira) { S.jogos.length < S.sem && S.log.length && S.jogos.push(resumo()); guarda.poe('var-carreira', null); }
  setaFase('final'); bando = null; blecaute = k === 'sumiu' || k === 'titular'; checkpoint = null; atualiza(); som(k === 'internacional' ? 'gol' : 'vaia');
  const f = FINAIS[k], fs = guarda.le('var-finais', []); if (!fs.includes(k)) { fs.push(k); guarda.poe('var-finais', fs); }
  show(`<div class="gente">${foto(f.img)}<div><p class="mini">Seu final</p><h2>${f.nome}</h2></div></div><div class="papel"><h3>${f.manchete}</h3><p>${f.texto}</p>${extra ? `<p>${extra}</p>` : ''}</div>
  ${S.carreira ? historico() : `<div class="papel"><h3>Súmula: ${S.times[0]} ${S.a} x ${S.b} ${S.times[1]}</h3><p>${S.log.filter(l => l.ok === 2).length} de 10 decisões certas.</p><ul class="sumula">${S.log.map((l, i) => `<li><span>${l.min}'</span><span>${l.n}<br><span class="mini">${l.d}</span></span><b class="${l.ok ? '' : 'nao'}">${['Errou', 'Quase', 'Certo'][l.ok]}</b></li>`).join('')}</ul></div>`}
  ${S.real && !S.carreira ? '<button class="op pri" id="outro">Escolher outro jogo</button>' : ''}<button class="op ${S.real && !S.carreira ? '' : 'pri'}" id="denovo">Voltar ao início</button><p class="mini">Finais descobertos: ${fs.length} de 7.</p>`, { '#denovo': abertura, '#outro': () => { som('clique'); vestiario(); } });
}

/* ---------- eventos de ação ---------- */
let ac_ = null;
function sorteiaAcao(r) { // no máximo um por jogo da carreira (dois nas fases altas) e três na partida rápida
  const teto = S.carreira ? (S.nivel > 1 ? 2 : 1) : 3, n = S.nAcao || 0; if (n >= teto || fim()) return null;
  const p = Math.random(), ultima = S.i >= jogo.length - 2 && !n, sombra = (S.men < 45 ? .3 : 0) + (talento('pacto') ? .18 : 0);
  if (p < sombra) return 'sombra'; if (r.bravo && p < sombra + .5) return 'furia'; if (!r.certo && !r.quase && p < sombra + .35) return Math.random() < .5 ? 'furia' : 'chuva';
  if (p > .9) return 'zidane'; if (p > .78) return 'chuva'; return ultima ? sorteia(['furia', 'chuva', 'zidane'])[0] : null;
}
function acao(tipo, r = {}) {
  S.nAcao = (S.nAcao || 0) + 1; const T = ACOES[tipo], lado = r.bravo || (Math.random() < .5 ? 'A' : 'B'), L = lance(); bando = null; gesto = 'para'; poses = {}; blecaute = tipo === 'sombra';
  const ids = (lado === 'A' ? ['muralha', 'biluga', 'gabiru'] : ['tonhao', 'marcao', 'pivo']).slice(0, tipo === 'furia' && S.nivel > 1 ? 2 : 1), quem = S.real ? elenco(S.real[lado === 'A' ? 0 : 1])[PAPEL[ids[0]]].nome : NOMES[ids[0]];
  const fala = t => t.replace(/\{quem\}/g, quem);
  setaFase('acao'); ac_ = null; atualiza(); $('#olho').hidden = true; som(T.som);
  show(`<p class="mini">Evento de sobrevivência</p><h2>${T.titulo}</h2><p>${fala(T.chamada)}</p><div class="papel"><p>${T.dica}</p></div><button class="op pri" id="corre">${tipo === 'zidane' ? 'Correr atrás' : 'Correr'}</button>`, { '#corre': () => comeca() }); $('#corre').focus({ preventScroll: true });
  function comeca() {
    som('apito'); teclas.clear(); alvo = null; $('#olho').hidden = false; juiz.x = Math.min(38, Math.max(6, juiz.x)); juiz.y = Math.min(23, Math.max(5, juiz.y));
    const longe = d => { const g = Math.random() * 6.28; return { x: Math.min(43, Math.max(1, juiz.x + Math.cos(g) * d)), y: Math.min(27, Math.max(1, juiz.y + Math.sin(g) * d)) }; };
    ac_ = { tipo, T, lado, quem, fala, vivo: true, t: 0, dur: T.dur * (tipo === 'zidane' ? 1 : semTempo ? .8 : 1), vidas: { furia: 1, chuva: 2, sombra: 1, zidane: 1 }[tipo] + (talento('casca') ? 1 : 0), apitos: 1 + (tem('apito') ? 1 : 0) + (talento('assobio') ? 1 : 0), obj: [], alvos: [], prox: .6, cafe: 0, golpe: 0,
      bichos: tipo === 'chuva' ? [] : ids.map((id, i) => ({ id, ...longe(tipo === 'sombra' ? 15 : tipo === 'zidane' ? 14 : 10 + i * 4), est: 'corre', t: (tipo === 'zidane' ? 3 : 1.4) + i * .9 + Math.random(), dx: 0, dy: 0, dir: 1 })), dif: ({ pelada: .84, varzea: 1, classico: 1.09 }[S.dif] || 1) * (1 + (S.carreira ? S.nivel : 1) * .04) * (semTempo ? .85 : 1) };
    if (tipo === 'sombra') for (let i = 0; i < 4; i++) ac_.obj.push({ img: 'i.celular', brilho: 1, ...longe(6 + i * 3) });
    const apita = tipo === 'furia' || tipo === 'sombra';
    show(`<h2>${T.aviso}!</h2>${apita ? `<button class="op pri" id="apitaac">Apitar (${ac_.apitos})</button>` : ''}<p class="mini">WASD, setas ou segure o dedo no campo.${apita ? ' Barra de espaço também apita.' : ''}</p>`, { '#apitaac': apitaAcao });
  }
}
function apitaAcao() {
  const a = ac_; if (!a?.vivo || a.apitos < 1 || a.tipo === 'chuva' || a.tipo === 'zidane') return; a.apitos--; som('apito');
  for (const b of a.bichos) if (Math.hypot(b.x - juiz.x, b.y - juiz.y) < 12) { b.est = 'susto'; b.t = 1.7; }
  const bt = $('#apitaac'); if (bt) { bt.textContent = `Apitar (${a.apitos})`; bt.disabled = a.apitos < 1; }
}
function apanha() { // levou um golpe; devolve true se acabou
  const a = ac_; if (a.golpe > 0) return false; a.vidas--; a.golpe = 1.2; som('vaia'); if (!calmo) { $('#campo').classList.remove('tremor'); void $('#campo').offsetWidth; $('#campo').classList.add('tremor'); }
  if (a.vidas > 0) return false; terminaAcao(false); return true;
}
function passoAcao(dt) {
  const a = ac_; if (!a?.vivo) return; const jx0 = juiz.x, jy0 = juiz.y; move(dt); a.vx = (juiz.x - jx0) / dt; a.vy = (juiz.y - jy0) / dt; a.t += dt; a.golpe = Math.max(0, a.golpe - dt); const falta = Math.max(0, a.dur - a.t), D_ = b => Math.hypot(b.x - juiz.x, b.y - juiz.y), anda = (b, v) => { const dx = juiz.x - b.x, dy = juiz.y - b.y, m = Math.hypot(dx, dy) || 1; b.x += dx / m * v * dt; b.y += dy / m * v * dt; if (Math.abs(dx - dy) > .2) b.dir = dx - dy > 0 ? 1 : -1; };
  const cerca = b => { b.x = Math.min(45, Math.max(-1, b.x)); b.y = Math.min(29, Math.max(-1, b.y)); };
  if (a.tipo === 'furia') for (const b of a.bichos) {
    b.t -= dt;
    if (b.est === 'corre') { anda(b, 7 * a.dif); if (b.t <= 0 && D_(b) < 8) { b.est = 'mira'; b.t = .45; } }
    else if (b.est === 'mira') { if (b.t <= 0) { const px = juiz.x + a.vx * .3 - b.x, py = juiz.y + a.vy * .3 - b.y, m = Math.hypot(px, py) || 1; b.dx = px / m; b.dy = py / m; b.dir = b.dx - b.dy > 0 ? 1 : -1; b.est = 'bote'; b.t = .5; } }
    else if (b.est === 'bote') { b.x += b.dx * 15.5 * a.dif * dt; b.y += b.dy * 15.5 * a.dif * dt; if (b.t <= 0) { b.est = 'chao'; b.t = .9; } }
    else if (b.t <= 0) { b.est = 'corre'; b.t = .8 + Math.random() * 1.2; }
    cerca(b); if ((b.est === 'corre' || b.est === 'bote') && D_(b) < 1.05) { if (apanha()) return; if (a.golpe > 1.1) { b.est = 'chao'; b.t = 1.6; } }
  }
  if (a.tipo === 'sombra') {
    const b = a.bichos[0]; b.t -= dt; if (b.est === 'susto') { if (b.t <= 0) b.est = 'corre'; } else anda(b, (3.9 + a.t * .17) * a.dif);
    if (D_(b) < 1.2) { if (apanha()) return; if (a.golpe > 1.1) { b.x = juiz.x > 22 ? 2 : 42; b.y = juiz.y > 14 ? 2 : 26; } }
    a.obj = a.obj.filter(o => { if (Math.hypot(o.x - juiz.x, o.y - juiz.y) > 1.4) return true; som('clique'); b.x = juiz.x > 22 ? 1 : 43; b.y = juiz.y > 14 ? 1 : 27; return false; });
  }
  if (a.tipo === 'zidane') {
    const b = a.bichos[0]; b.t -= dt; if (b.t <= 0) { b.est = b.est === 'corre' ? 'chao' : 'corre'; b.t = b.est === 'corre' ? 2.8 + Math.random() * 1.6 : .6; b.alvo = null; }
    if (b.est === 'corre') { const foge = () => { let m = null; for (let i = 0; i < 6; i++) { const p = [3 + Math.random() * 38, 2 + Math.random() * 24], d = Math.hypot(p[0] - juiz.x, p[1] - juiz.y) - Math.hypot(p[0] - b.x, p[1] - b.y) * .5; if (!m || d > m[2]) m = [...p, d]; } return m; }; if (!b.alvo) b.alvo = foge(); const dx = b.alvo[0] - b.x, dy = b.alvo[1] - b.y, m = Math.hypot(dx, dy); const vz = (D_(b) < 5.5 ? 9.5 : 7.3) * a.dif; if (m < 1) b.alvo = foge(); else { b.x += dx / m * vz * dt; b.y += dy / m * vz * dt; b.dir = dx - dy > 0 ? 1 : -1; } }
    if (D_(b) < 1.4) { b.est = 'pego'; b.x += 1.5; b.y -= .6; return terminaAcao(true); }
  }
  if (a.tipo === 'chuva') {
    a.prox -= dt; if (a.prox <= 0 && falta > 1.2) { // mira perto do juiz, às vezes onde ele vai estar
      a.prox = Math.max(.15, .4 - a.t * .02) / a.dif; const g = Math.random() * 6.28, d = Math.random() * 3.4, adivinha = Math.random() < .55 ? 1 : 0, mx = juiz.x + a.vx * adivinha, my = juiz.y + a.vy * adivinha, cafe = Math.random() < .1, x = Math.min(43, Math.max(1, mx + Math.cos(g) * d)), y = Math.min(27, Math.max(1, my + Math.sin(g) * d));
      a.obj.push({ img: cafe ? 'i.cafe' : sorteia(ARREMESSOS)[0], cafe, x0: x, y0: y > 14 && x < 12 ? y : -4, x, y, ax: x, ay: y, z: 6, voo: 1.05, t: 0 });
    }
    a.obj = a.obj.filter(o => { o.t += dt; const f = Math.min(1, o.t / o.voo); if (f < 1) { o.y = o.y0 + (o.ay - o.y0) * f; o.z = 5 * (1 - f) + Math.sin(f * Math.PI) * 5; o.dir = Math.floor(o.t * 7) % 2 ? 1 : -1; return true; }
      const d = Math.hypot(o.ax - juiz.x, o.ay - juiz.y); if (!o.caiu) { o.caiu = 1; o.y = o.ay; o.z = 0; if (!o.cafe && d < 1.3 && apanha()) return true; } if (o.cafe && d < 1.4) { a.cafe++; som('clique'); return false; } return o.t < o.voo + (o.cafe ? 3.5 : 1.4); });
    if (!a.vivo) return; a.alvos = a.obj.filter(o => !o.caiu).map(o => ({ x: o.ax, y: o.ay, f: o.t / o.voo, bom: o.cafe }));
  }
  if (falta <= 0) return terminaAcao(a.tipo !== 'zidane');
  const o = $('#olho'), tx = `${a.T.aviso}: ${Math.ceil(falta)} s${a.vidas > 1 ? ', ' + a.vidas + ' chances' : ''}`; o.dataset.q = a.golpe > 0 ? 0 : a.vidas > 1 || a.tipo === 'zidane' ? 2 : 1; if (o.textContent !== tx) o.textContent = tx;
}
function elencoAcao(atores) { // tira do campo quem está no evento e põe os perseguidores
  const a = ac_, q = i => Math.floor(relogio * 10 + i) % 4; for (let i = atores.length - 1; i >= 0; i--) if (!atores[i].juiz && (a.tipo === 'sombra' || a.bichos.some(b => b.id === atores[i].id) || atores[i].id === 'cachorro')) atores.splice(i, 1);
  for (const x of atores) if (!x.juiz) { x.pose = a.vivo && 'AB'.includes(x.time) ? (x.q % 2 ? 'para' : 'bracos') : 'para'; if (x.time === 'AB'[+(a.lado === 'A')]) x.pose = 'para'; x.nome = null; x.poeira = 0; }
  a.bichos.forEach((b, i) => {
    if (a.tipo === 'furia') { const x = { id: b.id, x: b.x, y: b.y, time: a.lado, pose: { corre: 'corre', mira: 'bracos', bote: 'carrinho', chao: 'cai', susto: 'para' }[b.est], dir: b.dir, tipo: i + 1, q: q(i), poeira: b.est === 'bote' ? .5 : 0 }; veste(x, i); x.nome = b.est === 'mira' ? '!' : S.real ? elenco(S.real[a.lado === 'A' ? 0 : 1])[PAPEL[b.id]].nome : NOMES[b.id]; atores.push(x); }
    if (a.tipo === 'sombra' && a.vivo) atores.push({ id: 's', x: b.x, y: b.y, time: 'S', pose: 'corre', dir: b.dir, tipo: 0, q: 0 });
    if (a.tipo === 'zidane') { atores.push({ id: 'z', x: b.x, y: b.y, time: 'C', pose: b.est === 'corre' ? 'corre' : 'senta', dir: b.dir, tipo: 0, q: q(0), nome: 'Zidane' }); }
  });
  if (a.tipo === 'zidane') a.obj = [{ img: 'i.aut', x: a.bichos[0].x + .02, y: a.bichos[0].y + .02, z: 3.4 }];
  if (a.golpe > 0) { const j = atores.find(x => x.juiz); j.pose = a.vivo ? (Math.floor(relogio * 10) % 2 ? 'panico' : j.pose) : 'panico'; }
}
function terminaAcao(ganhou) {
  const a = ac_, R = a.T[ganhou ? 'ganhou' : 'perdeu']; a.vivo = false; a.alvos = []; alvo = null; teclas.clear(); juiz.anda = false; $('#olho').hidden = true; app.classList.remove('rolando'); som(ganhou ? 'gol' : 'vaia'); if (ganhou) festa = 2;
  const ef = [...R.ef]; ef[3] += a.cafe * 3; const d = muda(ef); atualiza(); if (a.tipo === 'sombra') blecaute = false;
  show(`<h2>${ganhou ? 'Sobreviveu' : 'Não deu'}</h2><p>${a.fala(R.texto)}${a.cafe ? ` No caminho, você salvou ${a.cafe} café${a.cafe > 1 ? 's' : ''}.` : ''}</p><ul class="deltas">${d}</ul><div class="papel"><p class="manchete">${R.manchete}</p><p class="mini"><b>${R.post[0]}</b> ${R.post[1]}</p></div><button class="op pri" id="volta2">Voltar para o jogo</button>`, { '#volta2': () => { som('clique'); ac_ = null; segueJogo(); } });
  $('#volta2').focus({ preventScroll: true });
}

/* ---------- escolha do jogo ---------- */
const CAMPOS = ['Terrão', 'Campo da prefeitura', 'Estádio', 'Arena'];
let escolha = { liga: 'a', vaga: 0, ids: ['fla', 'pal'], campo: 2, ...guarda.le('var-escolha', {}) };
if (!LIGAS[escolha.liga] || escolha.ids?.some(i => !CLUBES[i]) || escolha.ids?.length !== 2) escolha = { liga: 'a', vaga: 0, ids: ['fla', 'pal'], campo: 2 };
escolha.campo = CAMPOS[escolha.campo] ? +escolha.campo : 2;
const camisas = {};
function camisa(k) { // miniatura do uniforme para a lista
  if (camisas[k.id]) return camisas[k.id]; const c = document.createElement('canvas'); c.width = c.height = 48; const g = c.getContext('2d'), cs = [k.c1, k.c2, k.c3];
  const forma = () => { g.beginPath(); [[15, 5], [20, 9], [28, 9], [33, 5], [46, 14], [40, 24], [35, 20], [35, 43], [13, 43], [13, 20], [8, 24], [2, 14]].forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x, y)); g.closePath(); };
  g.save(); forma(); g.clip(); for (let x = 0; x < 48; x++) for (let y = 0; y < 48; y++) { g.fillStyle = cs[Campo.DESENHO[k.p]((x - 24) / 24, (y - 6) / 37, k)]; g.fillRect(x, y, 1, 1); } g.fillStyle = 'rgba(0,0,0,.14)'; g.fillRect(30, 0, 18, 48); g.restore();
  if (k.manga) { g.save(); forma(); g.clip(); g.fillStyle = k.manga; g.fillRect(0, 0, 12, 48); g.fillRect(36, 0, 12, 48); g.restore(); } g.strokeStyle = k.gola || k.c2; g.lineWidth = 3; g.beginPath(); g.arc(24, 5, 6, .3, 2.84); g.stroke(); forma(); g.strokeStyle = '#24130c'; g.lineWidth = 2; g.stroke(); return camisas[k.id] = c.toDataURL();
}
function mostraTimes() { const [A, B, res] = uniformes(...escolha.ids); S = { ...novo(), real: [...escolha.ids], nivel: escolha.campo, times: escolha.ids.map(i => CLUBES[i].nome), lista: [] }; Campo.times(A, B); Campo.monta(escolha.campo); return res; }
function vestiario() {
  const reserva = mostraTimes(); setaFase('vestiario'); $('#placar').hidden = $('#barras').hidden = true; bando = null; blecaute = false; app.classList.remove('surto'); guarda.poe('var-escolha', escolha);
  const craques = i => elenco(escolha.ids[i]).map(j => j.nome).join(', '), L = LIGAS[escolha.liga], ordem = [...L.ids].sort((a, b) => CLUBES[a].nome.localeCompare(CLUBES[b].nome, 'pt'));
  show(`<h2>Escolha o jogo</h2><div class="duelo" role="group" aria-label="Vaga que você está escolhendo">${[0, 1].map(i => `<button data-vaga="${i}" aria-pressed="${escolha.vaga === i}"><img src="${camisa(i && reserva ? uniformes(...escolha.ids)[1] : CLUBES[escolha.ids[i]])}" alt=""><b>${CLUBES[escolha.ids[i]].nome}</b><span>${i ? 'Visitante' : 'Mandante'}${i && reserva ? ', de reserva' : ''}</span></button>`).join('')}</div>
  <button class="op pri" id="joga">Apitar este jogo</button>
  <div class="dif quatro" role="group" aria-label="Competição">${Object.entries(LIGAS).map(([k, x]) => `<button class="op" data-liga="${k}" aria-pressed="${k === escolha.liga}">${x.nome}</button>`).join('')}</div>
  <p class="mini">${ordem.length} clubes de 2026. Toque para pôr de ${escolha.vaga ? 'visitante' : 'mandante'}.</p>
  <div class="clubes">${ordem.map(i => `<button data-clube="${i}" aria-pressed="${escolha.ids.includes(i)}"><img src="${camisa(CLUBES[i])}" alt=""><span>${CLUBES[i].nome}</span></button>`).join('')}</div>
  <p><b>Campo</b></p><div class="dif dois" role="group" aria-label="Campo">${CAMPOS.map((n, i) => `<button class="op" data-campo="${i}" aria-pressed="${i === escolha.campo}">${n}</button>`).join('')}</div>
  <div class="papel mini"><p><b>${CLUBES[escolha.ids[0]].nome}:</b> ${craques(0)}.</p><p><b>${CLUBES[escolha.ids[1]].nome}:</b> ${craques(1)}.</p></div>
  <button class="op" id="sorte">Sortear um jogo</button><button class="op" id="sai">Voltar</button>
  <p class="mini">Paródia de fã. Os craques são caricaturas com nomes inventados, e nada aqui tem ligação com clubes, atletas ou competições.</p>`, {
    '[data-vaga]': b => { escolha.vaga = +b.dataset.vaga; revestir(`[data-vaga="${escolha.vaga}"]`); }, '[data-liga]': b => { escolha.liga = b.dataset.liga; revestir(`[data-liga="${escolha.liga}"]`); }, '[data-campo]': b => { escolha.campo = +b.dataset.campo; revestir(`[data-campo="${escolha.campo}"]`); },
    '[data-clube]': b => { const id = b.dataset.clube, v = escolha.vaga; if (escolha.ids[1 - v] === id) escolha.ids.reverse(); else escolha.ids[v] = id; escolha.vaga = 1 - v; revestir(`[data-clube="${id}"]`); },
    '#sorte': () => { escolha.ids = sorteia(L.ids).slice(0, 2); revestir('#sorte'); $('#mesa').scrollTop = 0; }, '#sai': () => { som('clique'); abertura(); },
    '#joga': () => { som('apito'); const pega = (ev, n) => sorteia(Object.keys(CENAS).filter(t => t !== ULTIMO && !FORA_DO_REAL.includes(t) && !!CENAS[t].evento === ev)).slice(0, n); mostraTimes(); S.lista = [...pega(false, 6), ...pega(true, 3)].map(cena).sort((a, b) => CENAS[a[0]].min - CENAS[b[0]].min).concat([[ULTIMO, 0]]); preparaJogo(); chamada(); } });
}
function revestir(foco) { som('clique'); const y = $('#mesa').scrollTop; vestiario(); $('#mesa').scrollTop = y; painel.querySelector(foco)?.focus({ preventScroll: true }); }
function pintaVestiario() { // os dois times perfilados, cada um se aquecendo no seu ritmo
  const atores = [], luvas = goleiros(...uniformes(...escolha.ids)), passo = W < 260 ? 1.22 : 1.5;
  for (const lado of [0, 1]) elenco(escolha.ids[lado]).forEach((j, i) => {
    const d = (i - 2.5) * passo, f = Math.floor((relogio + i * .7 + lado * .4) / 1.5) % 4, pose = calmo ? 'para' : ['para', 'corre', 'para', 'bracos'][f];
    atores.push({ id: lado + '-' + i, x: 22 + d + (lado ? 4 : -3.2), y: 14 - d + (lado ? 4 : -3.2), time: i ? 'AB'[lado] : 'G', corpo: j.corpo, vis: j.vis, kit: i ? null : luvas[lado], pose, dir: i < 3 ? 1 : -1, tipo: i, q: Math.floor(relogio * 9 + i) % 4, nome: j.nome, mini: 1, fixo: 55 + [0, 9.5, 19][i % 3] });
  });
  const [x, y] = Campo.iso(22, 14); cam = [x, y - 30];
  Campo.desenha(ctx, W, H, { atores, bola: { x: 22, y: 14 }, cam, t: relogio, noite: 0, surto: 0, festa: false }, nit);
}

/* ---------- carreira ---------- */
const guardaCarreira = passo => { S.passo = passo; checkpoint = structuredClone(S); guarda.poe('var-carreira', checkpoint); };
function retoma() { const p = { convoca, talentos, bairro, recado: bairro, loja: bairro, chamada }[S.passo] || convoca; if (S.lista.length) preparaJogo(); p(); }
const folga = () => { setaFase('folga');  $('#barras').hidden = false; $('#placar').hidden = true; bando = null; blecaute = false; atualiza(); };
const custo = n => Math.round(((ALUGUEL + n * 70) * D().custo - (talento('marmita') ? 40 : 0)) / 5) * 5;
const grana = () => `<p class="grana"><span>Semana ${S.sem} de ${SEMANAS}</span><b>${reais(S.din)}</b></p>`;
const resumo = () => ({ a: S.a, b: S.b, t: [...S.times], n: S.nivel, ok: S.log.filter(l => l.ok === 2).length, de: S.lista.length });
const historico = () => `<div class="papel"><h3>Sua carreira</h3><ul class="conta">${S.jogos.map(j => `<li><span>${j.t[0]} ${j.a} x ${j.b} ${j.t[1]}<br><span class="mini">${NIVEIS[j.n].nome}</span></span><b>${j.ok} de ${j.de}</b></li>`).join('')}<li><span>No bolso</span><b>${reais(S.din)}</b></li></ul>${S.tal?.length ? `<p class="mini">Talentos: ${S.tal.map(i => TALENTOS.find(t => t.id === i)?.nome).join(', ')}.</p>` : ''}</div>`;
function convoca() {
  if (S.preparada !== S.sem) { // sorteia a partida da semana uma única vez
    const N = NIVEIS[S.nivel], cenas = S.monte.splice(0, 3);
    if (N.ligas.length) { const L = LIGAS[sorteia(N.ligas)[0]], ja = S.vistos || []; S.liga = L.nome; S.real = sorteia(L.ids).sort((a, b) => ja.includes(a) - ja.includes(b)).slice(0, 2); S.vistos = [...ja, ...S.real]; S.times = S.real.map(i => CLUBES[i].nome); // clubes reais sorteados
      cenas.forEach(([t], i) => { if (!FORA_DO_REAL.includes(t)) return; const ev = !!CENAS[t].evento, serve = x => !FORA_DO_REAL.includes(x) && !!CENAS[x].evento === ev, k = S.monte.findIndex(c => serve(c[0])); const nova = k >= 0 ? S.monte.splice(k, 1)[0] : cena(sorteia(Object.keys(CENAS).filter(x => x !== ULTIMO && serve(x) && !cenas.some(c => c[0] === x)))[0]); S.monte.push(cenas[i]); cenas[i] = nova; });
    } else { S.real = null; S.liga = ''; const T = sorteia(Object.keys(TIMES)), cor = n => rgb(TIMES[n][0]); S.times = [T[0], T.slice(1).sort((a, b) => (longe(cor(b), cor(T[0])) > 120) - (longe(cor(a), cor(T[0])) > 120))[0]]; }
    S.lista = [...cenas.sort((a, b) => CENAS[a[0]].min - CENAS[b[0]].min), [ULTIMO, 0]]; S.nAcao = 0;
    Object.assign(S, { i: 0, a: 0, b: 0, par: 0, log: [], preparada: S.sem, bat: 2 + D().bat + (tem('bateria') ? 1 : 0) + (S.flags.cleitinho ? 1 : 0) });
  }
  preparaJogo(); folga(); guardaCarreira('convoca'); const N = NIVEIS[S.nivel];
  show(`${grana()}<h2>Você foi escalado</h2><div class="papel"><h3>${S.times[0]} x ${S.times[1]}</h3><p>${S.liga || N.nome}, ${N.local}. ${N.texto}</p><p>Cachê de ${reais(N.cache)}, mais R$ 15 por decisão certa. Dificuldade: ${D().nome}.</p></div>
  <button class="op pri" id="ir">Ir para o jogo</button>
  <ul class="escada">${NIVEIS.map((n, i) => `<li data-e="${i === S.nivel ? 'aqui' : i < S.nivel ? 'passou' : ''}"><span>${n.nome}</span><span>${n.rep ? 'reputação ' + n.rep : 'aberto'}</span></li>`).reverse().join('')}</ul>
  ${S.sem === 1 ? '<p class="mini">Na várzea os mesmos jogadores defendem todos os times. Suba de fase e o sorteio passa a ter clubes de verdade.</p>' : ''}`, { '#ir': () => { som('apito'); chamada(); } });
}
function fimDeJogo() {
  S.treino = 0;
  const N = NIVEIS[S.nivel], r = resumo(), bonus = r.ok * 15, antes = S.nivel; let extra = '';
  S.jogos.push(r); S.maxNivel = Math.max(S.maxNivel, S.nivel); S.din += N.cache + bonus - custo(S.nivel);
  const peso = Math.round((5 + S.nivel * 4) * D().perda); S.men = Math.max(0, S.men - peso);
  if (S.flags.suborno) { if (S.a > S.b) { S.din += 150; muda([0, 0, -8, 0]); extra = `O presidente do ${S.times[0]} deixou mais R$ 150 na sua caixa de correio.`; } else { muda([0, 0, 0, -8]); extra = `O presidente do ${S.times[0]} perdeu e sabe onde você mora.`; } S.flags.suborno = 0; }
  const divida = S.din < 0; if (divida) { S.din = 0; muda([0, 0, 0, -14]); }
  if (S.men <= 0) return final('sumiu'); if (S.rep <= 0 || S.int <= 0) return final('banido');
  if (S.sem >= SEMANAS) return (S.pistas || 0) >= 4 ? ultimaNoite() : final();
  if (S.nivel < 3 && S.rep >= NIVEIS[S.nivel + 1].rep) S.nivel++; else if (S.rep < NIVEIS[S.nivel].rep - 8) S.nivel--;
  folga();
  show(`<h2>${S.nivel > antes ? 'Você subiu!' : S.nivel < antes ? 'Você caiu' : 'Fim de jogo'}</h2><p>${S.nivel > antes ? `Semana que vem tem ${NIVEIS[S.nivel].nome}.` : S.nivel < antes ? `Sua reputação não segurou. Volta para o ${NIVEIS[S.nivel].nome}.` : S.nivel === 3 ? 'Você continua na Copa.' : `Faltou reputação para o ${NIVEIS[S.nivel + 1].nome}: precisa de ${NIVEIS[S.nivel + 1].rep}, você tem ${S.rep}.`}</p>
  <div class="papel"><h3>${r.t[0]} ${r.a} x ${r.b} ${r.t[1]}</h3><ul class="conta"><li><span>Cachê</span><b>${reais(N.cache)}</b></li><li><span>${r.ok} de ${r.de} decisões certas</span><b>${reais(bonus)}</b></li><li><span>Aluguel, comida e passagem</span><b>${reais(-custo(antes))}</b></li><li><span>No bolso</span><b>${reais(S.din)}</b></li></ul></div>
  <p>A semana de trabalho custou ${peso} de saúde mental.</p>${divida ? '<p>O dinheiro não deu. O dono da casa trocou a fechadura e a sua saúde mental foi junto.</p>' : ''}${extra ? `<p>${extra}</p>` : ''}<button class="op pri" id="segue">Ir para casa</button>`, { '#segue': () => { som('clique'); talentos(); } });
  S.sem++; S.log = []; S.oferta = null; S.dia = null; guardaCarreira('talentos');
}
function talentos() { // três sorteados, leva um
  const livres = TALENTOS.filter(t => !talento(t.id)); S.oferta = S.oferta || sorteia(livres).slice(0, 3).map(t => t.id); folga(); guardaCarreira('talentos');
  show(`${grana()}<h2>O que você aprendeu?</h2><p>Escolha um talento. Ele vale até o fim da carreira.</p>${S.oferta.map(id => { const t = TALENTOS.find(t => t.id === id); return `<button class="op item" data-t="${id}">${foto(t.img, 'ico')}<span>${t.nome}<span>${t.desc}</span></span></button>`; }).join('')}${S.tal?.length ? `<p class="mini">Você já tem: ${S.tal.map(i => TALENTOS.find(t => t.id === i)?.nome).join(', ')}.</p>` : ''}`,
    { '[data-t]': b => { som('clique'); (S.tal = S.tal || []).push(b.dataset.t); S.oferta = null; S.dia = null; bairro(); } });
}
/* ---------- o bairro ---------- */
let bai = null;
const PERIODOS = ['manhã', 'tarde', 'noite', 'madrugada'];
const recadoDoDia = () => S.dia.recado ? null : S.int < 45 && !S.flags.correg ? CORREGEDORIA : RECADOS[S.recados[0]];
function bairro() {
  folga(); S.dia = S.dia || { per: 0, feito: {}, irritado: S.jogos.length && S.jogos[S.jogos.length - 1].ok < 3 ? 1 : Math.random() < .35 ? 1 : 0 }; guardaCarreira('bairro');
  Campo.times(...['Poeirão', 'Baixada']); Bairro.monta(); const c = LUGARES.casa;
  bai = { aberto: false, perto: null, t: 0, gente: MORADORES.map((m, i) => ({ ...m, x0: m.x, y0: m.y, pose: 'para', dir: 1, q: 0, prox: 1 + i * .7, fala_: 0 })), zidane: { x: 12, y: 19.4, time: 'C', pose: 'corre', dir: 1, q: 0, tipo: 0, alvo: null, prox: 0 }, kombi: { x: -8, y: 16.8, time: 'K', pose: 'para', dir: 1 }, bravo: null };
  if (S.dia.irritado) bai.bravo = { x: 42, y: 16, time: 'B', pose: 'para', dir: -1, q: 0, tipo: 5, est: 'olha', t: 0 };
  juiz = { x: c.x, y: c.y + 1, dir: 1, anda: false }; cam = Campo.iso(juiz.x, juiz.y); alvo = null; teclas.clear(); visita();
}
function visita() { // modo de andar
  bai.aberto = false; bai.perto = null; bai.desenhado = null; alvo = null; teclas.clear(); setaFase('bairro'); atualiza(); painelBairro();
}
function painelBairro() {
  const R = recadoDoDia(), onde = R && ENCONTROS[R.de], L = bai.perto, livre = 3 - S.dia.per, nomes = { feira: 'na feira', casa: 'em casa', radio: 'na rádio', liga: 'na liga' };
  show(`${L ? `<button class="op pri" id="entra">${L.rot}</button>` : ''}${grana()}<h2>${S.dia.per > 2 ? 'Já é madrugada' : 'O bairro, de ' + PERIODOS[S.dia.per]}</h2><p>${S.dia.per > 2 ? 'Não dá para fazer mais nada hoje. Hora de ir para casa.' : `Você ainda tem ${livre} ${livre > 1 ? 'períodos' : 'período'} antes do jogo. Trabalhar, treinar e conversar gastam tempo. Compras, não.`}</p>
  <div class="papel mini"><p><b>${R ? R.de : 'Nenhum recado'}</b>${R ? ` quer falar com você ${typeof onde[0] === 'string' ? nomes[onde[0]] || '' : 'na rua'}: siga o círculo amarelo.` : ' por hoje.'}</p>${bai.bravo ? '<p><b>Cuidado:</b> tem um torcedor irritado na rua. Se ele correr, entre em algum lugar.</p>' : ''}<p><b>Pistas do juiz titular:</b> ${S.pistas || 0} de ${PISTAS.length}.</p></div>
  <p class="mini">Ande com WASD, setas ou segurando o dedo. Espaço entra nos lugares.</p>`, { '#entra': () => entra(bai.perto) });
}
function pertos() { // tudo com que dá para interagir agora
  const l = Object.entries(LUGARES).map(([id, q]) => ({ id, x: q.x, y: q.y, rot: 'Entrar: ' + q.nome })), R = recadoDoDia(), z = bai.zidane;
  if (R) { const o = ENCONTROS[R.de], q = typeof o[0] === 'string' ? { x: LUGARES[o[0]].x + 2, y: LUGARES[o[0]].y + .4 } : { x: o[0], y: o[1] }; l.push({ id: 'recado', ...q, rot: 'Falar com: ' + R.de }); }
  if (!S.dia.pista && (S.pistas || 0) < PISTAS.length) { const p = PISTAS[S.pistas || 0]; l.push({ id: 'pista', x: p.x, y: p.y, rot: 'Examinar' }); }
  if (!S.dia.feito.zidane) l.push({ id: 'zidane', x: z.x, y: z.y, rot: 'Fazer carinho no Zidane' }); return l;
}
function passoBairro(dt) {
  const b = bai; if (!b) return; b.t += dt;
  const vaga = (o, v, raio) => { o.prox -= dt; if (o.prox <= 0) { o.prox = 1.5 + Math.random() * 3; o.alvo = Math.random() < .55 ? [(o.x0 ?? o.x) + (Math.random() - .5) * raio, (o.y0 ?? o.y) + (Math.random() - .5) * raio] : null; } o.pose = 'para'; if (o.alvo) { const dx = o.alvo[0] - o.x, dy = o.alvo[1] - o.y, m = Math.hypot(dx, dy); if (m < .3) o.alvo = null; else { const x = o.x, y = o.y; Bairro.anda(o, dx / m * v * dt, dy / m * v * dt); if (Math.hypot(o.x - x, o.y - y) < v * dt * .3) o.alvo = null; o.pose = 'corre'; if (Math.abs(dx - dy) > .1) o.dir = dx - dy > 0 ? 1 : -1; } } o.q = Math.floor(relogio * 7 + (o.tipo || 0)) % 4; };
  if (!b.aberto) {
    const x = juiz.x, y = juiz.y; move(dt * .92); const dx = juiz.x - x, dy = juiz.y - y; juiz.x = x; juiz.y = y; Bairro.anda(juiz, dx, dy);
    if (alvo && Math.hypot(juiz.x - x, juiz.y - y) < .001) juiz.anda = false;
  }
  for (const g of b.gente) { vaga(g, 1.5, 5); const d = Math.hypot(g.x - juiz.x, g.y - juiz.y); g.fala_ -= dt; if (d < 3.2 && g.fala_ < -4) { g.fala_ = 4.5; g.fala = g.falas[Math.floor(Math.random() * g.falas.length)]; } if (g.fala_ < 0) g.fala = null; }
  if (!S.dia.feito.zidane || b.t > 0) { const z = b.zidane; z.x0 = z.x; z.y0 = z.y; if (Math.hypot(z.x - juiz.x, z.y - juiz.y) < 2.6) { z.pose = 'senta'; z.alvo = null; z.prox = 1; } else vaga(z, 4, 12); if (z.pose === 'para') z.pose = 'senta'; }
  b.kombi.x += 3.4 * dt; if (b.kombi.x > 56) b.kombi.x = -40; b.kombi.fala = b.kombi.x > 0 && b.kombi.x < 46 && Math.floor(b.t / 3) % 2 ? 'OLHA O OVO, TRINTA OVO DEZ REAL' : null;
  const v = b.bravo; if (v && !b.aberto) {
    const dx = juiz.x - v.x, dy = juiz.y - v.y, d = Math.hypot(dx, dy) || 1; v.q = Math.floor(relogio * 10) % 4; v.fala = null; if (Math.abs(dx - dy) > .2) v.dir = dx - dy > 0 ? 1 : -1;
    if (v.est === 'olha') { v.pose = 'para'; if (d < 11) { v.est = 'corre'; v.t = 13; som('vaia'); } }
    else if (v.est === 'corre') { v.t -= dt; v.pose = 'corre'; v.fala = Math.floor(b.t) % 4 < 2 ? 'Vem cá, seu ladrão!' : null; Bairro.anda(v, dx / d * 6.1 * dt, dy / d * 6.1 * dt); if (d < 1.1) return pego(); if (v.t <= 0) { v.est = 'cansou'; v.fala = 'Domingo... a gente... conversa...'; S.dia.irritado = 0; } }
    else { v.pose = 'cai'; v.fala = 'Domingo... a gente... conversa...'; }
  }
  if (b.aberto) return; const L = pertos().map(p => ({ ...p, d: Math.hypot(p.x - juiz.x, p.y - juiz.y) })).filter(p => p.d < 1.9).sort((a, c) => a.d - c.d)[0] || null;
  const ch = L ? L.id : ''; if (ch !== b.desenhado) { b.desenhado = ch; b.perto = L; const o = $('#olho'); o.dataset.q = 2; o.textContent = L ? L.rot : ''; o.hidden = !L; painelBairro(); }
}
function pintaBairro() {
  const b = bai, [jx, jy] = Campo.iso(juiz.x, juiz.y); cam[0] += (jx - cam[0]) * .12; cam[1] += (jy - 12 - cam[1]) * .12; const R = recadoDoDia(), l = pertos(), rec = l.find(p => p.id === 'recado'), pis = l.find(p => p.id === 'pista'), noite = [0, .42, .8, .95][Math.min(3, S.dia.per)], gente = [...b.gente, b.zidane, b.kombi];
  if (b.bravo) gente.push({ ...b.bravo, nome: b.bravo.est === 'corre' ? '!' : 'Torcedor irritado' });
  if (rec) { const o = ENCONTROS[R.de], s = o[o.length - 1]; gente.push(s.includes('.') ? { x: rec.x, y: rec.y, img: s, nome: R.de, cor: '#ffcd2b' } : { x: rec.x, y: rec.y, time: s, pose: s === 'V' ? 'filma' : 'para', dir: -1, tipo: 1, q: 0, nome: R.de, cor: '#ffcd2b' }); }
  if (S.dia.per >= 2 && Math.hypot(juiz.x - 40, juiz.y - 30) > 7) gente.push({ x: 40.4, y: 30.4, time: 'S', pose: 'para', dir: -1, tipo: 0, q: 0 }); // some quando você chega perto
  Bairro.desenha(ctx, W, H, { juiz: { ...juiz, time: 'J', pose: juiz.anda && !b.aberto ? 'corre' : 'para', q: Math.floor(relogio * 11) % 4, tipo: 1, nome: null }, gente, pistas: pis ? [{ x: pis.x, y: pis.y, img: PISTAS[S.pistas || 0].img, pista: 1 }] : [], marcas: [...Object.values(LUGARES).map(q => ({ x: q.x, y: q.y, cor: 'rgba(255,246,230,.75)' })), ...(rec ? [{ x: rec.x, y: rec.y, cor: '#ffcd2b' }] : [])], cam, t: relogio, noite }, nit);
}
function pego() {
  S.dia.irritado = 0; bai.bravo = null; const perde = Math.min(20, S.din); S.din -= perde; const d = muda([0, -3, 0, -7]); som('vaia');
  conversa('B.bracos', 'O torcedor alcançou você', 'Ele explicou o lance de domingo com gestos, um guardanapo e o seu saleiro. No fim, pediu vinte reais para a condução.', `${d}${perde ? `<li class="m">${reais(-perde)}</li>` : ''}`);
}
function conversa(img, titulo, texto, deltas = '', opcoes = [], volta = 'Voltar para a rua') { // caixa de diálogo do bairro
  if (S.men <= 0) return final('sumiu'); if (S.rep <= 0 || S.int <= 0) return final('banido');
  bai.aberto = true; juiz.anda = false; setaFase('bairro'); $('#olho').hidden = true; atualiza(); guardaCarreira('bairro');
  show(`${grana()}<div class="gente">${foto(img)}<h2>${titulo}</h2></div>${texto ? `<div class="papel"><p>${texto}</p></div>` : ''}${deltas ? `<ul class="deltas">${deltas}</ul>` : ''}${opcoes.map((o, i) => { const caro = o.din < 0 && S.din + o.din < 0, tarde = o.gasta && S.dia.per > 2, ja = o.uma && S.dia.feito[o.rot]; return `<button class="op" data-o="${i}" ${caro || tarde || ja ? 'disabled' : ''}>${o.rot}${caro ? ' (sem dinheiro)' : tarde ? ' (já é tarde)' : ja ? ' (já foi hoje)' : o.gasta ? ' · 1 período' : ''}</button>`; }).join('')}${volta ? `<button class="op ${opcoes.length ? '' : 'pri'}" id="sairua">${volta}</button>` : ''}`,
    { '[data-o]': b => { som('clique'); opcoes[b.dataset.o].faz(); }, '#sairua': () => { som('clique'); visita(); } });
}
function faz(o, img, titulo) { // aplica o efeito de uma escolha e mostra o resultado
  if (o.gasta) S.dia.per++; if (o.uma) S.dia.feito[o.rot] = 1; if (o.treino) S.treino = 1; if (o.flag) S.flags[o.flag] = 1; let resp = o.resp, din = o.din || 0;
  if (o.aposta) { const g = Math.random() < .5; din = g ? o.aposta : -Math.min(o.aposta, S.din); resp = g ? 'Você bateu com a de dois. O Tião paga em notas de dois também.' : 'Você perdeu para um senhor de 91 anos, que dormiu durante metade da partida.'; }
  S.din += din; const d = muda(o.ef); conversa(img, titulo, resp, `${d}${din ? `<li class="${din > 0 ? 'p' : 'm'}">${din > 0 ? '+' : ''}${reais(din)}</li>` : ''}`);
}
function entra(p) {
  if (!p) return; som('clique'); if (bai.bravo?.est === 'corre') { bai.bravo = null; S.dia.irritado = 0; }
  if (p.id === 'mercado') return loja(); if (p.id === 'zidane') { S.dia.feito.zidane = 1; const d = muda([0, 0, 0, 6]); return conversa('C.senta', 'Zidane', 'Ele encosta a cabeça na sua perna e suspira. É a única criatura do bairro que nunca questionou uma marcação sua.', d); }
  if (p.id === 'pista') { const q = PISTAS[S.pistas || 0]; S.pistas = (S.pistas || 0) + 1; S.dia.pista = 1; const d = muda([0, 0, 0, -2]); return conversa(q.img, q.nome, `${q.texto}${S.pistas === 4 ? ' <b>Agora você entendeu. Na última semana, vai saber o que fazer.</b>' : ''}`, d); }
  if (p.id === 'recado') { const R = recadoDoDia(); return conversa(R.img || 'i.celular', R.de, R.texto, '', R.opcoes.map(o => ({ ...o, faz: () => { if (R === CORREGEDORIA) S.flags.correg = 1; else S.recados.shift(); S.dia.recado = 1; faz(o, R.img || 'i.celular', R.de); } })), 'Agora não'); }
  if (p.id === 'casa') { const sobra = Math.max(0, 3 - S.dia.per), R = recadoDoDia() === CORREGEDORIA; return conversa('i.cafe', 'Sua casa', R ? 'Tem um carro da corregedoria parado na esquina. Melhor resolver isso na liga antes de dormir.' : `A cama range, mas é sua.${sobra ? ` Se dormir agora, os ${sobra > 1 ? sobra + ' períodos que sobraram viram' : 'período que sobrou vira'} descanso: saúde mental +${sobra * 5}.` : ''}`, '', R ? [] : [{ rot: 'Dormir até o dia do jogo', faz: () => { S.men = Math.min(100, S.men + sobra * 5); if (!S.dia.recado) S.recados.push(S.recados.shift()); S.dormiu = 0; bai = null; convoca(); } }]); }
  const a = ATIVIDADES[p.id], q = LUGARES[p.id]; conversa(a.img, q.nome, p.id === 'titular' && S.pistas >= 4 ? 'A porta está aberta. Em cima da mesa, um bilhete com a sua letra: "Última semana. Círculo central. Leva a placa."' : a.texto, '', a.opcoes.map(o => ({ ...o, faz: () => faz(o, a.img, q.nome) })));
}
function loja() {
  bai.aberto = true; juiz.anda = false; setaFase('bairro'); $('#olho').hidden = true; atualiza(); guardaCarreira('bairro');
  show(`${grana()}<h2>Mercadinho 2 Irmãos</h2><p>Aluguel, comida e passagem custam ${reais(custo(S.nivel))}, cobrados depois da partida.</p><button class="op pri" id="sairua">Voltar para a rua</button>${LOJA.map(x => { const ja = x.sempre ? S.dia.feito.sono : tem(x.id); return `<button class="op item" data-i="${x.id}" ${ja || S.din < x.preco ? 'disabled' : ''}>${foto('i.' + (x.id === 'apito' ? 'aut' : x.id), 'ico')}<span>${x.nome}<span>${x.desc}</span></span><b>${ja ? (x.sempre ? 'Feito' : 'Seu') : reais(x.preco)}</b></button>`; }).join('')}`,
  { '[data-i]': b => { const x = LOJA.find(l => l.id === b.dataset.i), y = $('#mesa').scrollTop; som('clique'); S.din -= x.preco; if (x.sempre) { S.dia.feito.sono = 1; S.men = Math.min(100, S.men + 20); } else S.itens.push(x.id); loja(); $('#mesa').scrollTop = y; }, '#sairua': () => { som('clique'); visita(); } });
}
function ultimaNoite() { // sétimo final: só para quem achou as pistas
  folga(); blecaute = true; som('choque');
  show(`<div class="gente">${foto('S.para')}<h2>A última noite</h2></div><p>O campeonato acabou. No caminho de casa, a luz do campo está apagada, mas alguém está de pé no círculo central. Você sabe quem é. Você sabe o que ele espera.</p><button class="op pri" id="vaila">Entrar no campo com a placa</button><button class="op" id="vaicasa">Ir para casa</button>`, { '#vaila': () => final('titular'), '#vaicasa': () => { blecaute = false; final(); } });
}

/* ---------- entrada ---------- */
const nomeTecla = e => e.key.length === 1 ? e.key.toLowerCase() : e.key;
addEventListener('keydown', e => { const k = nomeTecla(e); if ((fase === 'rolando' || fase === 'acao' || fase === 'bairro' && !bai.aberto) && /^(Arrow|[wasd]$)/.test(k)) { teclas.add(k); e.preventDefault(); } if (fase === 'bairro' && !bai.aberto && (k === ' ' || k === 'e' || k === 'Enter') && bai.perto && e.target.tagName !== 'BUTTON') { e.preventDefault(); if (!e.repeat) entra(bai.perto); return; } if (fase === 'acao' && ac_?.vivo && k === ' ') { e.preventDefault(); if (!e.repeat) apitaAcao(); } });
addEventListener('keyup', e => teclas.delete(nomeTecla(e))); addEventListener('blur', () => teclas.clear());
const mira = e => { if (fase !== 'rolando' && fase !== 'acao' && !(fase === 'bairro' && !bai.aberto)) return; const r = tela.getBoundingClientRect(); alvo = Campo.inv((e.clientX - r.left) / esc - W / 2 + cam[0], (e.clientY - r.top) / esc - H / 2 + cam[1]); };
tela.addEventListener('pointerdown', e => { tela.setPointerCapture(e.pointerId); mira(e); });
tela.addEventListener('pointermove', e => { if (e.buttons) mira(e); });
// na abertura a bola segue o ponteiro, mesmo por cima do menu
const noCampo = e => { const r = tela.getBoundingClientRect(); return Campo.inv((e.clientX - r.left) / esc - W / 2 + cam[0], (e.clientY - r.top) / esc - H / 2 + cam[1]); };
addEventListener('pointermove', e => { if (fase !== 'abertura' || !ini) return; const [x, y] = noCampo(e); ini.mira = [Math.min(43, Math.max(1, x)), Math.min(27, Math.max(1, y))]; ini.parado = 0; });
tela.addEventListener('pointerdown', e => { if (fase !== 'abertura' || !ini) return; const [x, y] = noCampo(e); ini.mira = [Math.min(43, Math.max(1, x)), Math.min(27, Math.max(1, y))]; ini.parado = 0; apitaInicio(x, y); });
$('#mudo').addEventListener('click', e => { mudo = !mudo; e.target.textContent = mudo ? 'Som desligado' : 'Som ligado'; e.target.setAttribute('aria-pressed', mudo); });

const boot = d => { if (d?.S) { S = d.S; if (S.carreira) retoma(); else { S.lista?.length ? preparaJogo() : (S = novo(), preparaJogo()); chamada(); } } else abertura(); };
S.lista && preparaJogo(); document.fonts?.load('400 19px "Jersey 10"').then(() => Campo.monta()).catch(() => {});
mede();
Campo.pronto.then(() => {
Campo.monta(S.nivel);
if (window.claude?.hot?.ready) window.claude.hot.ready(boot); else boot(window.claude?.hot?.data);
});
requestAnimationFrame(quadro);
if (location.protocol === 'file:' || location.hostname === 'localhost') window.__jogo = { get S() { return S; }, get viu() { return viu; }, get fase() { return fase; }, poe(x) { Object.assign(S, x); atualiza(); }, vai(i) { S.i = i; chamada(); }, juiz: () => juiz, lance, enxerga, elenco, acao, passo: passoAcao, get ac() { return ac_; }, sai(g) { terminaAcao(g); }, pertos, entra, get bai() { return bai; }, passoB: passoBairro, set teclas(v) { teclas.clear(); v.forEach(k => teclas.add(k)); }, monta() { preparaJogo(); chamada(); }, prepara: preparaJogo, set t(v) { t = v; }, pula(v) { t = lance().dur; viu = v; } };
}
