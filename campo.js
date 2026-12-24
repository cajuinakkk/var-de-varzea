/* Desenho do campo isométrico: projeção, bonecos, cenário, luz. */
const Campo = (() => {
  const A = 12, LARG = 44, ALT = 28, OX = 660, OY = 200, MW = 1520, MH = 860;
  const iso = (x, y, z = 0) => [(x - y) * A, (x + y) * A / 2 - z * A];
  const inv = (sx, sy) => [(sx / A + sy / (A / 2)) / 2, (sy / (A / 2) - sx / A) / 2];
  let semente = 7;
  const rnd = () => (semente = (semente * 16807) % 2147483647) / 2147483647;
  const nova = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

  const PELES = ['#f0b98d', '#c98253', '#8d5230', '#5f3520'], CABELOS = ['#1d120d', '#3b2114', '#1d120d', '#c9952f'];
  const ROUPA = {
    A: TIMES['Poeirão'], B: TIMES['Baixada'], J: ['#17151a', '#17151a', '#3f3a44'],
    G: ['#ef6fb0', '#17151a', '#b23d7c'], L: ['#17151a', '#17151a', '#3f3a44'], P: ['#f7f4ea', '#6a4a34', '#cdbf9f'],
    T: ['#d9281e', '#3b3b46', '#8f150e'], M: ['#ff8a2b', '#1b3f9c', '#c9601a']
  };
  let cache = {};
  const times = (a, b) => { ROUPA.A = TIMES[a]; ROUPA.B = TIMES[b]; cache = {}; };
  function boneco(time, pose, q, dir, tipo) {
    const ch = [time, pose, q, dir, tipo].join();
    if (cache[ch]) return cache[ch];
    const c = nova(36, 40), g = c.getContext('2d');
    if (time === 'C') cao(g, q);
    else if (time === 'K') kombi(g);
    else {
      const [cam, cal, som] = ROUPA[time], pele = PELES[tipo % 4], cab = CABELOS[(tipo * 3) % 4];
      const r = (cor, x, y, w, h) => { g.fillStyle = cor; g.fillRect(x, y, w, h); };
      const cx = 18, gordo = time === 'P' || time === 'T' ? 1 : 0;
      const pernas = (e, d) => {
        r(pele, cx - 4 + e, 28, 3, 5); r(pele, cx + 1 + d, 28, 3, 5);
        r(cam, cx - 4 + e, 31, 3, 2); r(cam, cx + 1 + d, 31, 3, 2);
        r('#1a1210', cx - 4 + e, 33, 4, 2); r('#1a1210', cx + 1 + d, 33, 4, 2);
      };
      if (pose === 'carrinho') {
        r(pele, 20, 31, 9, 3); r('#1a1210', 28, 30, 3, 4); r(cal, 15, 29, 6, 5); r(cam, 9, 25, 8, 8); r(som, 9, 31, 8, 2);
        r(pele, 6, 19, 7, 7); r(cab, 5, 17, 8, 3); r(pele, 5, 28, 4, 3);
      } else {
        const p = pose === 'corre' || pose === 'puxa' ? [[-2, 2], [0, 0], [2, -2], [0, 0]][q] : [0, 0];
        pernas(p[0], p[1]);
        r(cal, cx - 5 - gordo, 24, 10 + gordo * 2, 5);
        r(cam, cx - 5 - gordo, 15, 10 + gordo * 2, 10); r(som, cx - 5 - gordo, 15, 2, 10);
        if (time === 'A') r(ROUPA.A[3], cx - 1, 15, 3, 10);
        if (time === 'B') r(ROUPA.B[3], cx - 5, 19, 10, 2);
        if (time === 'J') { r('#ffcd2b', cx + 1, 17, 2, 3); r('#f7f4ea', cx - 1, 15, 2, 2); }
        const b = (x, y, w, h) => r(pele, x, y, w, h);
        if (pose === 'bracos') { r(cam, cx - 8, 13, 3, 4); r(cam, cx + 5, 13, 3, 4); b(cx - 8, 7, 3, 6); b(cx + 5, 7, 3, 6); }
        else if (pose === 'mao') { r(cam, cx - 8, 15, 3, 3); b(cx - 15, 14, 7, 3); r(cam, cx + 5, 15, 3, 3); b(cx + 8, 14, 7, 3); }
        else if (pose === 'puxa') { r(cam, cx + 5, 16, 3, 3); b(cx + 8, 16, 8, 3); r(cam, cx - 7, 16, 2, 4); b(cx - 7, 20, 2, 4); }
        else { const m = pose === 'corre' ? p[0] : 0; r(cam, cx - 7 - gordo, 15, 2, 5); r(cam, cx + 5 + gordo, 15, 2, 5); b(cx - 7 - gordo + (m > 0 ? 1 : 0), 20, 2, 4 - Math.abs(m)); b(cx + 5 + gordo, 20, 2, 4 - Math.abs(m)); }
        if (time === 'L') { r('#f7f4ea', cx + 7, 20, 1, 10); r('#ff7a2b', cx + 8, 25, 6, 5); }
        r(pele, cx - 4, 6, 8, 9); r(cab, cx - 5, 4, 10, 3); r(cab, cx - 5, 6, 2, 5);
        r('#1a1210', cx, 9, 1, 2); r('#1a1210', cx + 3, 9, 1, 2);
        if (time === 'P') { r('#e8d9ae', cx - 7, 4, 14, 2); r('#e8d9ae', cx - 4, 1, 8, 3); r('#8b5a2b', cx + 8, 22, 9, 9); r('#ffcd2b', cx + 10, 20, 5, 3); }
        if (time === 'T') { r('#1a1210', cx - 1, 12, 5, 1); r('#f7f4ea', cx - 5, 3, 10, 2); }
        if (tipo % 5 === 3 && time !== 'P') r('#1a1210', cx - 1, 13, 5, 2);
      }
      if (pose === 'cai') { const t = nova(36, 40); const h = t.getContext('2d'); h.imageSmoothingEnabled = false; h.translate(2, 40); h.rotate(-Math.PI / 2); h.drawImage(c, 6, -2); g.clearRect(0, 0, 36, 40); g.drawImage(t, 0, 4); }
    }
    // contorno escuro de 1 pixel
    const s = nova(36, 40), k = s.getContext('2d'); k.drawImage(c, 0, 0); k.globalCompositeOperation = 'source-in'; k.fillStyle = '#24130c'; k.fillRect(0, 0, 36, 40);
    const f = nova(36, 40), o = f.getContext('2d');
    if (dir < 0) { o.translate(36, 0); o.scale(-1, 1); }
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) o.drawImage(s, dx, dy);
    o.drawImage(c, 0, 0);
    return cache[ch] = f;
  }
  function kombi(g) {
    const r = (cor, x, y, w, h) => { g.fillStyle = cor; g.fillRect(x, y, w, h); };
    r('#f7f4ea', 3, 9, 30, 11); r('#2aa5a0', 3, 20, 30, 10); r('#1c7a76', 3, 27, 30, 3); r('#5a88a8', 6, 12, 6, 6); r('#5a88a8', 14, 12, 6, 6); r('#9fd0e6', 24, 12, 8, 7);
    r('#17151a', 6, 28, 7, 7); r('#17151a', 23, 28, 7, 7); r('#cdbf9f', 8, 30, 3, 3); r('#cdbf9f', 25, 30, 3, 3); r('#8c857c', 12, 3, 9, 6); r('#24130c', 19, 4, 3, 4); r('#ffcd2b', 31, 21, 2, 3);
  }
  function cao(g, q) {
    const r = (cor, x, y, w, h) => { g.fillStyle = cor; g.fillRect(x, y, w, h); }, m = [[-1, 1], [0, 0], [1, -1], [0, 0]][q];
    r('#d98a3a', 9, 23, 14, 6); r('#b86d25', 9, 27, 14, 2); r('#d98a3a', 21, 18, 7, 7); r('#f2c48a', 26, 21, 4, 3); r('#1a1210', 29, 21, 2, 2);
    r('#1a1210', 25, 20, 1, 1); r('#8f5118', 21, 17, 2, 4); r('#d98a3a', 6, 19, 3, 5);
    for (const [x, d] of [[10, m[0]], [13, m[1]], [18, m[0]], [21, m[1]]]) r('#b86d25', x + d, 29, 2, 5);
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
  function monta(nivel = 0) {
    const K = TEMAS[nivel]; fundo = K.base;
    semente = 7;
    const c = nova(MW, MH), g = c.getContext('2d');
    g.fillStyle = K.base; g.fillRect(0, 0, MW, MH);
    g.setTransform(1, 0, 0, 1, OX, OY);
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
      if (i % 2) { const [a, b] = iso(x + w / 2, y + d / 2, h); g.fillStyle = '#1c4f9e'; g.fillRect(a - 8, b - 13, 16, 13); g.fillStyle = '#2f7bd6'; g.fillRect(a - 8, b - 13, 6, 13); g.fillStyle = '#5aa0ea'; g.fillRect(a - 9, b - 16, 18, 3); }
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
    for (let i = 0; i < 150; i++) { const l = i % 3 === 0; torcida.push({ x: l ? -3.2 - (i % 4) * .8 : i * .33 - 2, y: l ? 29 - i * .19 : -3.4 - (i % 4) * .7, t: 'ABAPBTAB'[i * 7 % 8], k: i * 5 % 7, f: rnd() * 6 }); }
    torcida.sort((a, b) => a.x + a.y - b.x - b.y);
    mundo = c;
    // camada da frente do muro (fica na frente da torcida)
    const c2 = nova(MW, MH), g2 = c2.getContext('2d'); g2.setTransform(1, 0, 0, 1, OX, OY); troca(g2);
    function troca(n) {
      const f2 = (lado, x, y, z, w, h, fn) => { const [a, b] = iso(x, y, z); n.save(); n.transform(1, lado ? -.5 : .5, 0, 1, a, b); fn(n, w * A, h * A); n.restore(); };
      const M = (lado, txts) => { let p = 0; for (const [t, bg, fg, w] of txts) { f2(lado, lado ? -2.4 : -2.4 + p, lado ? 30 - p : -2.4, 1.6, w - .3, 1.6, (g, L, H) => { g.fillStyle = '#24130c'; g.fillRect(-1, -1, L + 2, H + 2); g.fillStyle = bg; g.fillRect(0, 0, L, H); g.fillStyle = 'rgba(0,0,0,.14)'; g.fillRect(0, H - 4, L, 4); g.fillStyle = fg; g.font = '400 19px ' + F; g.textBaseline = 'middle'; g.textAlign = 'center'; g.fillText(t, L / 2, H / 2, L - 8); }); p += w; } };
      M(0, [[K.muro[0], '#ffcd2b', '#24130c', 12.4], [K.muro[1], '#fff6e6', '#1b3f9c', 9], [K.muro[2], '#d9281e', '#fff6e6', 12.6], [K.muro[3], '#1b3f9c', '#fff6e6', 10.6], [K.muro[4], '#fff6e6', '#d9281e', 4.6]]);
      M(1, [[K.lado[0], '#1b3f9c', '#ffcd2b', 10], [K.lado[1], '#fff6e6', '#24130c', 10.4], [K.lado[2], '#d9281e', '#fff6e6', 7]]);
      for (const [x, y] of POSTES) { const [a, b] = iso(x, y); n.fillStyle = '#24130c'; n.fillRect(a - 2, b - 92, 5, 94); n.fillStyle = '#8c857c'; n.fillRect(a - 1, b - 91, 2, 92); n.fillStyle = '#24130c'; n.fillRect(a - 10, b - 102, 21, 11); n.fillStyle = '#fff3b8'; n.fillRect(a - 8, b - 100, 7, 7); n.fillRect(a + 2, b - 100, 7, 7); }
      gol(n, 0, -1.6);
    }
    frente = c2;
  }
  function gol(g, x, prof) {
    const p = (a, b, z) => iso(a, b, z), y1 = 11, y2 = 17, h = 2.7;
    const l = (a, b, cor, w) => { g.strokeStyle = cor; g.lineWidth = w; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); };
    for (let i = 0; i <= 12; i++) { const y = y1 + i * .5; l(p(x, y, h), p(x + prof, y, 0), 'rgba(255,246,230,.38)', 1); }
    for (let i = 1; i < 6; i++) { const z = h * i / 6, q = x + prof * (1 - i / 6); l(p(q, y1, z), p(q, y2, z), 'rgba(255,246,230,.38)', 1); }
    for (const [w, cor] of [[5, '#24130c'], [3, '#fff6e6']]) { l(p(x, y1, 0), p(x, y1, h), cor, w); l(p(x, y2, 0), p(x, y2, h), cor, w); l(p(x, y1, h), p(x, y2, h), cor, w); }
  }

  /* cena = {atores:[{x,y,time,pose,dir,tipo,q}], bola:{x,y,z}, cam:[sx,sy], noite, apagao, surto, t, mira} */
  const escuro = nova(4, 4);
  function desenha(ctx, W, H, c) {
    if (!mundo) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false;
    const cx = Math.round(W / 2 - c.cam[0]), cy = Math.round(H / 2 - c.cam[1]);
    ctx.fillStyle = fundo; ctx.fillRect(0, 0, W, H);
    ctx.drawImage(mundo, cx - OX, cy - OY);
    const fig = (s, x, y) => ctx.drawImage(s, Math.round(cx + x) - 18, Math.round(cy + y) - 34);
    for (const p of torcida) {
      const [x, y] = iso(p.x, p.y, .9), pula = c.surto > .6 ? 0 : Math.max(0, Math.sin(c.t * 5 + p.f)) * (c.festa ? 5 : 1.6);
      if (x + cx < -20 || x + cx > W + 20) continue;
      fig(boneco(p.t, c.festa && p.k % 2 ? 'bracos' : 'para', 0, p.y < 0 ? 1 : -1, p.k), x, y - pula);
      if (c.surto > .35) { ctx.fillStyle = '#ff2a1a'; ctx.fillRect(Math.round(cx + x), Math.round(cy + y - pula) - 25, 2, 2); ctx.fillRect(Math.round(cx + x) + 3, Math.round(cy + y - pula) - 25, 2, 2); }
    }
    ctx.drawImage(frente, cx - OX, cy - OY);
    if (c.mira) { // linha de visão
      const [a, b] = iso(...c.mira.de), [d, e] = iso(...c.mira.para); ctx.fillStyle = ['#ff6a55', '#ffcd2b', '#9df08a'][c.mira.q];
      const n = Math.hypot(d - a, e - b) / 7; for (let i = 1; i < n; i++) { const f = (i + (c.t * 3 % 1)) / n; if (f < 1) ctx.fillRect(Math.round(cx + a + (d - a) * f), Math.round(cy + b + (e - b) * f), 3, 2); }
    }
    const bz = c.bola, bola = { bola: 1, x: bz.x, y: bz.y };
    for (const a of [...c.atores, bola].sort((p, q) => p.x + p.y - q.x - q.y)) {
      const [x, y] = iso(a.x, a.y);
      ctx.fillStyle = 'rgba(50,16,6,.38)';
      if (a.bola) { ctx.fillRect(Math.round(cx + x) - 3, Math.round(cy + y) - 1, 6, 3); const by = Math.round(cy + y - (bz.z || 0) * A) - 7, bx = Math.round(cx + x) - 3; ctx.fillStyle = '#24130c'; ctx.fillRect(bx - 1, by + 1, 9, 5); ctx.fillRect(bx + 1, by - 1, 5, 9); ctx.fillStyle = '#fff'; ctx.fillRect(bx, by + 1, 7, 5); ctx.fillRect(bx + 1, by, 5, 7); ctx.fillStyle = '#24130c'; ctx.fillRect(bx + 3, by + 2, 2, 2); continue; }
      ctx.beginPath(); ctx.ellipse(cx + x + 2, cy + y, a.pose === 'cai' ? 14 : 9, 4, 0, 0, 7); ctx.fill();
      if (a.juiz) { ctx.strokeStyle = '#fff6e6'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(cx + x, cy + y, 11, 6, 0, 0, 7); ctx.stroke(); }
      fig(boneco(a.time, a.pose, a.q, a.dir, a.tipo), x, y);
      if (c.surto > .6 && !a.juiz) { ctx.fillStyle = '#0b0505'; ctx.fillRect(Math.round(cx + x) - 4, Math.round(cy + y) - 27, 8, 7); }
      if (a.poeira) { ctx.fillStyle = 'rgba(232,170,120,.75)'; for (let i = 0; i < 7; i++) ctx.fillRect(Math.round(cx + x + Math.sin(i * 2.4) * (6 + a.poeira * 16)), Math.round(cy + y - (i % 3) * 4 * a.poeira - 2), 4, 3); }
      if (a.nome) { ctx.font = '400 15px "Jersey 10", monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; const w = ctx.measureText(a.nome).width; ctx.fillStyle = '#24130c'; ctx.fillRect(Math.round(cx + x - w / 2) - 3, Math.round(cy + y) - 50, Math.round(w) + 6, 13); ctx.fillStyle = a.juiz ? '#ffcd2b' : '#fff6e6'; ctx.fillText(a.nome, Math.round(cx + x), Math.round(cy + y) - 40); }
    }
    ctx.save(); ctx.translate(cx, cy); gol(ctx, LARG, 1.6); ctx.restore();
    // hora do dia
    if (c.noite > 0 || c.apagao) {
      if (escuro.width !== W || escuro.height !== H) { escuro.width = W; escuro.height = H; }
      const e = escuro.getContext('2d'); e.globalCompositeOperation = 'source-over'; e.clearRect(0, 0, W, H);
      e.fillStyle = c.apagao ? 'rgba(4,4,14,.95)' : c.noite < .5 ? `rgba(196,58,70,${c.noite * .55})` : `rgba(14,14,58,${.3 + c.noite * .36})`; e.fillRect(0, 0, W, H);
      e.globalCompositeOperation = 'destination-out';
      const luz = (x, y, r, f) => { const gr = e.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(0,0,0,${f})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); e.fillStyle = gr; e.fillRect(x - r, y - r, r * 2, r * 2); };
      if (c.apagao) { const j = c.atores.find(a => a.juiz); if (j) { const [x, y] = iso(j.x, j.y); luz(cx + x, cy + y - 10, 62, .85); } torcida.forEach((p, i) => { if (i % 9 === 0) { const [x, y] = iso(p.x, p.y, 2); luz(cx + x, cy + y, 9, .9); } }); }
      else if (c.noite >= .5) { for (const [x, y] of [[8, 7], [22, 9], [36, 7], [8, 21], [30, 20]]) { const [a, b] = iso(x, y); luz(cx + a, cy + b, 190, .5); } for (const [x, y] of POSTES) { const [a, b] = iso(x, y); luz(cx + a, cy + b - 95, 34, 1); } }
      ctx.drawImage(escuro, 0, 0);
    }
    if (c.surto > 0) {
      const p = .5 + .5 * Math.sin(c.t * 5), gr = ctx.createRadialGradient(W / 2, H / 2, H * .25, W / 2, H / 2, Math.max(W, H) * .65);
      gr.addColorStop(0, 'rgba(40,0,0,0)'); gr.addColorStop(1, `rgba(40,0,0,${Math.min(.92, c.surto * (.75 + p * .3))})`); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
      if (c.surto > .55 && Math.floor(c.t / 2.6) % 2) { const s = ['eles sabem onde você mora', 'foi pênalti', 'ladrão', 'olha pra gente', 'o cachorro viu tudo'], i = Math.floor(c.t / 5.2); ctx.font = '400 21px "Jersey 10", monospace'; ctx.textAlign = 'center'; ctx.fillStyle = `rgba(255,120,100,${.5 + p * .4})`; ctx.fillText(s[i % 5], W * (.35 + (i * 37 % 30) / 100), H * (.3 + (i * 23 % 40) / 100)); }
    }
  }
  return { LARG, ALT, iso, inv, monta, times, desenha };
})();
