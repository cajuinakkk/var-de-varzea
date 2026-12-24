/* Personagens provisórios: manequins sem rosto, só com a pose e a cor do time.
   Guardam o lugar da arte definitiva. O nome é sempre "letra.pose" (J juiz, L bandeirinha, V Cleitinho, A e B times,
   G goleiro, N gandula, P Seu Ananias, T técnico, M menino, C cachorro, S sombra), com o personagem virado para a direita. */
const Bonecos = (() => {
  const L = 72, A = 76, PE = 72, TRACO = '#24130c'; // caixa do desenho, em unidades do mundo; PE = linha do chão
  /* articulações a partir do pé: q quadril, o ombros, c cabeça, b braços [cotovelo, mão], p pernas [joelho, pé] */
  const P = {
    para: { q: [0, -18], o: [0, -34], c: [0, -43], b: [[-7, -27, -7, -19], [7, -27, 7, -19]], p: [[-4, -9, -4, 0], [4, -9, 4, 0]] },
    corre0: { q: [0, -19], o: [3, -34], c: [5, -43], b: [[-5, -29, -10, -23], [9, -27, 15, -31]], p: [[7, -13, 5, -3], [-5, -11, -13, -7]] },
    corre1: { q: [0, -19], o: [3, -34], c: [5, -43], b: [[8, -27, 13, -24], [-5, -30, -9, -24]], p: [[3, -10, -3, -1], [5, -12, 12, -5]] },
    passa: { q: [0, -19], o: [3, -35], c: [5, -44], b: [[-2, -28, 1, -22], [6, -28, 11, -26]], p: [[2, -9, 0, 0], [5, -12, -1, -7]] },
    bracos: { q: [0, -18], o: [0, -34], c: [0, -43], b: [[-10, -38, -12, -49], [10, -38, 12, -49]], p: [[-5, -9, -6, 0], [5, -9, 6, 0]] },
    mao: { q: [0, -18], o: [0, -34], c: [-1, -43], b: [[-8, -29, -11, -23], [9, -37, 13, -47]], p: [[-5, -9, -6, 0], [5, -9, 6, 0]] },
    puxa: { q: [-1, -18], o: [2, -33], c: [3, -42], b: [[10, -33, 19, -33], [9, -30, 18, -29]], p: [[-6, -9, -10, 0], [5, -10, 5, 0]] },
    cai: { q: [-4, -7], o: [11, -9], c: [20, -12], b: [[16, -18, 23, -23], [14, -3, 20, -1]], p: [[-13, -12, -21, -6], [-12, -4, -21, -1]] },
    carrinho: { q: [-1, -6], o: [-11, -16], c: [-15, -25], b: [[-17, -9, -20, -1], [-5, -20, 2, -23]], p: [[9, -7, 20, -3], [6, -10, 7, -1]] },
    apito: { q: [0, -18], o: [0, -34], c: [0, -43], b: [[-7, -27, -7, -19], [10, -32, 6, -41]], p: [[-4, -9, -4, 0], [4, -9, 4, 0]] },
    cartao: { q: [0, -18], o: [0, -34], c: [0, -43], b: [[-7, -27, -7, -19], [8, -42, 9, -54]], p: [[-4, -9, -4, 0], [4, -9, 4, 0]] },
    cabeca: { q: [0, -18], o: [0, -34], c: [0, -42], b: [[-11, -40, -6, -48], [11, -40, 6, -48]], p: [[-5, -9, -6, 0], [5, -9, 6, 0]] },
    frente: { q: [0, -18], o: [0, -34], c: [0, -43], b: [[-4, -26, 8, -27], [9, -27, 12, -31]], p: [[-4, -9, -4, 0], [4, -9, 4, 0]] },
    chuta: { q: [-2, -19], o: [-4, -34], c: [-3, -43], b: [[-12, -30, -15, -24], [5, -31, 9, -36]], p: [[-3, -9, -4, 0], [8, -18, 17, -19]] },
    senta: { q: [0, -11], o: [0, -26], c: [0, -35], b: [[-7, -20, 3, -19], [7, -20, -2, -18]], p: [[8, -10, 8, 0], [5, -9, 3, 0]] }
  };
  // poses de cada personagem; à direita, a articulação usada quando o nome é outro
  const POSES = {
    J: 'para corre0 corre1 corre2=passa apito amarelo=cartao vermelho=cartao panico=cabeca', L: 'para corre0 passa ergue=cartao joia=apito',
    V: 'para filma=frente bateria=frente pastel=apito festa=bracos corre0 passa', A: 'para corre0 corre1 passa cai carrinho bracos mao puxa', B: 'para corre0 corre1 passa cai carrinho bracos mao puxa',
    G: 'para corre0 passa mao=bracos cai bracos', N: 'para', P: 'para=frente corre0 passa', T: 'para corre0 passa bracos chuta mega=apito', M: 'para corre0 passa senta', C: 'corre0 corre1 bola senta', S: 'para=frente corre0'
  };
  const LISTA = {}; for (const [l, s] of Object.entries(POSES)) for (const x of s.split(' ')) { const [n, base] = x.split('='); LISTA[`${l}.${n}`] = base || n; }
  const PELE = '#d8c3a0', CORES = { // [camisa, calção, meia]
    J: ['#35313f', '#1d1b22', '#1d1b22'], L: ['#35313f', '#1d1b22', '#1d1b22'], V: ['#19b5a4', '#3b4a6b', '#3b4a6b'], A: ['#2f6be0', '#fff6e6', '#fff6e6'], B: ['#ffcd2b', '#2f8a45', '#2f8a45'],
    G: ['#e8508a', '#26242b', '#e8508a'], N: ['#a6e22e', '#26242b', '#26242b'], P: ['#fff6e6', '#6b4a30', '#6b4a30'], T: ['#d9281e', '#d9281e', '#d9281e'], M: ['#ff8a1f', '#2f6be0', '#2f6be0'] };
  const traco = (g, pts, cor, w) => { g.strokeStyle = cor; g.lineWidth = w; g.beginPath(); pts.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x, y)); g.stroke(); };
  const osso = (g, pts, partes, w) => { traco(g, pts, TRACO, w + 2.4); for (const [p, cor] of partes) traco(g, p, cor, w); };
  const meio = (a, b, f) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
  const bola = (g, x, y, rx, ry, cor) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fillStyle = cor; g.fill(); g.strokeStyle = TRACO; g.lineWidth = 1.2; g.stroke(); };

  function cachorro(g, pose, cor) {
    if (pose === 'senta') { osso(g, [[-6, -2], [-13, -7]], [[[[-6, -2], [-13, -7]], cor]], 2.5); osso(g, [[-3, -5], [3, -15]], [[[[-3, -5], [3, -15]], cor]], 9); osso(g, [[5, -10], [6, 0]], [[[[5, -10], [6, 0]], cor]], 3); bola(g, 6, -21, 6, 5.5, cor); bola(g, 11, -19, 3.4, 2.6, cor); return; }
    const f = pose === 'corre1' ? 1 : 0; for (const [x, d] of [[-8, f ? 5 : -6], [-5, f ? -3 : 2], [7, f ? -4 : 6], [9, f ? 3 : -2]]) osso(g, [[x, -8], [x + d, 0]], [[[[x, -8], [x + d, 0]], cor]], 2.8);
    osso(g, [[-10, -12], [-17, -19]], [[[[-10, -12], [-17, -19]], cor]], 2.5); osso(g, [[-8, -11], [8, -12]], [[[[-8, -11], [8, -12]], cor]], 8); bola(g, 14, -19, 6, 5.5, cor); bola(g, 19, -17, 3.4, 2.6, cor);
  }
  /* desenha com o pé em (0, 0). modo 1 e 2 = silhueta do surto */
  function pinta(g, nome, kit, modo) {
    const l = nome[0], som = l === 'S', j = P[LISTA[nome]]; g.lineCap = g.lineJoin = 'round';
    if (l === 'C') return cachorro(g, nome.slice(2), modo ? '#1a0f16' : '#d79a4a');
    if (l === 'M') g.scale(.78, .78);
    const pele = modo ? '#1a0f16' : som ? '#4a4660' : PELE, [cam, cal, mei] = modo ? ['#1a0f16', '#1a0f16', '#1a0f16'] : som ? ['#17151f', '#17151f', '#17151f'] : kit ? [kit.c1, kit.calcao, kit.meia] : CORES[l];
    const perna = ([jx, jy, px, py], lado) => { const q = [j.q[0] + lado, j.q[1]], k = [jx, jy], f = [px, py - 1.5]; osso(g, [q, k, f], [[[q, k, f], pele], [[meio(k, f, .3), f], mei], [[q, meio(q, k, .7)], cal]], 5); osso(g, [f, [px + 2.5, py - 1.2]], [[[f, [px + 2.5, py - 1.2]], modo ? '#1a0f16' : '#3a3036']], 2.6); };
    const braco = ([cx, cy, mx, my], lado) => { const s = [j.o[0] + lado, j.o[1] + 1], k = [cx, cy], m = [mx, my]; osso(g, [s, k, m], [[[s, k, m], pele], [[s, meio(s, k, .75)], cam]], 3.8); };
    braco(j.b[0], -4); perna(j.p[0], -2.6); perna(j.p[1], 2.6);
    osso(g, [j.q, j.o], [[[j.q, j.o], cam]], 11.5);
    if (kit && !modo) { // estampa da camisa
      const dx = j.q[0] - j.o[0], dy = j.q[1] - j.o[1], n = Math.hypot(dx, dy), cs = [kit.c1, kit.c2, kit.c3]; g.save(); g.translate(j.o[0], j.o[1]); g.rotate(Math.atan2(dy, dx) - Math.PI / 2);
      g.beginPath(); g.roundRect(-5.75, -5.5, 11.5, n + 9.5, 5.5); g.clip(); for (let x = 0; x < 23; x++) for (let y = 0; y < 2 * n + 19; y++) { g.fillStyle = cs[Campo.DESENHO[kit.p]((x - 11) / 25, y / (2 * n + 19), kit)]; g.fillRect(x / 2 - 5.75, y / 2 - 5.5, .55, .55); } g.restore();
    }
    osso(g, [j.q, meio(j.q, j.o, -.05)], [[[j.q, meio(j.q, j.o, -.05)], cal]], 10);
    bola(g, j.c[0], j.c[1], 7.4, 8, pele);
    if (modo || som) { g.fillStyle = modo === 2 ? '#ff281a' : '#fffaeb'; for (const x of [0, 4]) g.fillRect(j.c[0] + x - .6, j.c[1] - 1.5, 2, 1.8); }
    braco(j.b[1], 4);
    const [, , mx, my] = j.b[1], cartao = { 'J.amarelo': '#ffcd2b', 'J.vermelho': '#d9281e' }[nome];
    if (cartao) { g.fillStyle = TRACO; g.fillRect(mx - 3.8, my - 11.2, 8, 10.4); g.fillStyle = cartao; g.fillRect(mx - 2.6, my - 10, 5.6, 8); }
    if (nome === 'L.ergue') { traco(g, [[mx, my], [mx + 2, my - 14]], TRACO, 1.6); g.fillStyle = '#d9281e'; g.fillRect(mx + 2, my - 14, 9, 7); }
    if (l === 'V' && LISTA[nome] === 'frente') { g.fillStyle = TRACO; g.fillRect(mx - 1, my - 5, 5, 8); g.fillStyle = '#5ac8ff'; g.fillRect(mx, my - 4, 3, 6); }
  }
  return { L, A, PE, LISTA, pinta };
})();
