/* Desenho do campo isométrico: projeção, bonecos, cenário, luz. */
const Campo = (() => {
  const A = 12, LARG = 44, ALT = 28, OX = 660, OY = 200, MW = 1520, MH = 860;
  const iso = (x, y, z = 0) => [(x - y) * A, (x + y) * A / 2 - z * A];
  const inv = (sx, sy) => [(sx / A + sy / (A / 2)) / 2, (sy / (A / 2) - sx / A) / 2];
  let semente = 7;
  const rnd = () => (semente = (semente * 16807) % 2147483647) / 2147483647;
  const nova = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

  /* ---- bonecos: recortes do atlas (sprites.js), recoloridos por time e tom de pele ---- */
  const KIT = {}; let cache = {}, atlas = null, masc = null, escalaCache = 0;
  const carrega = src => new Promise(ok => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => ok(null); im.src = src; });
  const pronto = Promise.all([carrega(ATLAS_IMG), carrega(ATLAS_MASC)]).then(([a, m]) => { atlas = a; masc = m; cache = {}; });
  // times da várzea [camisa, calção, sombra, detalhe] viram uniforme completo
  const doBairro = (T, lado) => { const seg = T[1] !== T[0] ? T[1] : T[3]; return { id: '', nome: T.join() + lado, p: lado === 'A' ? 'risca' : 'cinta', c1: T[0], c2: T[3], c3: T[3], calcao: T[1], meia: seg }; };
  const times = (a, b) => { KIT.G = null; KIT.A = a.p ? a : doBairro(TIMES[a], 'A'); KIT.B = b.p ? b : doBairro(TIMES[b], 'B'); cache = {}; };
  // unidades do mundo por pixel da folha original
  const TAM = { i: .15, S: .142, M: .112, C: .098, K: .22, P: .132, T: .138, 'o.bola': .062, 'o.murcha': .075, 'o.isopor': .1, 'o.chinelo': .08, 'o.raio': .3, 'o.banco': .19, 'o.pastel': .18, 'o.torre': .3, 'o.caixa': .11, 'o.escanteio': .13, 'o.alambrado': .15, 'o.muro': .17 };
  const tam = n => TAM[n] || TAM[n[0]] || .142;
  const VIRADO = new Set(['C.bola', 'C.senta', 'K.para', 'T.mega', 'V.bateria', 'S.corre0']); // desenhados olhando para a esquerda
  const TONS = [[1, 1, 1], [.84, .78, .74], [.66, .57, .52], [.48, .4, .37]];
  const CABELOS = { p: [44, 32, 28], c: [92, 60, 36], l: [246, 214, 110], r: [186, 84, 32], g: [176, 176, 180] };
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  /* cor da camisa no ponto (u, w) do tronco: u de -.5 a .5 na largura, w de 0 (gola) a 1 (barra) */
  const vezes = (n, x) => ((x * n) % 1 + 1) % 1, manga = u => Math.abs(u) > .455;
  const DESENHO = { // devolve o índice da cor: 0 = c1, 1 = c2, 2 = c3
    liso: () => 0, risca: u => u > .14 && u < .34 ? 1 : 0, cinta: (u, w) => w > .34 && w < .52 ? 1 : 0,
    listras: (u, w, k) => { const q = vezes(3.6, u + .069); return k.tri ? (q < .42 ? 0 : q < .52 || q >= .9 ? 2 : 1) : q < .5 ? 0 : 1; },
    finas: (u, w, k) => { const q = vezes(k.tri ? 5.4 : 5, u + .05); return k.tri ? (q < .4 ? 0 : q < .52 || q >= .9 ? 2 : 1) : q < .68 ? 0 : 1; },
    faixas: (u, w, k) => { const q = vezes(2.6, w); return k.tri ? (q < .42 ? 0 : q < .54 ? 2 : 1) : q < .5 ? 0 : 1; },
    aros: (u, w) => vezes(4.4, w) < .62 ? 0 : 1, duas: (u, w) => !manga(u) && ((w > .3 && w < .52) || (w > .72 && w < .94)) ? 1 : 0, // Flamengo 2026
    faixa: (u, w, k) => w > .28 && w < .56 ? (k.tri && w > .42 ? 2 : 1) : 0, mangas: u => manga(u) ? 1 : 0,
    diagonal: (u, w, k) => { const d = u + (w - .5) * .8; return Math.abs(d) < .13 ? (k.tri && d > 0 ? 2 : 1) : 0; }, diagonais: (u, w) => vezes(2.7, u + w * .62) < .56 ? 0 : 1,
    tricolor: (u, w) => w > .28 && w < .4 ? 1 : w > .46 && w < .58 ? 2 : 0, dupla: (u, w) => (w > .26 && w < .4) || (w > .52 && w < .66) ? 1 : 0,
    laterais: u => Math.abs(u) > .24 && Math.abs(u) < .37 ? 1 : 0, peito: (u, w) => manga(u) || w < .26 ? 1 : w < .37 ? 2 : 0, baixo: (u, w) => manga(u) || w < .3 ? 0 : vezes(5, w) < .5 ? 1 : 0, paineis: u => Math.abs(u) > .34 && !manga(u) ? 1 : 0
  };
  /* vis = {t: tom de pele 0-3, c: letra do cabelo, b: barba, k: careca, f: faixa} */
  function pinta(d, m, nome, vis, kit, modo) {
    const [, , w, , , fx, fy] = ATLAS_POS[nome], K = TONS[vis.t || 0], cab = CABELOS[vis.c], T = TRONCO[nome], g = T ? T[4] * Math.PI / 180 : 0, cg = Math.cos(g), sg = Math.sin(g), gol = nome[0] === 'G';
    const cs = kit && [hex(kit.c1), hex(kit.c2), hex(kit.c3)], cal = kit && hex(kit.calcao), mei = kit && hex(kit.meia), des = kit && DESENHO[kit.p], cm = kit?.manga && hex(kit.manga), cgola = kit && hex(kit.gola || kit.c2), cpunho = kit?.punho ? hex(kit.punho) : cgola, aro = kit?.aro && hex(kit.aro);
    for (let i = 0; i < d.length; i += 4) {
      if (d[i + 3] < 8) continue;
      const r = d[i], gg = d[i + 1], b = d[i + 2];
      if (vis.rosto && m && m[i + 2] >= 2) { d[i + 3] = 0; continue; } // o craque tem cabeça própria
      if (modo) { // surto: vira silhueta, só sobram olhos e dentes
        const M = Math.max(r, gg, b), v = M / 255, s = M ? (M - Math.min(r, gg, b)) / M : 0;
        if (v > .82 && s < .14 && !(m && m[i])) { d[i] = 255; d[i + 1] = modo === 2 ? 40 : 250; d[i + 2] = modo === 2 ? 26 : 235; } else { const l = v * 34; d[i] = l + 8; d[i + 1] = l * .7 + 4; d[i + 2] = l + 8; }
        continue;
      }
      if (!m) continue;
      let c = m[i]; const f = Math.min(1.12, m[i + 1] / 200);
      const poe = (q, f) => { d[i] = Math.min(255, q[0] * f); d[i + 1] = Math.min(255, q[1] * f); d[i + 2] = Math.min(255, q[2] * f); };
      if (c === 8 || c === 9) { if (vis.rosto) { d[i + 3] = 0; continue; } c = m[i + 2]; }
      if (c === 6) { if (cab && !vis.rosto) poe(cab, .72 + f * .32); }
      else if ((c === 5 || c === 7) && vis.t) { d[i] = r * K[0]; d[i + 1] = gg * K[1]; d[i + 2] = b * K[2]; }
      else if (kit && c >= 1 && c <= 4) {
        const n = i / 4, X = fx + (n % w) / ATLAS_ESCALA, Y = fy + (n / w | 0) / ATLAS_ESCALA, u = T ? ((X - T[0]) * cg + (Y - T[1]) * sg) / T[2] : 0, z = T ? (-(X - T[0]) * sg + (Y - T[1]) * cg) / T[3] + .5 : 0;
        if (c === 2) poe(cal, f); else if (c === 3) poe(aro && vezes(.075, Y + X * .3) < .4 ? aro : mei, f); else if (c === 4) poe(Math.abs(u) > .5 ? cpunho : cgola, f);
        else { const e = Math.hypot((u - .22) / .052, (z - .27) / .06); poe(!gol && kit.id && e < 1 ? cgola : cm && manga(u) ? cm : cs[des(u, z, kit)], f); } // escudo genérico no peito
      }
    }
  }
  /* devolve {c: canvas no tamanho final, w, h, ax} em unidades do mundo */
  function figura(nome, k, vis = LISO, modo = 0, f = 1, kit = null) {
    if (escalaCache !== k && k !== 2) { cache = {}; escalaCache = k; }
    const ch = nome + (vis.ch || (vis.ch = vis.rosto ? JSON.stringify(vis.rosto) : [vis.t || 0, vis.c].join('.'))) + modo + f + (kit ? kit.id || kit.nome : '') + '@' + k; if (cache[ch]) return cache[ch];
    const [x, y, w, h, ax, fx, fy] = ATLAS_POS[nome], temMasc = 'ABG'.includes(nome[0]) && nome[1] === '.', R = temMasc && vis.rosto, u = tam(nome) * f / ATLAS_ESCALA * (R ? R.alto : 1);
    if (!modo && !temMasc) { const c = nova(Math.max(1, Math.round(w * u * k)), Math.max(1, Math.round(h * u * k))), g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(atlas, x, y, w, h, 0, 0, c.width, c.height); return cache[ch] = { c, w: w * u, h: h * u, ax: ax * u }; }
    let m = null; const p = nova(w, h), gp = p.getContext('2d', { willReadFrequently: true });
    if (temMasc) { gp.drawImage(masc, x, y, w, h, 0, 0, w, h); m = gp.getImageData(0, 0, w, h).data; gp.clearRect(0, 0, w, h); }
    gp.drawImage(atlas, x, y, w, h, 0, 0, w, h); const q = gp.getImageData(0, 0, w, h); pinta(q.data, m, nome, vis, kit, modo); gp.putImageData(q, 0, 0);
    const lado = R ? 46 * ATLAS_ESCALA : 0, topo = R ? 52 * ATLAS_ESCALA : 0, W = w + lado * 2, H = h + topo, c = nova(Math.max(1, Math.round(W * u * k)), Math.max(1, Math.round(H * u * k))), g = c.getContext('2d'), e = u * k; g.imageSmoothingQuality = 'high'; g.drawImage(p, lado * e, topo * e, w * e, h * e);
    if (R) { // cabeça do craque por cima do corpo
      const [a, b, C, D] = CABECA[nome], esc = (D - b) / (nome[0] === 'A' ? 134 : 122) * ATLAS_ESCALA * e; g.save(); g.translate((lado + ((a + C) / 2 - 2 - fx) * ATLAS_ESCALA) * e, (topo + (D - 2 - fy) * ATLAS_ESCALA) * e); g.scale(esc, esc); Rosto.desenha(g, R, Rosto.EXP[nome] || 'serio'); g.restore();
      if (modo) { g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(12,5,14,.86)'; g.fillRect(0, 0, c.width, c.height); g.globalCompositeOperation = 'source-over'; }
    }
    return cache[ch] = { c, w: W * u, h: H * u, ax: (ax + lado) * u, topo: topo * u };
  }
  const LISO = {}, POR_TOM = [0, 1, 2, 3].map(t => ({ t }));
  const existe = n => n in ATLAS_POS;
  // se o personagem não tem a pose pedida, usa o primeiro desenho dele
  function nomeDe(time, pose, q, tipo) { const n = escolhePose(time, pose, q, tipo); return existe(n) ? n : Object.keys(ATLAS_POS).find(k => k.startsWith(time + '.')); }
  function escolhePose(time, pose, q, tipo) {
    if (time === 'J' && pose === 'corre') return 'J.corre' + [0, 1, 2, 1][q];
    if (pose === 'corre' && q % 2 && existe(time + '.passa')) return time + '.passa';
    if (pose === 'corre') { const n = `${time}.corre${(time === 'C' ? q >> 1 : tipo) % 2}`; return existe(n) ? n : existe(time + '.corre0') ? time + '.corre0' : time + '.para'; }
    const troca = { mao: 'bracos', puxa: 'corre1', carrinho: 'cai', bracos: 'para', cai: 'para' };
    for (let p = pose; p; p = troca[p]) if (existe(`${time}.${p}`)) return `${time}.${p}`;
    return existe(time + '.para') ? time + '.para' : time + '.corre0';
  }
  const SEGURA = new Set(['G.mao', 'C.bola', 'M.corre0', 'M.senta']); // sprites que já trazem a bola
  function carimba(ctx, nome, x, y, k, { dir = 1, vis = LISO, kit = null, modo = 0, f = 1, gira = 0, estica = 1 } = {}) {
    const s = figura(nome, k, vis, modo, f, kit); if (VIRADO.has(nome)) dir = -dir;
    ctx.save(); ctx.translate(x, y); if (gira) ctx.rotate(gira); if (dir < 0 || estica !== 1) ctx.scale(dir < 0 ? -1 : 1, estica); ctx.drawImage(s.c, -s.ax, -s.h, s.w, s.h); ctx.restore(); return s;
  }
  /* boneco avulso, usado no bairro: escolhe a pose e desenha */
  function boneco(ctx, a, x, y, k, gira, t) { return carimba(ctx, nomeDe(a.time, a.pose, a.q || 0, a.tipo || 0), x, y, k, { dir: a.dir, vis: a.vis || POR_TOM[(a.tipo || 0) % 4], kit: KIT[a.time] || null, gira, estica: a.pose === 'para' ? 1 + Math.sin(t * 3.2 + (a.tipo || 0)) * .014 : 1 }); }
  const retratos = {};
  function retrato(nome) { // imagem para o painel, nas cores originais
    if (!atlas) return ''; if (retratos[nome]) return retratos[nome];
    const [x, y, w, h] = ATLAS_POS[nome], c = nova(w, h); c.getContext('2d').drawImage(atlas, x, y, w, h, 0, 0, w, h); return retratos[nome] = c.toDataURL();
  }

  /* cenário fixo */
  let fundo = '#7c3a20', mundo = null, frente = null, torcida = [];
  const POSTES = [[-3, -3], [22, -3.4], [47, -3], [-3, 31]];
  const TEMAS = [
    { base: '#7c3a20', fora: '#99492a', faixa: '#b9572d', chao: '#c66335', lista: '#c05c31', gasto: '#d57a47', pontos: ['#a44b26', '#dc8a57', '#8b3d1f'], tufos: 90, muro: ['Borracharia do Tião', 'Vende-se gelo', 'Mercadinho 2 Irmãos', 'Fiado só amanhã', 'Chaveiro'], lado: ['Pastel da Neide', 'Respeite o juiz', 'Barbearia'] },
    { base: '#7c3a20', fora: '#99492a', faixa: '#a8653a', chao: '#8f8a3e', lista: '#878238', gasto: '#c0793f', pontos: ['#6f8a35', '#b4683a', '#a59a4a'], tufos: 900, muro: ['Obra da Prefeitura', 'Vote consciente', 'Farmácia do Povo', 'Auto Peças Lima', 'Xerox'], lado: ['Prefeitura', 'Respeite o juiz', 'Despachante'] },
    { base: '#2c4a26', fora: '#6a6a62', faixa: '#4b8a37', chao: '#549a3c', lista: '#4c9036', gasto: '#7a9a45', pontos: ['#47862f', '#68ad4b', '#3f7a2b'], tufos: 200, muro: ['Rádio Olavão AM', 'Café Trovão', 'Consórcio Já Vai', 'Tintas Arco', 'Gás'], lado: ['Café Trovão', 'Respeite o juiz', 'Colchões'], concreto: ['#a9a59c', '#8b8780', '#c4c0b6'] },
    { base: '#17351f', fora: '#33363f', faixa: '#2f8a45', chao: '#37a052', lista: '#309349', gasto: '#37a052', pontos: ['#2c8843', '#4ab565', '#287d3c'], tufos: 0, muro: ['Banco Oceânico', 'Aerolíneas Sul', 'Cerveja Monumento', 'Telefonia Global', 'Ovo'], lado: ['Banco Oceânico', 'Respect the ref', 'Pastel da Neide'], concreto: ['#4a5270', '#363d58', '#5f688a'] }
  ];
  let nivelAtual = 0;
  function monta(nivel = nivelAtual) { nivelAtual = nivel;
    const K = TEMAS[nivel]; fundo = K.base;
    semente = 7;
    const c = nova(MW * 2, MH * 2), g = c.getContext('2d');
    g.fillStyle = K.base; g.fillRect(0, 0, MW * 2, MH * 2);
    g.setTransform(2, 0, 0, 2, OX * 2, OY * 2);
    const quad = (cor, x, y, w, d, z = 0) => { g.fillStyle = cor; g.beginPath(); [[x, y], [x + w, y], [x + w, y + d], [x, y + d]].forEach(([a, b], i) => g[i ? 'lineTo' : 'moveTo'](...iso(a, b, z))); g.fill(); };
    quad(K.fora, -8, -7, 62, 46); quad(K.faixa, -2, -2, 48, 33); quad(K.chao, 0, 0, LARG, ALT);
    for (let i = 0; i < 44; i += 8) quad(K.lista, i, 0, 4, ALT);
    quad(K.gasto, 17, 9, 10, 10); quad(K.gasto, 1, 11, 7, 6); quad(K.gasto, 36, 11, 7, 6);
    for (let i = 0; i < 2600; i++) { const [x, y] = iso(rnd() * 60 - 7, rnd() * 44 - 6); g.fillStyle = K.pontos[i % 3]; g.fillRect(x | 0, y | 0, rnd() > .8 ? 3 : 2, 1); }
    for (let i = 0; i < K.tufos; i++) { const l = i % 2, [x, y] = iso(...K.tufos > 90 ? [rnd() * 44, rnd() * 28] : [l ? rnd() * 46 : (rnd() > .5 ? rnd() * 3 : 41 + rnd() * 3), l ? (rnd() > .5 ? rnd() * 2 : 26 + rnd() * 2) : rnd() * 28]); g.fillStyle = i % 3 ? '#6d8a35' : '#8fae48'; g.fillRect(x | 0, y | 0, 1, 3); g.fillRect((x | 0) + 2, (y | 0) + 1, 1, 2); g.fillRect((x | 0) - 2, (y | 0) + 1, 1, 2); }
    // cal, com falhas de propósito
    const linha = (x1, y1, x2, y2) => { const n = Math.hypot(x2 - x1, y2 - y1) * 9; for (let i = 0; i < n; i++) { if (rnd() < .13) continue; const [x, y] = iso(x1 + (x2 - x1) * i / n, y1 + (y2 - y1) * i / n); g.fillStyle = rnd() < .2 ? '#e9c9a8' : '#fff6e6'; g.fillRect(x | 0, y | 0, 3, 2); } };
    linha(0, 0, LARG, 0); linha(0, ALT, LARG, ALT); linha(0, 0, 0, ALT); linha(LARG, 0, LARG, ALT); linha(22, 0, 22, ALT);
    for (const s of [0, 1]) { const f = x => s ? LARG - x : x; linha(f(0), 6, f(9), 6); linha(f(9), 6, f(9), 22); linha(f(9), 22, f(0), 22); linha(f(0), 10.5, f(3), 10.5); linha(f(3), 10.5, f(3), 17.5); linha(f(3), 17.5, f(0), 17.5); const [x, y] = iso(f(6.4), 14); g.fillStyle = '#fff6e6'; g.fillRect(x - 2, y - 1, 4, 2); }
    for (let a = 0; a < 6.28; a += .16) linha(22 + 4 * Math.cos(a), 14 + 4 * Math.sin(a), 22 + 4 * Math.cos(a + .16), 14 + 4 * Math.sin(a + .16));

    // casas de tijolo, de trás para a frente
    const face = (lado, x, y, z, w, h, fn) => { const [a, b] = iso(x, y, z); g.save(); g.transform(1, lado ? -.5 : .5, 0, 1, a, b); fn(w * A, h * A); g.restore(); };
    const casa = (x, y, w, d, h, cor, i) => {
      const [c1, c2, topo] = K.concreto || cor; if (K.concreto) { h += 4; cor = []; }
      const pinta = (ct, lado) => (L, H) => {
        g.fillStyle = ct; g.fillRect(0, 0, L, H);
        if (cor[3]) { g.fillStyle = 'rgba(40,12,4,.22)'; for (let v = 3; v < H; v += 4) { g.fillRect(0, v, L, 1); for (let u = (v % 8 ? 0 : 4); u < L; u += 8) g.fillRect(u, v - 3, 1, 3); } }
        for (let u = 8; u + 12 < L; u += 26) for (let v = 7; v + 14 < H; v += 26) { g.fillStyle = '#24130c'; g.fillRect(u, v, 12, 12); g.fillStyle = (u + v + i * 7) % 3 ? '#5a88a8' : '#ffd977'; g.fillRect(u + 1, v + 1, 4, 10); g.fillRect(u + 7, v + 1, 4, 10); }
      };
      face(0, x, y + d, h, w, h, pinta(c1)); face(1, x + w, y + d, h, d, h, pinta(c2));
      quad(topo, x, y, w, d, h);
      if (i % 2) { if (atlas) { const [a, b] = iso(x + w / 2, y + d / 2, h); carimba(g, 'o.caixa', a, b + 6, 2); } }
      else { const [a, b] = iso(x + w / 2, y + d / 2, h); g.fillStyle = '#24130c'; g.fillRect(a - 16, b - 10, 1, 10); g.fillRect(a + 16, b - 6, 1, 10); g.fillRect(a - 16, b - 9, 32, 1); ['#fff6e6', '#ffcd2b', '#d9281e', '#2f6be0'].forEach((k, n) => { g.fillStyle = k; g.fillRect(a - 13 + n * 7, b - 8, 5, 7); }); }
    };
    const T = [['#b8593a', '#94432b', '#8d8a86', 1], ['#57a5a0', '#3f8580', '#a8a49c'], ['#c76b45', '#a35233', '#9c9891', 1], ['#e8b04a', '#c48c2f', '#8d8a86'], ['#a94f33', '#873c25', '#a8a49c', 1], ['#e58aa0', '#c06a80', '#9c9891']];
    const cs = [];
    for (let i = 0, x = -12; x < 54; i++, x += 6.6) { cs.push([x, -15, 6, 4.5, 6.5 + (i * 5 % 4), T[(i + 2) % 6], i + 1]); cs.push([x, -10, 6, 4, 3.6 + (i * 3 % 3), T[i % 6], i]); }
    for (let i = 0, y = -4; y < 34; i++, y += 6.6) cs.push([-15, y, 4.5, 6, 4 + (i * 3 % 4), T[(i * 5 + 1) % 6], i]);
    cs.sort((a, b) => a[0] + a[1] - b[0] - b[1]).forEach(a => casa(...a));

    // faixas pintadas no alambrado
    const F = '"Jersey 10", monospace';
    torcida = [];
    for (let i = 0; i < 114; i++) { const l = i % 3 === 0; torcida.push({ x: l ? -3.4 - (i % 4) * 1.1 : i * .43 - 2, y: l ? 29 - i * .25 : -3.6 - (i % 4) * 1, t: 'ABAPBTAB'[i * 7 % 8], k: i * 5 % 7, f: rnd() * 6 }); }
    torcida.sort((a, b) => a.x + a.y - b.x - b.y);
    mundo = c;
    // camada da frente do muro (fica na frente da torcida)
    const c2 = nova(MW * 2, MH * 2), g2 = c2.getContext('2d'); g2.setTransform(2, 0, 0, 2, OX * 2, OY * 2); troca(g2);
    function troca(n) {
      const f2 = (lado, x, y, z, w, h, fn) => { const [a, b] = iso(x, y, z); n.save(); n.transform(1, lado ? -.5 : .5, 0, 1, a, b); fn(n, w * A, h * A); n.restore(); };
      const M = (lado, txts) => { let p = 0; for (const [t, bg, fg, w] of txts) { f2(lado, lado ? -2.4 : -2.4 + p, lado ? 30 - p : -2.4, 1.6, w - .3, 1.6, (g, L, H) => { g.fillStyle = '#24130c'; g.fillRect(-1, -1, L + 2, H + 2); g.fillStyle = bg; g.fillRect(0, 0, L, H); g.fillStyle = 'rgba(0,0,0,.14)'; g.fillRect(0, H - 4, L, 4); g.fillStyle = fg; g.font = '400 19px ' + F; g.textBaseline = 'middle'; g.textAlign = 'center'; g.fillText(t, L / 2, H / 2, L - 8); }); p += w; } };
      M(0, [[K.muro[0], '#ffcd2b', '#24130c', 12.4], [K.muro[1], '#fff6e6', '#1b3f9c', 9], [K.muro[2], '#d9281e', '#fff6e6', 12.6], [K.muro[3], '#1b3f9c', '#fff6e6', 10.6], [K.muro[4], '#fff6e6', '#d9281e', 4.6]]);
      M(1, [[K.lado[0], '#1b3f9c', '#ffcd2b', 10], [K.lado[1], '#fff6e6', '#24130c', 10.4], [K.lado[2], '#d9281e', '#fff6e6', 7]]);
      if (atlas) { for (const [x, y] of POSTES) carimba(n, 'o.torre', ...iso(x, y), 2, { dir: x > 40 ? -1 : 1 }); for (const x of [13, 28]) carimba(n, 'o.banco', ...iso(x, -.6), 2); }
      gol(n, 0, -1.6);
    }
    frente = c2;
  }
  function gol(g, x, prof) {
    const p = (a, b, z) => iso(a, b, z), y1 = 11, y2 = 17, h = 4.1;
    const l = (a, b, cor, w) => { g.strokeStyle = cor; g.lineWidth = w; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); };
    for (let i = 0; i <= 12; i++) { const y = y1 + i * .5; l(p(x, y, h), p(x + prof, y, 0), 'rgba(255,246,230,.38)', 1); }
    for (let i = 1; i < 6; i++) { const z = h * i / 6, q = x + prof * (1 - i / 6); l(p(q, y1, z), p(q, y2, z), 'rgba(255,246,230,.38)', 1); }
    for (const [w, cor] of [[5, '#24130c'], [3, '#fff6e6']]) { l(p(x, y1, 0), p(x, y1, h), cor, w); l(p(x, y2, 0), p(x, y2, h), cor, w); l(p(x, y1, h), p(x, y2, h), cor, w); }
  }

  /* cena = {atores:[{x,y,time,pose,dir,tipo,q}], bola:{x,y,z}, cam:[sx,sy], noite, apagao, surto, t, mira} */
  const ENFEITES = [{ img: 'o.escanteio', x: 0, y: 0 }, { img: 'o.escanteio', x: 44, y: 0 }, { img: 'o.escanteio', x: 0, y: 28 }, { img: 'o.escanteio', x: 44, y: 28 }, { img: 'o.pastel', x: 15, y: 32.5 }, { img: 'o.muro', x: 21, y: 38 }, { img: 'o.alambrado', x: 5, y: 33 }];
  const escuro = nova(4, 4);
  function desenha(ctx, W, H, c, k = 1) { // k = pixels da tela por unidade do mundo
    if (!mundo || !atlas) return;
    ctx.setTransform(k, 0, 0, k, 0, 0); ctx.imageSmoothingEnabled = false;
    const cx = Math.round((W / 2 - c.cam[0]) * k) / k, cy = Math.round((H / 2 - c.cam[1]) * k) / k;
    ctx.fillStyle = fundo; ctx.fillRect(0, 0, W, H);
    ctx.drawImage(mundo, cx - OX, cy - OY, MW, MH); ctx.imageSmoothingEnabled = true;
    for (const p of torcida) {
      const [x, y] = iso(p.x, p.y, .9), pula = c.surto > .6 ? 0 : Math.max(0, Math.sin(c.t * 5 + p.f)) * (c.festa ? 5 : 1.6);
      if (x + cx < -20 || x + cx > W + 20) continue;
      const gente = p.t === 'P' ? (p.k % 2 ? 'M.para' : 'P.para') : p.t === 'T' ? 'V.festa' : `${p.t}.${c.festa && p.k % 2 ? 'bracos' : 'para'}`;
      carimba(ctx, existe(gente) ? gente : 'V.pastel', cx + x, cy + y - pula + 4, k, { dir: p.y < 0 ? 1 : -1, vis: POR_TOM[p.k % 4], kit: KIT[p.t] || null, modo: c.surto > .35 ? 2 : 0, f: .84 });
    }
    ctx.imageSmoothingEnabled = false; ctx.drawImage(frente, cx - OX, cy - OY, MW, MH); ctx.imageSmoothingEnabled = true;
    if (c.mira) { // linha de visão
      const [a, b] = iso(...c.mira.de), [d, e] = iso(...c.mira.para); ctx.fillStyle = ['#ff6a55', '#ffcd2b', '#9df08a'][c.mira.q];
      const n = Math.hypot(d - a, e - b) / 7; for (let i = 1; i < n; i++) { const f = (i + (c.t * 3 % 1)) / n; if (f < 1) ctx.fillRect(Math.round(cx + a + (d - a) * f), Math.round(cy + b + (e - b) * f), 3, 2); }
    }
    for (const o of c.sombras || []) { // onde os objetos vão cair
      const [x, y] = iso(o.x, o.y), R = 9 + (1 - o.f) * 16; ctx.fillStyle = o.bom ? `rgba(157,240,138,${.2 + o.f * .4})` : `rgba(20,4,2,${.18 + o.f * .42})`; ctx.beginPath(); ctx.ellipse(cx + x, cy + y, 13, 6.5, 0, 0, 7); ctx.fill();
      ctx.strokeStyle = o.bom ? '#9df08a' : '#ff6a55'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(cx + x, cy + y, R, R / 2, 0, 0, 7); ctx.stroke();
    }
    const bz = c.bola, bola = { bola: 1, x: bz.x, y: bz.y }, naMao = c.atores.some(a => SEGURA.has(nomeDe(a.corpo || a.time, a.pose, a.q, a.tipo)) && Math.hypot(a.x - bz.x, a.y - bz.y) < 2);
    const coisas = [...ENFEITES, ...(c.objetos || [])].map(o => ({ ...o, coisa: 1 }));
    for (const a of [...c.atores, ...coisas, ...(naMao ? [] : [bola])].sort((p, q) => p.x + p.y - q.x - q.y)) {
      const [x, y] = iso(a.x, a.y), X = cx + x, Y = cy + y;
      if (X < -140 || X > W + 140 || Y < -60 || Y > H + 160) continue;
      if (a.coisa) { carimba(ctx, a.img, X, Y - (a.z || 0) * A, k, { dir: a.dir || 1 }); continue; }
      ctx.fillStyle = 'rgba(40,14,6,.34)';
      if (a.bola) { ctx.beginPath(); ctx.ellipse(X, Y, 5, 2.4, 0, 0, 7); ctx.fill(); carimba(ctx, c.murcha ? 'o.murcha' : 'o.bola', X, Y - (bz.z || 0) * A * 1.4 + 1, k); continue; }
      const nome = nomeDe(a.corpo || a.time, a.pose, a.q, a.tipo), corre = nome.includes('corre') && a.pose === 'corre', larg = ATLAS_POS[nome][2] / ATLAS_ESCALA * tam(nome);
      ctx.beginPath(); ctx.ellipse(X, Y - 1, Math.min(larg * .42, 26), a.time === 'K' ? 9 : 5, 0, 0, 7); ctx.fill();
      if (a.juiz) { ctx.strokeStyle = '#fff6e6'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(X, Y - 1, 16, 8, 0, 0, 7); ctx.stroke(); }
      const s = carimba(ctx, nome, X, Y - (corre ? [0, 3, 0, 2][a.q] : 0), k, { dir: a.dir, vis: a.vis || POR_TOM[a.tipo % 4], kit: a.kit || (a.time === 'G' ? null : KIT[a.time]) || null, estica: a.pose === 'para' ? 1 + Math.sin(c.t * 3.2 + a.tipo) * .014 : 1, modo: c.surto > .6 && !a.juiz && 'ABG'.includes(a.time) ? 1 : 0, gira: corre && a.time !== 'K' ? [.05, 0, -.05, 0][a.q] : 0 });
      if (a.poeira) { ctx.fillStyle = 'rgba(232,190,150,.75)'; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(X + Math.sin(i * 2.4) * (8 + a.poeira * 20), Y - (i % 3) * 5 * a.poeira - 2, 2 + i % 3, 0, 7); ctx.fill(); } }
      if (a.nome) { const fino = a.mini; ctx.font = `400 ${fino ? 10 : 13}px "Jersey 10", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const w = ctx.measureText(a.nome).width; let ty = Y - Math.min(s.h - (s.topo || 0), 66) - 8; if (a.fixo) ty = Y - a.fixo; ctx.fillStyle = '#24130c'; ctx.fillRect(X - w / 2 - (fino ? 2 : 3), ty - (fino ? 4.5 : 6), w + (fino ? 4 : 6), fino ? 9 : 12); ctx.fillStyle = a.juiz ? '#ffcd2b' : '#fff6e6'; ctx.fillText(a.nome, X, ty + .5); }
    }
    ctx.save(); ctx.translate(cx, cy); gol(ctx, LARG, 1.6); ctx.restore();
    // hora do dia
    if (c.noite > 0 || c.apagao) {
      if (escuro.width !== W || escuro.height !== H) { escuro.width = W; escuro.height = H; }
      const e = escuro.getContext('2d'); e.globalCompositeOperation = 'source-over'; e.clearRect(0, 0, W, H);
      e.fillStyle = c.apagao ? 'rgba(4,4,14,.95)' : c.noite < .5 ? `rgba(196,58,70,${c.noite * .55})` : `rgba(14,14,58,${.3 + c.noite * .36})`; e.fillRect(0, 0, W, H);
      e.globalCompositeOperation = 'destination-out';
      const luz = (x, y, r, f) => { const gr = e.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(0,0,0,${f})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); e.fillStyle = gr; e.fillRect(x - r, y - r, r * 2, r * 2); };
      if (c.apagao) { const j = c.atores.find(a => a.juiz); if (j) { const [x, y] = iso(j.x, j.y); luz(cx + x, cy + y - 10, 62, .85); } for (const o of c.objetos || []) if (o.brilho) { const [x, y] = iso(o.x, o.y); luz(cx + x, cy + y - 8, 26, .9); } torcida.forEach((p, i) => { if (i % 9 === 0) { const [x, y] = iso(p.x, p.y, 2); luz(cx + x, cy + y, 9, .9); } }); }
      else if (c.noite >= .5) { for (const [x, y] of [[8, 7], [22, 9], [36, 7], [8, 21], [30, 20]]) { const [a, b] = iso(x, y); luz(cx + a, cy + b, 190, .5); } for (const [x, y] of POSTES) { const [a, b] = iso(x, y); luz(cx + a, cy + b - 95, 34, 1); } }
      ctx.drawImage(escuro, 0, 0);
    }
    if (c.surto > 0) {
      const p = .5 + .5 * Math.sin(c.t * 5), gr = ctx.createRadialGradient(W / 2, H / 2, H * .25, W / 2, H / 2, Math.max(W, H) * .65);
      gr.addColorStop(0, 'rgba(40,0,0,0)'); gr.addColorStop(1, `rgba(40,0,0,${Math.min(.92, c.surto * (.75 + p * .3))})`); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
      if (c.surto > .55 && Math.floor(c.t / 2.6) % 2) { const s = ['eles sabem onde você mora', 'foi pênalti', 'ladrão', 'olha pra gente', 'o cachorro viu tudo'], i = Math.floor(c.t / 5.2); ctx.font = '400 21px "Jersey 10", monospace'; ctx.textAlign = 'center'; ctx.fillStyle = `rgba(255,120,100,${.5 + p * .4})`; ctx.fillText(s[i % 5], W * (.35 + (i * 37 % 30) / 100), H * (.3 + (i * 23 % 40) / 100)); }
    }
  }
  return { LARG, ALT, iso, inv, monta, times, desenha, pronto, retrato, DESENHO, carimba, boneco };
})();
