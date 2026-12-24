/* Personagens do jogo, desenhados em pixel art na hora (sem imagem pronta).
   Cada peça (perna, tronco, cabeça...) é desenhada grande, reduzida para a grade de pixels e ganha contorno próprio.
   O nome é "letra.pose": J juiz, L bandeirinha, V Cleitinho, A e B jogadores, G goleiro, N gandula, P Seu Ananias, T técnico,
   M menino, C cachorro, S sombra. Todos olham para a direita. O rosto vem de uma frase de traços, lida por Bonecos.le. */
const Bonecos = (() => {
  const R = 2, SS = 3, L = 88, A = 84, PE = 78, AX = 44; // pixels por unidade, sobreamostra, caixa, linha do chão, eixo
  const TINTA = '#21130f';
  const PELES = ['#f6c49c', '#e3a273', '#b97a4c', '#8a5535', '#60392a'];
  const CABELOS = { preto: '#2a211f', castanho: '#5d3b25', claro: '#8f6236', loiro: '#e3b84c', platinado: '#efe4bd', ruivo: '#b3531f', grisalho: '#8d8c92', branco: '#d9d8dc', rosa: '#e06a9c', azul: '#3f78d8' };
  const CORTES = ['curto', 'raspado', 'topete', 'lado', 'cacheado', 'black', 'dread', 'longo', 'coque', 'moicano', 'tranca', 'franja', 'calvo', 'careca', 'tigela', 'espetado', 'tras'];
  const mexe = (h, f) => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const q = c.map((v, i) => f < 0 ? v * (1 + f) + [38, 14, 52][i] * -f * .5 : v + ([255, 244, 214][i] - v) * f); return '#' + q.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join(''); };
  const tons = {}; const escuro = h => tons[h] || (tons[h] = mexe(h, -.3)), claros = {}, claro = h => claros[h] || (claros[h] = mexe(h, .28));

  /* ---- traços: "2 raspado preto barba fino nariz alto tatuado" ---- */
  const lidos = {};
  function le(txt) {
    if (lidos[txt]) return lidos[txt]; const w = txt.split(/\s+/), tem = x => w.includes(x), cor = w.find(x => CABELOS[x]) || 'preto', tingido = /loiro|platinado|rosa|azul/.test(cor) && !tem('0');
    return lidos[txt] = { ch: txt, pele: PELES[w.find(x => /^[0-4]$/.test(x)) || 1], tom: +(w.find(x => /^[0-4]$/.test(x)) || 1), corte: w.find(x => CORTES.includes(x)) || 'curto', cab: CABELOS[cor], sob: tingido ? CABELOS.preto : cor === 'platinado' || cor === 'branco' ? CABELOS.grisalho : CABELOS[cor],
      barba: ['barbao', 'barba', 'cavanhaque', 'bigode', 'bigodao', 'cerrada', 'mosca'].find(tem) || '', cbarba: CABELOS[(w.find(x => /^b-/.test(x)) || '').slice(2)] || (tingido ? CABELOS.preto : CABELOS[cor]),
      w: tem('fino') ? 18.4 : tem('redondo') ? 23 : tem('largo') ? 23.4 : 20.8, h: tem('comprido') ? 50 : tem('redondo') ? 44 : 46.5, j: tem('quadrado') ? .93 : tem('fino') ? .62 : tem('redondo') ? .84 : tem('largo') ? .86 : .74, queixo: tem('queixo') ? 5 : tem('quadrado') ? 2 : 0,
      nariz: tem('narigao') ? 1.5 : tem('nariz') ? 1.24 : tem('narizinho') ? .78 : 1, batata: tem('batata'), adunco: tem('adunco'), orelha: tem('orelhudo') ? 1.4 : tem('orelhinha') ? .75 : 1, sobr: tem('sobrancelha') ? 1.6 : 1, junta: tem('monocelha'), olho: tem('olhao') ? 1.18 : tem('olhinho') ? .74 : 1,
      iris: tem('azulado') ? '#4a86b8' : tem('esverdeado') ? '#5f8a4c' : tem('mel') ? '#94602a' : '#2b1712', sono: tem('sonolento'), dentes: tem('dentes'), labio: tem('labios'), faixa: tem('faixa'), tiara: tem('tiara'), tapa: tem('tapaolho'), brinco: tem('brinco'), sarda: tem('sarda'), ruga: tem('ruga'), risco: tem('risco'), entradas: tem('entradas'), degrade: tem('degrade'), bochecha: tem('bochecha'), oculos: tem('oculos'), tatu: tem('tatuado'), pescoco: tem('tatupescoco'),
      corpo: tem('forte') ? 1.17 : tem('magro') ? .88 : tem('gordo') ? 1.3 : 1, alto: tem('alto') ? 1.1 : tem('baixo') ? .88 : 1, chapeu: tem('palha') ? 'palha' : tem('bone') ? 'bone' : '', fone: tem('fone') };
  }

  /* ---- poses: q quadril, o ombros, c queixo, g inclinação da cabeça, e expressão, F lado de trás e N lado da frente = braço [cotovelo, mão] e perna [joelho, pé] ---- */
  const P = {
    para: { e: 'serio', F: [[9, -21, 9.6, -14.5], [3.6, -7, 4.6, 0]], N: [[-9.4, -21, -9, -14], [-3.6, -7, -4.4, 0]] },
    corre0: { e: 'esforco', q: [0, -14.5], o: [2.4, -26.5], c: [4.4, -28], g: .05, F: [[11, -21.5, 15, -26.5], [-3, -8, -11, -7.5]], N: [[-9, -21, -14, -17.5], [6, -11, 9.5, -2.5]] },
    corre1: { e: 'esforco', q: [0, -15.5], o: [2.4, -27.5], c: [4.4, -29], g: .05, F: [[9.6, -21, 12.5, -18], [5, -9.6, -1.5, -7]], N: [[-7.6, -21, -4.4, -16], [1.4, -7.6, 1, 0]] },
    corre2: { e: 'esforco', q: [0, -14.5], o: [2.4, -26.5], c: [4.4, -28], g: .05, F: [[4, -19.5, 0, -15], [7, -11, 11, -2.5]], N: [[-5, -19.6, 3, -22], [-4, -8, -11.5, -7.5]] },
    corre3: { e: 'esforco', q: [0, -15.5], o: [2.4, -27.5], c: [4.4, -29], g: .05, F: [[9.6, -21, 12.5, -18], [2, -7.6, 2.4, 0]], N: [[-7.6, -21, -4.4, -16], [3.6, -9.6, -3.4, -7]] },
    bracos: { e: 'grito', F: [[12.5, -30, 14.5, -39], [4.4, -7, 6, 0]], N: [[-12.5, -30, -14.5, -39], [-4.4, -7, -6, 0]] },
    mao: { e: 'grito', c: [-1, -28.6], F: [[12, -30.5, 15, -40.5], [4.4, -7, 6, 0]], N: [[-10.6, -23, -13, -17], [-4.4, -7, -6, 0]] },
    puxa: { e: 'esforco', q: [-1, -14], o: [2.6, -25.6], c: [3.6, -27], g: .1, F: [[11, -25, 18.5, -26], [5, -8, 6, 0]], N: [[2, -20.5, 13, -21.5], [-6, -7.4, -10, 0]] },
    cai: { e: 'dor', q: [-5, -6], o: [6.5, -7.6], c: [9, -8], g: 1.32, F: [[11, -15, 17, -22], [-12, -12, -19, -8.5]], N: [[4, -1.6, 11, -.6], [-12, -3.4, -20, -1.6]] },
    carrinho: { e: 'esforco', q: [-1, -5.4], o: [-8.6, -14.4], c: [-9.4, -16], g: -.42, F: [[-1, -16, 5, -20], [7, -8.6, 9, -1]], N: [[-14.4, -8, -17, -1.4], [8, -6, 18.5, -3.4]] },
    apito: { e: 'apito', F: [[11.6, -21, 8.4, -29.4], [3.6, -7, 4.6, 0]], N: [[-9.4, -21, -9, -14], [-3.6, -7, -4.4, 0]] },
    cartao: { e: 'bravo', F: [[12, -30.6, 13.6, -41], [4, -7, 5.4, 0]], N: [[-11.6, -21.6, -7, -16.6], [-4, -7, -5.4, 0]] },
    cabeca: { e: 'susto', F: [[17.4, -31, 14.4, -42], [4, -7, 5.4, 0]], N: [[-17, -31, -13.4, -42], [-4, -7, -5.4, 0]] },
    frente: { e: 'sorriso', F: [[10.6, -20.6, 15.6, -23.4], [3.6, -7, 4.6, 0]], N: [[-8, -19.4, 1, -18], [-3.6, -7, -4.4, 0]] },
    cesta: { e: 'sorriso', F: [[11, -19.4, 6.6, -16.4], [3.6, -7, 4.6, 0]], N: [[-10, -19.6, -4, -15.4], [-3.6, -7, -4.4, 0]] },
    chuta: { e: 'grito', q: [-2, -14.6], o: [-4, -26], c: [-4, -28], g: -.1, F: [[5, -22, 9, -27], [5.6, -14, 14, -15]], N: [[-13, -22.4, -17, -18], [-3, -7.4, -4, 0]] },
    mega: { e: 'grito', F: [[11.6, -22, 13, -29], [4, -7, 5.4, 0]], N: [[-11.6, -20.4, -7, -15], [-4, -7, -5.4, 0]] },
    senta: { e: 'sorriso', q: [0, -6], o: [0, -18.4], c: [0, -20.4], F: [[9, -12, 8, -6], [8.6, -8.4, 11, 0]], N: [[-9, -12.4, -4, -7], [5, -7, 7, 0]] },
    relogio: { e: 'nada', F: [[10.6, -20.6, 4, -20], [3.6, -7, 4.6, 0]], N: [[-10, -19, 0, -17.6], [-3.6, -7, -4.4, 0]] }
  };
  const CORRE = 'corre0 corre1 corre2 corre3 ', JOGA = 'para ' + CORRE + 'cai carrinho bracos mao puxa';
  const POSES = { J: 'para ' + CORRE + 'apito amarelo=cartao vermelho=cartao panico=cabeca', L: 'para ' + CORRE + 'ergue=cartao joia=frente', V: 'para ' + CORRE + 'filma=frente bateria=frente pastel=frente festa=bracos bracos', A: JOGA, B: JOGA, G: JOGA, N: JOGA, P: 'para=cesta ' + CORRE + 'bracos', T: 'para ' + CORRE + 'bracos chuta mega', M: 'para ' + CORRE + 'senta bracos', C: CORRE + 'bola senta', S: 'para=relogio ' + CORRE };
  const LISTA = {}; for (const [l, s] of Object.entries(POSES)) for (const x of s.trim().split(' ')) { const [n, b] = x.split('='); LISTA[`${l}.${n}`] = b || n; }

  /* ---- elenco fixo ---- */
  const k = (c1, calcao, meia, mais) => ({ id: 'fixo', p: 'liso', c1, c2: c1, c3: c1, calcao, meia, gola: c1, ...mais });
  const FIXO = {
    J: ['1 lado preto bigodao nariz sobrancelha redondo gordo', k('#2d2a36', '#1f1d26', '#1f1d26', { gola: '#ffcd2b', punho: '#ffcd2b', aro: '#ffcd2b', bolso: 1, tenis: '#1d1b22' })], L: ['2 calvo grisalho bigode fino comprido oculos magro alto', k('#2d2a36', '#1f1d26', '#1f1d26', { gola: '#ff5a3c', punho: '#ff5a3c', aro: '#ff5a3c', bolso: 1, tenis: '#1d1b22' })],
    V: ['2 cacheado castanho fino oculos fone dentes magro', k('#19a89a', '#3d5486', '#3d5486', { gola: '#ffcd2b', punho: '#19a89a', calca: 1, estampa: 'VAR', tenis: '#fff6e6' })], N: ['2 raspado orelhudo olhao magro baixo', k('#b6e23a', '#26242b', '#fff6e6', { gola: '#26242b' })],
    P: ['1 calvo branco bigodao batata ruga redondo gordo palha', k('#fff1d6', '#6f4c33', '#6f4c33', { gola: '#e2cfa8', punho: '#fff1d6', calca: 1, tenis: '#4a2c1c', botao: 1 })], T: ['0 careca bigode grisalho quadrado sobrancelha ruga forte bochecha', k('#d2261f', '#d2261f', '#d2261f', { gola: '#fff6e6', punho: '#fff6e6', manga: '#d2261f', longa: 1, calca: 1, lista: '#fff6e6', tenis: '#fff6e6' })],
    M: ['2 cacheado preto olhao dentes', k('#ff8a1f', '#2f6be0', '#fff6e6', { gola: '#fff6e6' })], S: ['4 careca', k('#1c1a28', '#1c1a28', '#1c1a28', { gola: '#4b4668', punho: '#4b4668', tenis: '#1c1a28' })]
  };
  /* gente comum da várzea e da torcida: sorteada pelo número, sempre igual */
  const POVO = ['2 raspado cavanhaque dentes', '1 topete castanho narizinho', '3 black batata', '0 curto ruivo barba sarda', '2 dread cavanhaque', '1 calvo bigode ruga forte', '3 raspado barba largo forte', '1 longo castanho tiara fino', '2 moicano loiro b-preto cavanhaque brinco', '0 franja claro orelhudo', '3 tranca dentes fino', '1 curto cerrada quadrado sobrancelha', '2 cacheado redondo bochecha', '1 raspado bigode narigao'];
  const povo = n => POVO[((n % POVO.length) + POVO.length) % POVO.length];

  /* ---- grade de pixels ---- */
  const nova = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const LP = L * R, AP = A * R, grande = nova(LP * SS, AP * SS), G = grande.getContext('2d', { willReadFrequently: true });
  let alvo = null; // Uint32 da figura em montagem
  const cor32 = h => (255 << 24 | parseInt(h.slice(5, 7), 16) << 16 | parseInt(h.slice(3, 5), 16) << 8 | parseInt(h.slice(1, 3), 16)) >>> 0, PRETO = cor32(TINTA);
  /* desenha uma peça em unidades do mundo, reduz pela cor mais comum de cada bloco e põe contorno */
  function peca(fn, contorno = true) {
    G.setTransform(1, 0, 0, 1, 0, 0); G.clearRect(0, 0, grande.width, grande.height); G.setTransform(R * SS, 0, 0, R * SS, AX * R * SS, PE * R * SS); G.lineCap = G.lineJoin = 'round'; fn(G);
    const d = new Uint32Array(G.getImageData(0, 0, grande.width, grande.height).data.buffer), W = grande.width, out = new Uint32Array(LP * AP), v = new Uint32Array(9);
    for (let y = 0; y < AP; y++) for (let x = 0; x < LP; x++) {
      const o = y * SS * W + x * SS; let n = 0, cheio = 0; if (!(d[o] | d[o + 2] | d[o + W + 1] | d[o + 2 * W] | d[o + 2 * W + 2])) continue;
      for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) { const c = d[o + j * W + i]; if (c >>> 24 > 127) { v[n++] = c; cheio++; } }
      if (cheio < 5) continue; let best = v[0], q = 0; for (let i = 0; i < n; i++) { let m = 0; for (let j = i; j < n; j++) if (v[j] === v[i]) m++; if (m > q) { q = m; best = v[i]; } } out[y * LP + x] = (best | 0xff000000) >>> 0;
    }
    for (let y = 1; y < AP - 1; y++) for (let x = 1; x < LP - 1; x++) { const i = y * LP + x; if (out[i]) alvo[i] = out[i]; else if (contorno && (out[i - 1] || out[i + 1] || out[i - LP] || out[i + LP])) alvo[i] = PRETO; }
  }
  const cam = (g, f) => { g.beginPath(); f(g); };
  /* forma cheia com sombra embaixo à direita e luz em cima à esquerda */
  function vol(g, f, cor, s = 1.1, luz = 0) {
    g.save(); cam(g, f); g.fillStyle = cor; g.fill(); g.clip(); g.fillStyle = escuro(cor); g.beginPath(); g.rect(-200, -200, 400, 400); g.translate(-s, -s * .8); f(g); g.fill('evenodd'); g.translate(s, s * .8);
    if (luz) { g.fillStyle = claro(cor); g.beginPath(); g.rect(-200, -200, 400, 400); g.translate(luz, luz); f(g); g.fill('evenodd'); } g.restore();
  }
  const gomo = (x1, y1, r1, x2, y2, r2) => g => { const a = Math.atan2(y2 - y1, x2 - x1); g.moveTo(x1 + Math.cos(a + 1.571) * r1, y1 + Math.sin(a + 1.571) * r1); g.arc(x1, y1, r1, a + 1.571, a - 1.571); g.lineTo(x2 + Math.cos(a - 1.571) * r2, y2 + Math.sin(a - 1.571) * r2); g.arc(x2, y2, r2, a - 1.571, a + 1.571); g.closePath(); };
  const entre = (a, b, f) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];

  /* ---- cabeça: em pixels, queixo em (0, 0), rosto em 3/4 para a direita ---- */
  function cabeca(g, v, exp, pisca) {
    const { w, h: H, j, pele } = v, som = escuro(pele), cb = v.cab, cE = escuro(cb), cL = claro(cb), q = v.queixo, t = H / 46.5, Y = y => y * t;
    const cheio = (f, c) => { cam(g, f); g.fillStyle = c; g.fill(); }, linha = (f, c = TINTA, l = 1.5) => { cam(g, f); g.strokeStyle = c; g.lineWidth = l; g.stroke(); }, el = (x, y, a, b, r = 0) => g => g.ellipse(x, y, a, b, r, 0, 7);
    const rosto = g => { g.moveTo(-w, Y(-27)); g.bezierCurveTo(-w, Y(-40), -w * .66, -H, 0, -H); g.bezierCurveTo(w * .7, -H, w, Y(-40), w, Y(-27)); g.bezierCurveTo(w * (v.bochecha ? 1.1 : 1.02), Y(-18), w * 1, Y(-12), w * j + 1, Y(-6)); g.bezierCurveTo(w * j * .84, q * .7, w * .4, q + .6, 4, q + .6); g.bezierCurveTo(-w * .34, q + .6, -w * j * .8, q * .5, -w * j, Y(-7)); g.bezierCurveTo(-w * (v.bochecha ? 1.08 : .98), Y(-13), -w, Y(-18), -w, Y(-27)); g.closePath(); };
    const volta = (d, alt = d) => g => { g.moveTo(-w - d, Y(-21)); g.bezierCurveTo(-w - d - 1, Y(-41) - alt * .7, -w * .66, -H - alt, 0, -H - alt); g.bezierCurveTo(w * .74, -H - alt, w + d, Y(-41) - alt * .6, w + d * .7, Y(-28)); };
    // cabelo que fica atrás
    if (v.corte === 'black') { vol(g, g => { for (let i = 0; i <= 12; i++) { const a = Math.PI * (.93 + i / 12 * 1.14), x = Math.cos(a) * (w + 7), y = Y(-31) + Math.sin(a) * 24; g.moveTo(x + 7, y); g.arc(x, y, 7, 0, 7); } g.moveTo(w, Y(-34)); g.ellipse(0, Y(-34), w + 5, 22, 0, 0, 7); }, cb, 0); }
    if (v.corte === 'longo') vol(g, g => { g.moveTo(-w * .4, -H); g.bezierCurveTo(-w - 9, Y(-46), -w - 5, Y(-24), -w - 7, 0); g.quadraticCurveTo(-w - 6, 5, -w + 1, 4); g.lineTo(-w * .4, 2); g.lineTo(w * .6, 2); g.quadraticCurveTo(w + 4, 2, w + 3, Y(-10)); g.lineTo(w * .7, -H); g.closePath(); }, cE, 0);
    if (v.corte === 'coque') vol(g, el(-w * .55, -H - 3.5, 7, 6, -.4), cb, 1.6, 1.4);
    if (v.corte === 'dread') for (let i = 0; i < 6; i++) { const x = -w - 1 + i * 3.4; vol(g, gomo(x, Y(-30), 2.4, x - 5 + i * .7, Y(-3) + (i % 2) * 4, 2.1), i % 2 ? cb : cE, 1); }
    if (v.corte === 'tranca') for (let i = 0; i < 4; i++) { const x = -w - 1 + i * 4; vol(g, gomo(x, Y(-26), 2, x - 3 + i, 2 - (i % 2) * 3, 1.7), cb, 1); for (let y = -20; y < 0; y += 4) { g.fillStyle = cL; g.fillRect(x - 3, y, 2.4, 1.2); } }
    // orelhas
    const o = v.orelha; vol(g, el(w + .4, Y(-20), 2.4 * o, 4.6 * o), som, 0); vol(g, el(-w - 1.6 * o, Y(-20), 4.6 * o, 6.2 * o, -.1), pele, 1.2); cheio(el(-w - 1.4 * o, Y(-20), 2 * o, 3.2 * o), som); if (v.brinco) cheio(el(-w - 2.4 * o, Y(-20) + 6 * o, 1.4, 1.4), '#fff3b0');
    // rosto e barba
    vol(g, rosto, pele, 3.4, 0); g.save(); cam(g, rosto); g.clip(); cheio(el(-w * .52, Y(-13), 5, 3.4), claro(pele)); if (v.tom < 2) cheio(el(w * .72, Y(-13), 3.4, 2.2), mexe(pele, -.13));
    if (v.sarda) for (const [x, y] of [[-10, -14], [-6, -12], [-12, -11], [15, -13], [18, -15]]) cheio(g => g.rect(x, y, 1.2, 1.2), som);
    const mx = 6, my = Y(-7.4), bE = v.cbarba, bL = claro(v.cbarba), cheia = v.barba === 'barba' || v.barba === 'barbao', rala = v.barba === 'cerrada';
    if (cheia || rala) { const f = g => { g.moveTo(-w - 3, Y(-26)); g.lineTo(-w * .86, Y(-25)); g.bezierCurveTo(-w * .86, Y(-13), -w * .56, Y(-9.4), -4, Y(-10.4)); g.quadraticCurveTo(mx, Y(-14.6), 15.6, Y(-10.6)); g.quadraticCurveTo(w * .88, Y(-10), w * .93, Y(-23)); g.lineTo(w + 4, Y(-24)); g.lineTo(w + 4, 12); g.lineTo(-w - 4, 12); g.closePath(); }; cheio(f, rala ? mix(pele, bE, .34) : bE); if (cheia) for (const x of [-12, -6, 1, 11, 15]) cheio(g => g.rect(x, Y(-2.6) + (x & 2) * .5, 1.3, 2.2), bL); }
    if (v.barba === 'cavanhaque') cheio(el(mx, Y(-4.4), 7.8, 7), bE); if (v.barba === 'mosca') cheio(el(mx, Y(-1.4), 2.6, 2.4), bE); g.restore();
    if (v.barba === 'barbao') { vol(g, g => { g.moveTo(-w * j, Y(-7)); g.bezierCurveTo(-w * .6, 7, 0, 11, 5, 11); g.bezierCurveTo(w * .5, 10, w * .8, 4, w * j + 1, Y(-6)); g.quadraticCurveTo(mx, 3, -w * j, Y(-7)); }, bE, 1.4); }
    // boca
    const aberta = exp === 'grito' || exp === 'susto' || exp === 'dor', labC = mexe(pele, -.28), pouca = cheia || v.barba === 'cavanhaque';
    if (aberta) { const a = exp === 'grito' ? 6.6 : 5.4; const f = g => { g.moveTo(mx - 8, my - 3); g.quadraticCurveTo(mx, my - 5.4, mx + 8, my - 3); g.quadraticCurveTo(mx + 8, my + a, mx, my + a); g.quadraticCurveTo(mx - 8, my + a, mx - 8, my - 3); }; cheio(f, '#5e1614'); g.save(); cam(g, f); g.clip(); cheio(g => g.rect(mx - 9, my - 6, 18, 4.4), '#fffaf0'); cheio(el(mx, my + a, 5, 3.4), '#d8584f'); g.restore(); linha(f, TINTA, 1.4); }
    else if (exp === 'esforco' || (v.dentes && exp !== 'apito')) { const f = g => { g.moveTo(mx - 8, my - 3); g.quadraticCurveTo(mx, my - (exp === 'esforco' ? 4 : 1), mx + 8, my - 3); g.quadraticCurveTo(mx + 7, my + 3.4, mx, my + 3.4); g.quadraticCurveTo(mx - 7, my + 3.4, mx - 8, my - 3); }; cheio(f, '#fffaf0'); if (exp === 'esforco') linha(g => { g.moveTo(mx - 6, my); g.lineTo(mx + 6, my); }, '#b9a79a', 1); linha(f, TINTA, 1.4); }
    else if (exp === 'apito') { cheio(el(mx + 1, my, 3, 2.4), labC); cheio(g => g.rect(mx + 2, my - 2.6, 9, 4.6), '#c9ccd6'); cheio(el(mx + 10, my + 1, 3.2, 3.2), '#9fa4b4'); }
    else { if (pouca || v.labio) cheio(el(mx, my + .8, v.labio ? 7 : 5.6, v.labio ? 2.9 : 2), v.labio ? labC : mix(pele, '#b0524a', .4)); linha(g => { if (exp === 'sorriso') { g.moveTo(mx - 7, my - 1.6); g.quadraticCurveTo(mx, my + 4, mx + 7, my - 2); } else if (exp === 'bravo') { g.moveTo(mx - 6, my + 1.6); g.quadraticCurveTo(mx, my - 2, mx + 6.4, my + 1); } else { g.moveTo(mx - 5.6, my); g.lineTo(mx + 5.6, my - .4); } }, TINTA, 1.5); }
    if (/barba|cavanhaque|bigod/.test(v.barba)) { const G_ = v.barba === 'bigodao', e = G_ ? 13 : v.barba === 'bigode' ? 9.6 : 8.6, d = G_ ? 4.4 : 1.4; vol(g, g => { g.moveTo(mx + .6, Y(-13.6)); g.quadraticCurveTo(mx - e * .8, Y(-14), mx - e, Y(-10) + d); g.quadraticCurveTo(mx - e * .4, Y(-9) + d * .5, mx + .6, Y(-10.4)); g.quadraticCurveTo(mx + e * .5, Y(-9) + d * .5, mx + e + 1, Y(-10) + d); g.quadraticCurveTo(mx + e * .9, Y(-14), mx + .6, Y(-13.6)); }, bE, G_ ? 1.2 : 0); if (G_) linha(g => { g.moveTo(mx - 7, Y(-11.6)); g.lineTo(mx - 3, Y(-12.4)); }, bL, 1.2); }
    if (v.ruga) { linha(g => { g.moveTo(-8, Y(-12)); g.quadraticCurveTo(-6.4, Y(-8.6), -7, Y(-6)); }, som, 1.2); linha(g => { g.moveTo(-3, Y(-35)); g.lineTo(13, Y(-35.4)); }, som, 1.2); linha(g => { g.moveTo(-10, Y(-15.4)); g.lineTo(-5, Y(-14.6)); }, som, 1.1); }
    // olhos
    const ey = Y(-21.5), ex = [-3.6 * w / 20.8, 14 * w / 20.8], bravo = exp === 'bravo' || exp === 'grito' || exp === 'esforco';
    if (exp !== 'nada') ex.forEach((x, i) => {
      const s = i ? -1 : 1, rx = (i ? 4.2 : 5) * (.5 + v.olho * .5), ry = 5 * v.olho;
      if (v.tapa && i) { linha(g => { g.moveTo(-w, Y(-33)); g.lineTo(w, Y(-25)); }, '#1b181f', 1.6); cheio(el(x, ey, 6, 5.6), '#1b181f'); return; }
      if (exp === 'dor') return linha(g => { g.moveTo(x - 4 * s, ey - 3.4); g.lineTo(x + 3 * s, ey); g.lineTo(x - 4 * s, ey + 3.4); }, TINTA, 1.8);
      if (pisca) return linha(g => { g.moveTo(x - rx, ey + .6); g.quadraticCurveTo(x, ey + 3, x + rx, ey + .6); }, TINTA, 1.7);
      cheio(el(x, ey, rx + 1.1, ry + 1.1), TINTA); cheio(el(x, ey + .3, rx, ry), '#fffdf6'); const px = x + rx * (i ? .02 : .3), pr = exp === 'susto' ? 1.5 : 2.5; if (v.iris === '#2b1712') cheio(el(px, ey + .4, pr, pr + .8), v.iris); else { cheio(el(px, ey + .4, 2.9, 3.4), v.iris); cheio(el(px, ey + .4, 1.4, 1.8), TINTA); } cheio(g => g.rect(px - 1.8, ey - 2.2, 1.6, 1.6), '#ffffff');
      const palp = v.sono ? .52 : bravo ? .24 : exp === 'susto' ? 0 : v.olho > 1 ? .06 : v.olho < 1 ? .26 : .17; if (palp) { g.save(); cam(g, el(x, ey, rx + 1.1, ry + 1.1)); g.clip(); const l = ey - ry + ry * 2 * palp, a = bravo ? 1.8 * s : 0; cheio(g => { g.moveTo(x - 9, ey - 12); g.lineTo(x + 9, ey - 12); g.lineTo(x + 9, l + a); g.lineTo(x - 9, l - a); g.closePath(); }, som); linha(g => { g.moveTo(x - 9, l - a); g.lineTo(x + 9, l + a); }, TINTA, 1.3); g.restore(); }
    });
    if (exp === 'nada') for (const x of ex) { cheio(el(x, ey, 4, 3), '#f4f6ff'); }
    else { const by = ey - 5.4 * v.olho - 3.2 - (exp === 'susto' ? 2.6 : 0) + (bravo ? 1.2 : 0), bi = bravo ? 2.4 : exp === 'dor' || exp === 'susto' ? -2 : -.2; ex.forEach((x, i) => { const s = i ? -1 : 1, e = i ? 4.6 : 5.6; if (!(v.tapa && i)) linha(g => { g.moveTo(x - e * s, by - bi * .4 + .8); g.quadraticCurveTo(x, by - 1.4, x + e * s, by + bi); }, v.sob === CABELOS.preto ? TINTA : escuro(v.sob), 2.3 * v.sobr); }); if (v.junta) linha(g => { g.moveTo(ex[0] + 5, by + .5); g.lineTo(ex[1] - 4, by + .5); }, TINTA, 1.6); }
    if (v.oculos) { for (const x of ex) linha(el(x, ey, x < 5 ? 7.4 : 6.2, 7), '#1b181f', 1.7); linha(g => { g.moveTo(ex[0] + 7, ey - 1); g.lineTo(ex[1] - 6, ey - 1); g.moveTo(ex[0] - 7, ey - 1); g.lineTo(-w, ey - 2); }, '#1b181f', 1.7); }
    // nariz
    const n = v.nariz, nx = 7.4 * w / 20.8, ny = Y(-15.4), lb = v.batata ? 1.35 : 1; if (exp !== 'nada') { const f = g => { g.moveTo(nx - .6, ny - 6 * n); g.bezierCurveTo(nx + (v.adunco ? 6.6 : 2.6) * n, ny - (v.adunco ? 5 : 3.4) * n, nx + 5.2 * n * lb, ny - 2 * n, nx + 4.4 * n * lb, ny + 1.2 * n); g.bezierCurveTo(nx + 3 * n, ny + 3 * n, nx - 2.4 * n * lb, ny + 3 * n, nx - 3.6 * n * lb, ny + 1.4 * n); g.bezierCurveTo(nx - 4.2 * n * lb, ny - .6 * n, nx - 2 * n, ny - 2 * n, nx - .6, ny - 6 * n); }; cheio(f, claro(pele)); linha(g => { g.moveTo(nx - 3.4 * n * lb, ny + 1.6 * n); g.quadraticCurveTo(nx, ny + 3.4 * n, nx + 4.2 * n * lb, ny + 1.4 * n); if (n > .9) g.quadraticCurveTo(nx + 5 * n * lb, ny - 1.4 * n, nx + (v.adunco ? 5 : 3) * n, ny - 3.6 * n); }, escuro(som), 1.3); }
    // cabelo da frente
    const testa = v.entradas ? -39 : v.corte === 'raspado' ? -36 : -34.6;
    const capa = (d, alt = d, ty = testa) => g => { volta(d, alt)(g); g.lineTo(w * .95, Y(-27)); if (v.entradas) { g.quadraticCurveTo(w * .92, Y(-38), w * .62, Y(-42)); g.quadraticCurveTo(w * .4, Y(-35), 5, Y(-35.6)); g.quadraticCurveTo(-w * .16, Y(-36), -w * .34, Y(-42)); g.quadraticCurveTo(-w * .72, Y(-39), -w * .72, Y(-28)); } else { g.lineTo(w * .86, Y(ty + 1)); g.quadraticCurveTo(6, Y(ty - 2), -w * .5, Y(ty + .6)); g.lineTo(-w * .7, Y(-29)); } g.lineTo(-w * .74, Y(-20)); g.closePath(); };
    const mecha = (ps, c = cL, l = 1.6) => { for (const [a, b, d, e, f, h] of ps) linha(g => { g.moveTo(a, Y(b)); g.quadraticCurveTo(d, Y(e), f, Y(h)); }, c, l); };
    const lateral = () => { g.save(); cam(g, rosto); g.clip(); cheio(g => { g.moveTo(-w - 2, Y(-42)); g.lineTo(-w * .5, Y(-42)); g.lineTo(-w * .7, Y(-29)); g.lineTo(-w * .74, Y(-20)); g.lineTo(-w - 2, Y(-20)); g.closePath(); }, mix(pele, cb, .5)); g.restore(); };
    switch (v.corte) {
      case 'careca': g.save(); cam(g, rosto); g.clip(); linha(g => { g.moveTo(-10, Y(-41)); g.quadraticCurveTo(-5, Y(-44), 1, Y(-44)); }, claro(claro(pele)), 2.2); g.restore(); break;
      case 'calvo': vol(g, g => { g.moveTo(-w - 2.4, Y(-19)); g.quadraticCurveTo(-w - 4, Y(-34), -w * .8, Y(-38)); g.quadraticCurveTo(-w * .66, Y(-30), -w * .76, Y(-19)); g.closePath(); }, cb, 1, 0); cheio(g => { g.moveTo(w - 1.6, Y(-26)); g.lineTo(w + 1.4, Y(-26)); g.lineTo(w - .4, Y(-35)); g.closePath(); }, cb); linha(g => { g.moveTo(-6, Y(-42)); g.quadraticCurveTo(-2, Y(-45), 3, Y(-44.6)); }, claro(claro(pele)), 2); break;
      case 'raspado': { const c = mix(pele, cb, v.degrade ? .9 : .84); g.save(); cam(g, volta(.6)); g.lineTo(w, 0); g.lineTo(-w, 0); g.clip(); cheio(capa(.8), c); cheio(g => { g.moveTo(-w - 2, Y(-31)); g.lineTo(-w * .72, Y(-31)); g.lineTo(-w * .74, Y(-20)); g.lineTo(-w - 2, Y(-20)); }, mix(pele, cb, .42)); linha(g => { g.moveTo(-9, Y(-42)); g.quadraticCurveTo(-3, Y(-45), 4, Y(-44)); }, mix(c, '#ffffff', .16), 1.8); g.restore(); if (v.risco) linha(g => { g.moveTo(-w * .96, Y(-33)); g.lineTo(-w * .5, Y(-38)); }, pele, 1.6); break; }
      case 'topete': if (v.degrade) lateral(); vol(g, g => { g.moveTo(-w - 1.4, Y(v.degrade ? -34 : -21)); g.bezierCurveTo(-w - 3, Y(-43), -w * .7, -H - 3, -6, -H - 5); g.bezierCurveTo(2, -H - 11, w * .9, -H - 11, w + 3, Y(-42)); g.quadraticCurveTo(w + 2, Y(-36), w * .9, Y(-33)); g.quadraticCurveTo(6, Y(-40), -w * .5, Y(-34)); g.lineTo(-w * .72, Y(v.degrade ? -33 : -21)); g.closePath(); }, cb, 2, 1.4); mecha([[-7, -42, 2, -50, 13, -49], [1, -40, 8, -46, 17, -44]]); break;
      case 'tras': vol(g, g => { g.moveTo(-w - 2.4, Y(-14)); g.bezierCurveTo(-w - 5, Y(-42), -w * .7, -H - 5, 0, -H - 5); g.bezierCurveTo(w * .7, -H - 5, w + 2, Y(-44), w * .96, Y(-34)); g.quadraticCurveTo(w * .5, Y(-41), 4, Y(-40)); g.quadraticCurveTo(-w * .5, Y(-38), -w * .74, Y(-28)); g.lineTo(-w * .78, Y(-16)); g.closePath(); }, cb, 1.8, 1.2); mecha([[8, -41, 0, -48, -13, -43], [15, -41, 9, -49, -3, -49], [-8, -39, -14, -40, -18, -32]]); break;
      case 'lado': if (v.degrade) lateral(); vol(g, g => { g.moveTo(-w - 2, Y(v.degrade ? -34 : -20)); g.bezierCurveTo(-w - 4, Y(-46), -w * .5, -H - 6, 5, -H - 5); g.bezierCurveTo(w * .8, -H - 4, w + 4, Y(-42), w + 1.6, Y(-28)); g.quadraticCurveTo(w * .8, Y(-36), 2, Y(-37.6)); g.quadraticCurveTo(-w * .4, Y(-32), -w * .72, Y(-31)); g.lineTo(-w * .74, Y(-20)); g.closePath(); }, cb, 1.8, 1.3); mecha([[-4, -39, 5, -46, 16, -39], [-9, -42, 0, -49, 11, -46]]); break;
      case 'franja': case 'tigela': { const fy = v.corte === 'tigela' ? -29 : -31.4; vol(g, capa(2.6, 2.6, fy), cb, 1.8, 1.4); for (const x of [-9, -2, 5, 12]) linha(g => { g.moveTo(x, Y(fy - 6)); g.lineTo(x + 1.4, Y(fy + 1)); }, cE, 1.3); mecha([[-11, -43, -2, -48, 8, -45]]); break; }
      case 'cacheado': { if (v.degrade) lateral(); const l = []; for (let i = 0; i < 9; i++) { const a = Math.PI * (1.04 + i / 8 * .9); l.push([Math.cos(a) * w * .98, Y(-34) + Math.sin(a) * 14 * t, 5.6]); } for (let i = 0; i < 6; i++) l.push([-w * .66 + i * w * .28, Y(-38.6) - (i % 2) * 2.4, 5]); if (!v.degrade) l.push([-w - .4, Y(-26), 4.4]); for (const [x, y, r] of l) cheio(el(x, y, r + .7, r + .7), cE); for (const [x, y, r] of l) cheio(el(x - .5, y - .5, r - .5, r - .5), cb); for (const [x, y, r] of l) linha(g => g.arc(x, y, r * .5, 3.3, 5.4), cL, 1.5); break; }
      case 'black': cheio(capa(1, 1, -35), cb); for (const [x, y] of [[-17, -45], [-8, -52], [4, -54], [15, -50], [21, -42], [-22, -36], [-3, -44], [9, -45]]) linha(g => g.arc(x, Y(y), 2.4, 3.2, 5.6), cL, 1.4); break;
      case 'dread': vol(g, capa(2.4, 3.6), cb, 1.6); for (let i = 0; i < 7; i++) { const x = -w * .8 + i * w * .27; vol(g, gomo(x, -H - 1 + Math.abs(i - 3) * 1.6, 2.7, x + (i - 2) * .8, Y(-36.4) + Math.abs(i - 3) * .6, 2.2), i % 2 ? cb : cE, .9, .8); } break;
      case 'tranca': vol(g, capa(1, 1.4), cb, 1.4); for (let i = -2; i <= 3; i++) linha(g => { g.moveTo(3 + i * 5.4, Y(-35.4)); g.quadraticCurveTo(-1 + i * 5.4, Y(-43), -5 + i * 4.6, -H); }, mix(pele, cb, .4), 1.2); break;
      case 'moicano': g.save(); cam(g, rosto); g.clip(); cheio(capa(.6), mix(pele, cb === CABELOS.preto ? cb : v.sob, .45)); g.restore(); vol(g, g => { g.moveTo(-w * .5, Y(-38)); g.quadraticCurveTo(-w * .7, -H - 6, -w * .3, -H - 5); for (let i = 0; i < 4; i++) { g.quadraticCurveTo(-w * .24 + i * 6, -H - 10, -w * .1 + i * 6, -H - 9 + i); g.lineTo(-w * .02 + i * 6, -H - 6 + i * .6); } g.quadraticCurveTo(w * .8, Y(-42), w * .62, Y(-35.6)); g.quadraticCurveTo(6, Y(-38), -w * .5, Y(-38)); }, cb, 1.6, 1.2); break;
      case 'espetado': vol(g, g => { g.moveTo(-w - 1.6, Y(-20)); g.lineTo(-w - 2.4, Y(-36)); for (let i = 0; i < 7; i++) { const a = Math.PI * (1.12 + i * .125), r = 1.24, s = 1.02; g.lineTo(Math.cos(a) * w * r, Y(-27) + Math.sin(a) * 21 * r * t); const b = a + .2; g.lineTo(Math.cos(b) * w * s, Y(-27) + Math.sin(b) * 20 * s * t); } g.lineTo(w + 1, Y(-28)); g.lineTo(w * .84, Y(-35)); g.lineTo(6, Y(-36)); g.lineTo(-w * .5, Y(-34)); g.lineTo(-w * .74, Y(-20)); g.closePath(); }, cb, 1.6, 1.3); break;
      case 'coque': case 'longo': vol(g, g => { g.moveTo(-w - 2, Y(v.corte === 'longo' ? -6 : -20)); g.bezierCurveTo(-w - 5, Y(-42), -w * .6, -H - 4, 1, -H - 4); g.bezierCurveTo(w * .7, -H - 4, w + 4, Y(-42), w + 2, Y(v.corte === 'longo' ? -14 : -28)); g.lineTo(w * .92, Y(-24)); g.quadraticCurveTo(w * .7, Y(-38), 5, Y(-41)); g.quadraticCurveTo(-w * .56, Y(-38), -w * .74, Y(-24)); g.lineTo(-w * .8, Y(-6)); g.closePath(); }, cb, 1.8, 1.3); mecha([[1, -42, -9, -44, -15, -32], [8, -43, 15, -42, 18, -34]]); break;
      default: if (v.degrade) lateral(); vol(g, v.degrade ? g => { g.moveTo(-w - 1, Y(-33)); g.bezierCurveTo(-w - 1, Y(-44), -w * .6, -H - 4, 1, -H - 4); g.bezierCurveTo(w * .7, -H - 4, w + 2, Y(-42), w + 1, Y(-32)); g.lineTo(w * .86, Y(testa + 1)); g.lineTo(9, Y(testa - 1.6)); g.lineTo(2, Y(testa)); g.lineTo(-w * .5, Y(testa + .4)); g.closePath(); } : capa(2, 3), cb, 1.7, 1.3); mecha([[-10, -41, -4, -46, 4, -44], [6, -40, 11, -43, 15, -39]]);
    }
    if (v.faixa) { const f = g => { g.moveTo(-w - 1.6, Y(-31)); g.quadraticCurveTo(0, Y(-37), w + 1.6, Y(-33)); g.lineTo(w + 1.4, Y(-38)); g.quadraticCurveTo(0, Y(-43), -w - 1.6, Y(-36.6)); g.closePath(); }; vol(g, f, '#fbf6ea', 1); }
    if (v.tiara) linha(g => { g.moveTo(-w, Y(-31)); g.quadraticCurveTo(0, Y(-44), w, Y(-34)); }, '#17151a', 2);
    if (v.fone) { linha(g => { g.moveTo(-w - 2, Y(-22)); g.bezierCurveTo(-w - 6, -H - 12, w + 5, -H - 12, w + 2, Y(-26)); }, '#d9281e', 3); vol(g, el(-w - 2, Y(-19), 5.4, 7.4), '#d9281e', 1.6, 1.2); }
    if (v.chapeu === 'palha') { vol(g, g => { g.moveTo(-w * .86, Y(-36)); g.bezierCurveTo(-w * .9, -H - 13, w * .8, -H - 13, w * .86, Y(-37)); g.closePath(); }, '#e6b655', 2, 1.4); cheio(g => { g.moveTo(-w * .88, Y(-39)); g.quadraticCurveTo(0, Y(-44), w * .86, Y(-40)); g.lineTo(w * .86, Y(-36)); g.lineTo(-w * .88, Y(-35)); g.closePath(); }, '#7a3f22'); vol(g, el(1, Y(-35), w + 9, 5.4, -.05), '#e6b655', 1.6, 1.2); for (const x of [-18, -8, 3, 13, 22]) linha(g => { g.moveTo(x, Y(-37)); g.lineTo(x + 4, Y(-33)); }, '#bd8a36', 1); }
  }
  const mix = (a, b, f) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - f) + parseInt(b.slice(i, i + 2), 16) * f).toString(16).padStart(2, '0')).join('');

  /* ---- corpo ---- */
  function gente(nome, v, kit, pisca) {
    const l = nome[0], p = P[LISTA[nome]], S = l === 'M' ? .72 : 1, hy = v.alto * (l === 'M' ? .74 : 1), C = v.corpo, gol = l === 'G', deita = LISTA[nome] === 'cai' || LISTA[nome] === 'carrinho', pele = v.pele;
    const E = a => { const r = a.slice(); for (let i = 0; i < r.length; i += 2) { r[i] *= S; r[i + 1] *= deita ? S : hy; } return r; }, q = E(p.q || [0, -14]), o = E(p.o || [0, -26.6]), c = E(p.c || [1, -28.4]);
    const longa = kit.longa || gol, cManga = kit.manga || kit.c1, punho = kit.punho || kit.gola || kit.c2, bota = kit.tenis || ['#f4f1ea', '#1d1b22', '#ff5a3c', '#c8f03c', '#30b8ff', '#ff6fb0'][(v.ch.length * 7 + (kit.nome || '').length) % 6];
    const perna = (lado, n) => { const [jx, jy, px, py] = E(p[n][1]), h = [q[0] + lado * 2.9 * C * S, q[1]], J = [jx + (deita ? 0 : lado * (C - 1) * 3), jy], F = [px + (deita ? 0 : lado * (C - 1) * 3), py - 2.2], w = S * (.72 + C * .28);
      peca(g => { // pé, meia, joelho, calção
        const a = Math.atan2(F[1] - J[1], F[0] - J[0]), ang = deita || Math.abs(F[1] + 2.2) > 4 ? a - 1.45 : 0; g.save(); g.translate(F[0], F[1]); g.rotate(ang); vol(g, g => { g.moveTo(-2.4 * w, -1.6); g.lineTo(1.6 * w, -1.8); g.quadraticCurveTo(5.6 * w, -.6, 5.4 * w, 1.6); g.lineTo(-2.8 * w, 1.6); g.closePath(); }, bota, .7, .5); g.fillStyle = escuro(escuro(bota)); g.fillRect(-2.8 * w, 1.1, 8.2 * w, .7); g.fillStyle = bota === '#1d1b22' ? '#f4f1ea' : TINTA; g.fillRect(.6, -.9, 1.8 * w, .6); g.restore();
        if (kit.calca) { vol(g, gomo(h[0], h[1], 3.8 * w, J[0], J[1], 3 * w), kit.calcao, .9); vol(g, gomo(J[0], J[1], 3 * w, F[0], F[1], 2.7 * w), kit.calcao, .9); if (kit.lista) { g.strokeStyle = kit.lista; g.lineWidth = 1; g.beginPath(); g.moveTo(h[0] - 1.6, h[1]); g.lineTo(J[0] - 1.6, J[1]); g.lineTo(F[0] - 1.6, F[1]); g.stroke(); } return; }
        vol(g, gomo(h[0], h[1], 3.2 * w, J[0], J[1], 2.6 * w), pele, .8); vol(g, gomo(J[0], J[1], 2.6 * w, F[0], F[1], 2 * w), pele, .8);
        const m1 = entre(J, F, .22), m2 = entre(J, F, .42); vol(g, gomo(m1[0], m1[1], 2.75 * w, F[0], F[1], 2.1 * w), kit.meia, .8); g.save(); cam(g, gomo(m1[0], m1[1], 2.75 * w, F[0], F[1], 2.1 * w)); g.clip(); g.fillStyle = kit.aro || escuro(kit.meia); cam(g, gomo(m1[0], m1[1], 2.75 * w, m1[0] * .9 + m2[0] * .1, m1[1] * .9 + m2[1] * .1, 2.75 * w)); g.lineWidth = 1.1; g.strokeStyle = kit.aro || escuro(kit.meia); g.beginPath(); const nx = -(F[1] - J[1]), ny = F[0] - J[0], nn = Math.hypot(nx, ny) || 1; g.moveTo(m2[0] + nx / nn * 4, m2[1] + ny / nn * 4); g.lineTo(m2[0] - nx / nn * 4, m2[1] - ny / nn * 4); g.stroke(); g.restore();
        const k2 = entre(h, J, .66); vol(g, gomo(h[0], h[1], 3.9 * w, k2[0], k2[1], 3.7 * w), kit.calcao, 1, .5);
      }); };
    const braco = (lado, n) => { const [cx, cy, mx, my] = E(p[n][0]), s = [o[0] + (deita ? 0 : lado * 6 * C * S), o[1] + (deita ? lado * -2.6 : 1.6)], w = S * (.6 + C * .4), J = [cx + (deita ? 0 : lado * (C - 1) * 5), cy], M = [mx + (deita ? 0 : lado * (C - 1) * 4), my];
      peca(g => { if (longa) { const W = entre(J, M, .72); vol(g, gomo(s[0], s[1], 2.9 * w, J[0], J[1], 2.5 * w), cManga, .8); vol(g, gomo(J[0], J[1], 2.5 * w, W[0], W[1], 2.2 * w), cManga, .8); if (kit.lista) { g.strokeStyle = kit.lista; g.lineWidth = .9; g.beginPath(); g.moveTo(s[0], s[1] - 1); g.lineTo(J[0], J[1] - .6); g.stroke(); } vol(g, el2(M, 2.6 * w * (gol ? 1.45 : 1)), gol ? '#f4f1ea' : pele, .8); }
        else { vol(g, gomo(s[0], s[1], 2.4 * w, J[0], J[1], 2.1 * w), pele, .7); vol(g, gomo(J[0], J[1], 2.1 * w, M[0], M[1], 1.75 * w), pele, .7); if (v.tatu) { g.fillStyle = mix(pele, '#23344a', .62); for (const [f, d] of [[.12, -.7], [.34, .4], [.55, -.5]]) { const t = entre(J, M, f); g.fillRect(t[0] - 1 + d, t[1] - .8, 1.9, 1.3); } } vol(g, el2(M, 2.35 * w), pele, .8); const B = entre(s, J, .72); vol(g, gomo(s[0], s[1], 3.1 * w, B[0], B[1], 3.1 * w), cManga, .9); g.save(); cam(g, gomo(s[0], s[1], 3.1 * w, B[0], B[1], 3.1 * w)); g.clip(); const a = Math.atan2(J[1] - s[1], J[0] - s[0]); g.translate(B[0], B[1]); g.rotate(a); g.fillStyle = punho; g.fillRect(1.5 * w, -5, 3, 10); g.restore(); } });
      return M; };
    const el2 = (m, r) => g => g.arc(m[0], m[1], r, 0, 7);
    const mF = braco(1, 'F'); perna(1, 'F'); objeto(nome, mF, 1, kit); perna(-1, 'N');
    peca(g => { // tronco: ombro em (0, 0), quadril em (0, n)
      const dx = q[0] - o[0], dy = q[1] - o[1], n = Math.hypot(dx, dy) + 2.6 * S, w = 7.6 * C * S, b = (C > 1.25 ? 8.4 : 6.4 * C) * S; g.translate(o[0], o[1]); g.rotate(Math.atan2(dy, dx) - Math.PI / 2);
      vol(g, g => g.roundRect(-b * .94, n - 3.4 * S, b * 1.88, 4.8 * S, 2), kit.calcao, 1);
      cam(g, g => g.rect(-2.8 * S, -3.4, 5.6 * S, 5)); g.fillStyle = escuro(pele); g.fill();
      const f = g => { g.moveTo(-3 * S, -1.8 * S); g.quadraticCurveTo(-w, -1.4 * S, -w, 1.6 * S); g.bezierCurveTo(-w, n * .4, C > 1.25 ? -b - 1.4 : -b, n * .5, -b, n - 1.4); g.quadraticCurveTo(0, n + .4, b, n - 1.4); g.bezierCurveTo(C > 1.25 ? b + 1.8 : b, n * .5, w, n * .4, w, 1.6 * S); g.quadraticCurveTo(w, -1.4 * S, 3 * S, -1.8 * S); g.closePath(); };
      cam(g, f); g.save(); g.clip(); const cs = [kit.c1, kit.c2, kit.c3], D = kit.p === 'liso' ? null : Campo.DESENHO[kit.p], h = n + 2; if (!D) { g.fillStyle = kit.c1; g.fillRect(-20, -10, 40, 50); } else { const e = 1 / R; for (let x = -w - 1; x < w + 1; x += e) for (let y = -2; y < h; y += e) { g.fillStyle = cs[D(Math.max(-.45, Math.min(.45, x / (w * 2) * .92)), (y + 2) / h, kit)]; g.fillRect(x, y, e + .06, e + .06); } }
      if (kit.estampa) { g.fillStyle = '#fff6e6'; g.fillRect(-3.6, 4, 7.4, 3.6); g.fillStyle = '#d9281e'; g.fillRect(-2.6, 5, 1.4, 1.6); g.fillRect(-.5, 5, 1.4, 1.6); g.fillRect(1.6, 5, 1.4, 1.6); }
      if (kit.bolso) { g.fillStyle = kit.gola; g.fillRect(1.4, 3.6, 3.4, .7); g.fillStyle = escuro(kit.c1); g.fillRect(1.4, 4.3, 3.4, 2.8); } if (kit.botao) { g.fillStyle = '#b89a6a'; for (let y = 1.4; y < n; y += 2.6) g.fillRect(.4, y, .9, .9); } if (kit.lista) { g.fillStyle = kit.lista; g.fillRect(-.3, 0, .8, n); }
      if (kit.id && kit.id !== 'fixo' && !gol) { g.fillStyle = kit.gola || kit.c2; g.fillRect(2.4, 3.2, 1.6, 1.6); g.fillRect(2.8, 4.6, .8, .7); }
      g.fillStyle = 'rgba(28,8,48,.27)'; g.beginPath(); g.rect(-60, -60, 120, 120); g.translate(-2, -.9); f(g); g.fill('evenodd'); g.translate(2, .9); g.beginPath(); g.moveTo(-b, n * .62); g.quadraticCurveTo(-b * .2, n * .74, b * .1, n * .66); g.quadraticCurveTo(-b * .3, n * .86, -b, n * .74); g.fill(); g.fillStyle = 'rgba(255,248,224,.2)'; g.fillRect(-w + .8, 1.4, 1.2, n * .42); g.restore();
      vol(g, g => { g.moveTo(-3.4 * S, -1.9 * S); g.quadraticCurveTo(.4, 2.4 * S, 3.8 * S, -1.9 * S); g.lineTo(2.5 * S, -2.1 * S); g.quadraticCurveTo(.4, .7 * S, -2.2 * S, -2.1 * S); g.closePath(); }, kit.gola || kit.c2, 0);
    });
    const eC = (l === 'M' ? .82 : 1) / R; const exp = l === 'S' ? 'nada' : l === 'V' && nome === 'V.bateria' ? 'susto' : p.e;
    peca(g => { g.translate(c[0], c[1]); g.rotate(p.g || 0); g.scale(eC, eC); cabeca(g, v, exp, pisca); });
    const mN = braco(-1, 'N'); objeto(nome, mN, 0, kit); if (/para|frente|cesta/.test(LISTA[nome]) && l === 'P') objeto('P.cesta', mN, 1, kit);
  }
  function objeto(nome, m, frente) { // o que vai na mão
    const [x, y] = m, ret = (g, a, b, c, d, cor) => vol(g, g => g.rect(a, b, c, d), cor, .5, .4);
    if (frente && (nome === 'J.amarelo' || nome === 'J.vermelho')) peca(g => { g.translate(x + .4, y - 1); g.rotate(.08); ret(g, -2.9, -8.4, 5.8, 8.2, nome === 'J.amarelo' ? '#ffd21f' : '#e02a1f'); });
    if (frente && nome === 'L.ergue') { peca(g => { g.strokeStyle = '#d8c9a8'; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y + 4); g.lineTo(x + 1.4, y - 14); g.stroke(); }); peca(g => { for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { g.fillStyle = (i + j) % 2 ? '#ffd21f' : '#e02a1f'; g.fillRect(x + 1.8 + i * 2.5, y - 14 + j * 2.4, 2.5, 2.4); } }); }
    if (frente && /V\.(filma|bateria)/.test(nome)) peca(g => { ret(g, x - 1.6, y - 6, 5, 7.6, '#26242b'); g.fillStyle = nome === 'V.bateria' ? '#ff5a3c' : '#7fd8ff'; g.fillRect(x - .8, y - 5, 3.4, 5.2); });
    if (frente && nome === 'V.pastel') peca(g => vol(g, g => { g.moveTo(x - 2, y); g.quadraticCurveTo(x - 1, y - 7, x + 5, y - 8); g.lineTo(x + 6, y - 1); g.closePath(); }, '#e7a63c', 1, .6));
    if (nome === 'P.cesta') { peca(g => { vol(g, g => { g.moveTo(-7, -17); g.lineTo(9, -17.6); g.lineTo(7, -9.4); g.lineTo(-5, -9.2); g.closePath(); }, '#b9803e', 1, .6); g.fillStyle = '#8a5a28'; for (let i = 0; i < 3; i++) g.fillRect(-6 + i * .5, -15 + i * 2, 13.6 - i, .6); }); peca(g => { vol(g, g => g.arc(-3, -18.6, 2.5, 0, 7), '#d9281e', .7, .6); vol(g, g => g.arc(1.6, -19, 2.5, 0, 7), '#58a83a', .7, .6); vol(g, g => g.arc(5.8, -18.8, 2.3, 0, 7), '#ffb52b', .7, .6); }); }
    if (frente && nome === 'T.mega') peca(g => { g.translate(x, y - 1); vol(g, g => { g.moveTo(-3, -1.6); g.lineTo(3, -2.4); g.lineTo(10, -6.4); g.lineTo(10.6, 5.4); g.lineTo(3, 1.8); g.lineTo(-3, 1.4); g.closePath(); }, '#f4f1ea', 1.2, .6); g.fillStyle = '#d9281e'; g.fillRect(8.8, -6, 1.8, 11); });
  }

  /* ---- o vira-lata caramelo ---- */
  function caramelo(pose) {
    const c = '#dc9a48', e = '#b9742c', b = '#f7dfb0', pata = (x1, y1, x2, y2, x3, y3, cor) => peca(g => { vol(g, gomo(x1, y1, 2.4, x2, y2, 1.7), cor, .7); vol(g, gomo(x2, y2, 1.7, x3, y3 - 1.3, 1.4), cor, .6); vol(g, g => g.ellipse(x3 + .8, y3 - 1.2, 2.2, 1.4, 0, 0, 7), b, .5); });
    const cab = (x, y) => { peca(g => { g.translate(x, y); vol(g, g => g.ellipse(5.4, -5.6, 2.4, 4.6, .5, 0, 7), e, .6); });
      peca(g => { g.translate(x, y); vol(g, g => { g.moveTo(-6.6, 0); g.bezierCurveTo(-7, -8.4, 5.6, -9.4, 6.6, -2.6); g.quadraticCurveTo(12.6, -1.6, 12.4, 1.8); g.quadraticCurveTo(11.6, 5, 5, 5.4); g.quadraticCurveTo(-6, 6.4, -6.6, 0); }, c, 1.4, .8); g.fillStyle = b; g.beginPath(); g.ellipse(8.4, 2.4, 4, 2.7, .1, 0, 7); g.fill(); g.fillStyle = TINTA; g.beginPath(); g.ellipse(11.6, -.6, 1.8, 1.4, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(2.2, -2.4, 1.3, 1.8, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.fillRect(1.6, -3.6, .8, .8); g.strokeStyle = TINTA; g.lineWidth = .7; g.beginPath(); g.moveTo(11.4, 1); g.quadraticCurveTo(8, 4.2, 4, 2.6); g.stroke(); if (pose !== 'bola') { g.fillStyle = '#e8606a'; g.beginPath(); g.ellipse(8, 5, 1.6, 2.4, 0, 0, 7); g.fill(); } });
      peca(g => { g.translate(x, y); vol(g, g => { g.moveTo(-3, -6.4); g.quadraticCurveTo(-9.6, -8, -9, 1); g.quadraticCurveTo(-5.6, 2.8, -3, -2); g.closePath(); }, e, .9); }); };
    if (pose === 'senta') { peca(g => vol(g, g => { g.moveTo(-7, -4); g.quadraticCurveTo(-14, -4, -15, -11); g.quadraticCurveTo(-12, -8, -6, -8); g.closePath(); }, e, .8)); pata(3, -10, 6.4, -6, 7, 0, e); peca(g => { vol(g, g => { g.moveTo(-8, -.4); g.bezierCurveTo(-11, -10, -3, -19, 4, -18); g.bezierCurveTo(9, -14, 6, -4, 4, -.4); g.closePath(); }, c, 1.6, .9); g.fillStyle = b; g.beginPath(); g.ellipse(4.4, -11, 2.3, 4.4, -.1, 0, 7); g.fill(); }); pata(2, -10, 3, -5, 3.4, 0, c); peca(g => { vol(g, g => g.ellipse(-4, -4, 4.4, 3.8, 0, 0, 7), c, 1, .6); vol(g, g => g.ellipse(-.4, -1.2, 3, 1.5, 0, 0, 7), b, .5); }); cab(4, -21); return; }
    const f = +(pose.match(/corre(\d)/) || [0, 1])[1], Q = [[[-8, -9, -13, -6, -17, -2], [-6, -9, -9, -5, -14, 0], [8, -9, 13, -7, 18, -4], [6, -9, 10, -5, 15, -1]], [[-8, -9, -9, -5, -9, 0], [-6, -9, -5, -5, -7, 0], [8, -9, 9, -5, 9, 0], [6, -9, 8, -5, 6, 0]], [[-8, -9, -4, -6, 0, -1], [-6, -9, -1, -6, 3, -1], [8, -9, 4, -6, 0, -2], [6, -9, 3, -4, -1, 0]], [[-8, -9, -9, -5, -11, 0], [-6, -9, -6, -5, -8, 0], [8, -9, 11, -6, 10, -2], [6, -9, 8, -5, 8, 0]]][f], s = f === 0 ? -1.4 : f === 2 ? 1 : 0;
    peca(g => vol(g, g => { g.moveTo(-9, -12 + s); g.quadraticCurveTo(-16, -13, -17 + (f % 2) * 2, -21); g.quadraticCurveTo(-13, -19, -8, -15 + s); g.closePath(); }, e, .8)); pata(...Q[0], e); pata(...Q[2], e);
    peca(g => { vol(g, g => { g.moveTo(-11, -11 + s); g.bezierCurveTo(-11, -17 + s, -2, -15 + s, 4, -16.6 + s); g.bezierCurveTo(12, -18 + s, 12, -8 + s, 6, -7 + s); g.quadraticCurveTo(-2, -8.6 + s, -7, -6.6 + s); g.quadraticCurveTo(-11, -7 + s, -11, -11 + s); }, c, 1.5, .9); g.fillStyle = b; g.beginPath(); g.ellipse(9, -10 + s, 2, 3.2, .3, 0, 7); g.fill(); }); pata(...Q[1], c); pata(...Q[3], c); cab(11, -19 + s);
    if (pose === 'bola') peca(g => { vol(g, g => g.arc(23, -15.6, 4.2, 0, 7), '#f7f4ea', 1.2); g.fillStyle = TINTA; g.fillRect(21.8, -17, 2.4, 2.2); g.fillRect(19.6, -14.4, 1.4, 1.6); g.fillRect(25, -14, 1.4, 1.6); });
  }

  /* devolve um canvas pequeno, na grade de pixels. modo 1 e 2 = silhueta do surto */
  function faz(nome, kit, vis, modo, pisca) {
    alvo = new Uint32Array(LP * AP); const l = nome[0], fx = FIXO[l]; if (l === 'C') caramelo(nome.slice(2)); else gente(nome, le(vis || (fx ? fx[0] : povo(0))), (fx && l !== 'N' ? fx[1] : kit) || fx?.[1] || k('#e8508a', '#26242b', '#e8508a', { gola: '#26242b' }), pisca);
    const c = nova(LP, AP), g = c.getContext('2d'), im = g.createImageData(LP, AP), d = new Uint32Array(im.data.buffer);
    if (modo || l === 'S') for (let i = 0; i < alvo.length; i++) { const a = alvo[i]; if (!a) continue; const r = a & 255, v = a >> 8 & 255, b = a >> 16 & 255, M = Math.max(r, v, b), m = Math.min(r, v, b);
      if (M > 225 && M - m < 26 && (l === 'S' || (i / LP | 0) < (PE - 30) * R)) d[i] = modo === 2 ? 0xff1a28ff : 0xffebfaff; else { const q = l === 'S' ? .62 : .14; d[i] = (255 << 24 | Math.min(255, b * q + 26) << 16 | v * q * .8 + 8 << 8 | r * q + 10) >>> 0; } }
    else d.set(alvo);
    if (l === 'S') { let n = 7; for (let i = 0; i < 260; i++) { n = n * 16807 % 2147483647; const a = n / 2147483647 * 6.28; n = n * 16807 % 2147483647; const r = n / 2147483647, x = AX * R + Math.cos(a) * (20 + r * 16) | 0, y = (PE - 26) * R + Math.sin(a) * (34 + r * 22) | 0, t = 2 + (i % 3); for (let u = 0; u < t; u++) for (let w = 0; w < t; w++) { const z = (y + w) * LP + x + u; if (z > 0 && z < d.length && !d[z]) d[z] = 0x8a2e1a24; } } }
    g.putImageData(im, 0, 0); return c;
  }
  return { L, A, PE, AX, R, LISTA, FIXO, le, povo, faz };
})();
