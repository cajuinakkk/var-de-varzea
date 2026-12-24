"""Recorta as folhas de arte/ e gera sprites.js (atlas embutido em data URI + posições).
Uso: python3 ferramentas/gera_sprites.py   (precisa de Pillow e numpy)
Embutir evita que o navegador bloqueie a leitura dos pixels quando o jogo é aberto direto do arquivo."""
import base64, io, json, os
import numpy as np
from PIL import Image
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FOLHAS = {1: '1-arbitragem', 2: '2-jogadores', 3: '3-personagens', 4: '4-objetos'}
# nome: (folha, x0, y0, x1, y1). Coordenadas na folha de 2000 x 1125.
CORTES = {
 'J.para': (1,60,180,240,530), 'J.corre0': (1,262,195,505,530), 'J.corre1': (1,515,180,748,530), 'J.corre2': (1,748,205,1005,530),
 'J.apito': (1,1020,200,1245,530), 'J.amarelo': (1,1260,125,1470,530), 'J.vermelho': (1,1485,125,1712,530), 'J.panico': (1,1714,175,1980,530),
 'L.para': (1,55,680,277+14,1025), 'L.corre0': (1,268+10,695,562,1025), 'L.ergue': (1,564,630,780,1025), 'L.joia': (1,782,680,990,1025),
 'V.filma': (1,1020,680,1225,1025), 'V.bateria': (1,1250,680,1465,1025), 'V.pastel': (1,1495,680,1700,1025), 'V.festa': (1,1704,680,1980,1025),
 'A.para': (2,70,55,226,400), 'A.corre0': (2,268,65,502,400), 'A.corre1': (2,518,65,752,400), 'A.cai': (2,755,145,1088,400), 'A.carrinho': (2,1090,140,1398,400), 'A.bracos': (2,1385,55,1674,400), 'A.puxa': (2,1676,75,1968,400),
 'B.para': (2,42,425,250,748), 'B.corre0': (2,268,435,525,748), 'B.corre1': (2,540,435,792,748), 'B.cai': (2,808,495,1076,748), 'B.carrinho': (2,1082,495,1398,748), 'B.mao': (2,1405,435,1701,748), 'B.bracos': (2,1700,410,1960,748),
 'G.para': (2,50,785,365,1090), 'G.corre0': (2,395,775,680,1090), 'G.mao': (2,722,775,925,1090), 'G.cai': (2,985,805,1385,1090), 'G.bracos': (2,1398,775,1715,1090), 'N.para': (2,1745,760,1930,1090),
 'P.corre0': (3,30,35,315,400), 'P.para': (3,370,35,645,400), 'T.corre0': (3,700,60,965,400), 'T.bracos': (3,1025,40,1300,400), 'T.chuta': (3,1312,45,1665,402), 'T.mega': (3,1668,50,1970,402),
 'M.corre0': (3,62,435,278,750), 'M.senta': (3,405,435,575,750), 'C.corre0': (3,685,485,965,728), 'C.corre1': (3,1020,482,1310,728), 'C.bola': (3,1366,495,1640,738), 'C.senta': (3,1728,485,1950,742),
 'K.para': (3,135,778,578,1095), 'S.para': (3,1212,762,1440,1092), 'S.corre0': (3,1585,750,1815,1105),
 'o.bola': (4,45,158,198,314), 'o.murcha': (4,215,190,400,320), 'o.volei': (4,425,160,580,314), 'o.isopor': (4,580,148,866,372), 'o.chinelo': (4,866,145,1014,315), 'o.cesta': (4,1026,128,1260,345),
 'o.escanteio': (4,1280,108,1400,346), 'o.banco': (4,1690,72,1972,380), 'o.pastel': (4,48,440,392,852), 'o.torre': (4,436,424,600,836), 'o.caixa': (4,704,518,948,768),
 'o.alambrado': (4,1010,468,1298,832), 'o.muro': (4,1325,466,1632,832), 'o.raio': (4,1655,470,1962,822),
 'i.rep': (4,34,926,172,1066), 'i.aut': (4,190,930,338,1062), 'i.int': (4,354,926,495,1066), 'i.men': (4,515,926,662,1066), 'i.cafe': (4,674,926,838,1066), 'i.caderno': (4,852,926,1002,1066),
 'i.bateria': (4,1014,932,1138,1064), 'i.tenis': (4,1152,932,1322,1066), 'i.oculos': (4,1340,950,1510,1042), 'i.livro': (4,1522,922,1668,1070), 'i.cartoes': (4,1682,932,1822,1058), 'i.celular': (4,1838,918,1966,1072),
}
ESCALA, ICONE, LARG = .72, .55, 1800
folhas = {k: Image.open(f'{RAIZ}/arte/{n}.webp').convert('RGBA') for k, n in FOLHAS.items()}
# ---- máscaras: o que é camisa, calção, meia, pele e cabelo em cada pose ----
# tronco: centro x, centro y, largura, altura, inclinação em graus (0 = em pé, 90 = deitado para a direita)
TRONCO = {'A.para':(150,240,104,92,0),'A.corre0':(376,240,92,92,10),'A.corre1':(626,239,92,92,10),'A.cai':(920,294,72,112,90),'A.carrinho':(1222,300,92,104,-48),'A.bracos':(1533,238,92,90,0),'A.puxa':(1780,239,92,92,10),
 'B.para':(147,590,112,104,0),'B.corre0':(402,590,112,104,8),'B.corre1':(668,590,112,104,8),'B.cai':(898,652,100,92,-12),'B.carrinho':(1222,655,108,94,-46),'B.mao':(1555,590,108,104,0),'B.bracos':(1828,590,108,104,0)}
CABECA = {'A.para':(88,65,206,202),'A.corre0':(345,75,462,220),'A.corre1':(592,73,706,216),'A.cai':(913,155,1030,308),'A.carrinho':(1125,148,1242,282),'A.bracos':(1468,65,1590,208),'A.puxa':(1768,85,1886,225),
 'B.para':(93,432,207,555),'B.corre0':(362,445,472,568),'B.corre1':(632,443,740,563),'B.cai':(828,505,940,630),'B.carrinho':(1135,505,1245,628),'B.mao':(1502,440,1612,565),'B.bracos':(1776,440,1887,565),
 'G.para':(150,795,262,930),'G.corre0':(505,785,607,918),'G.mao':(778,783,887,912),'G.cai':(1170,820,1277,950),'G.bracos':(1505,785,1612,920)}
MEIA = {'A.para':[(60,326,230,400)],'A.corre0':[(300,300,341,338),(384,319,426,368)],'A.corre1':[(550,298,589,336),(633,317,674,366)],'A.cai':[(755,190,858,258),(755,258,834,318)],'A.carrinho':[(1311,284,1370,324),(1304,342,1345,380)],'A.bracos':[(1450,326,1640,400)],'A.puxa':[(1703,298,1743,338),(1786,317,1828,368)],
 'B.para':[(60,683,240,748)],'B.corre0':[(304,652,339,694),(390,670,434,718)],'G.x':[],'B.corre1':[(573,652,609,694),(659,670,703,718)],'B.cai':[(945,664,1046,716)],'B.carrinho':[(1300,640,1368,682),(1290,690,1336,730)],'B.mao':[(1470,683,1650,748)],'B.bracos':[(1740,683,1920,748)]}
CAMISA, CALCAO, MEIAO, DETALHE, PELE, CABELO, BARBA, SOME, BORDA = range(1, 10)   # classes no canal R
import colorsys, math

def mascara(a, nome, x0, y0):
    """R = classe, G = luz (200 = cor cheia), B = 1 na altura da faixa de cabelo, 2 = cabeça (some quando o craque tem rosto próprio), 3 = as duas."""
    H, W = a.shape[:2]; m = np.zeros((H, W, 3), np.uint8); t = nome[0]; base = nome if nome in CABECA else {'A.passa': 'A.corre1', 'B.passa': 'B.corre1', 'G.passa': 'G.corre0'}[nome]
    T, C, M = TRONCO.get(base), CABECA[base], MEIA.get(base, [])
    cx, cy = (C[0] + C[2]) / 2, C[1] + (C[3] - C[1]) * .44; rx, ry = (C[2] - C[0]) * .43, (C[3] - C[1]) * .37
    hue = np.zeros((H, W)); sat = np.zeros((H, W)); val = np.zeros((H, W)); vivo = a[..., 3] >= 24
    poeira = {'A.carrinho': (1160, 354, 1226, 400), 'B.carrinho': (1150, 700, 1262, 748)}.get(base)
    REF = {'A': .7, 'B': .94, 'G': .92}[t]
    def tronco(X, Y):
        g = math.radians(T[4]); dx, dy = X - T[0], Y - T[1]
        return (dx * math.cos(g) + dy * math.sin(g)) / T[2], (-dx * math.sin(g) + dy * math.cos(g)) / T[3] + .5
    def cor_kit(h, s, v):   # a cor pertence ao uniforme original?
        if t == 'A': return 196 < h < 246 and s > .3
        if t == 'B': return (30 < h < 60 and s > .66) or (56 <= h < 172 and s > .3)
        return (h > 318 or h < 4) and s > .4
    for j in range(H):
        for i in range(W):
            if not vivo[j, i]: continue
            R, G, B = (int(v) for v in a[j, i, :3]); X, Y = i + x0, j + y0; h, s, v = colorsys.rgb_to_hsv(R / 255, G / 255, B / 255); h *= 360; hue[j, i], sat[j, i], val[j, i] = h, s, v
            if poeira and poeira[0] <= X <= poeira[2] and poeira[1] <= Y <= poeira[3] and s < .3: continue
            cab = C[0] - 14 <= X <= C[2] + 10 and C[1] - 14 <= Y <= C[3] + 2; fy = (Y - C[1]) / (C[3] - C[1]); classe, luz = 0, 0; meia = any(q[0] <= X <= q[2] and q[1] <= Y <= q[3] for q in M)
            if cab and 14 < h < 60 and .12 < v < .46 and fy < .62 and s > .12: classe, luz = CABELO, v / .3
            elif 8 < h < 40 and s > .2 and v > .42 and not (t == 'G' and s < .34) and not (t == 'B' and h > 30 and s > .66): classe, luz = (BARBA if cab and fy > .8 - .95 * abs((X - cx) / (C[2] - C[0])) ** 1.6 and fy > .6 and abs(X - cx) < (C[2] - C[0]) * .52 else PELE), v / .95
            elif t == 'G':
                if cor_kit(h, s, v) and v > .3 and (fy > .97 or abs(X - cx) > (C[2] - C[0]) * .5): classe, luz = (MEIAO if Y > C[3] + (74 if base != 'G.cai' else 999) and (base != 'G.corre0' or Y > 990) else CAMISA), v / .92
                if base == 'G.cai' and cor_kit(h, s, v) and v > .3 and X < 1110: classe = MEIAO
            elif T:
                u, w = tronco(X, Y)
                if t == 'A':
                    if 198 < h < 242 and s > .5 and v > .2 and abs(u) < 1.3: classe, luz = (MEIAO if meia else CAMISA), v / .7
                    elif s < .3 and v > .4 and cab and .76 < fy < .99 and (X - cx) / (C[2] - C[0]) < -.27 and w > -.3: classe, luz = DETALHE, v / .97
                    elif s < .24 and v > .5 and not (cab and fy < .97) and abs(u) < 1.4:
                        if meia: classe = MEIAO
                        elif w > .97: classe = CALCAO
                        elif abs(u) < .44 and w > .13: classe = CAMISA
                        elif abs(u) < 1 and -.25 < w < .9: classe = DETALHE
                        luz = v / .97
                else:
                    if 30 < h < 66 and s > .55 and v > .3: classe, luz = (MEIAO if meia else CAMISA if w < (.94 if abs(u) > .3 else 1.04) else CALCAO), v / .94
                    elif 80 < h < 172 and s > .35 and v > .14: classe = MEIAO if meia else CALCAO if w > .93 else CAMISA if abs(u) < .47 and w > .2 else DETALHE; luz = v / .55
            if cab and fy < .42 and (classe != 0 or v <= .12):
                d = ((X - cx) / rx) ** 2 + ((Y - cy) / ry) ** 2
                if d > 1.12 and (classe == CABELO or v <= .12) and fy < .36: m[j, i] = (SOME, min(250, int(luz * 200)), classe); continue
                if d > .93 and fy < .36: m[j, i] = (BORDA, min(250, int(luz * 200)), classe); continue
            if classe: m[j, i] = (classe, max(1, min(250, int(luz * 200))), 0)
    # sobras: pixel com a cor antiga (contorno suavizado, dobras) herda a peça vizinha, senão aparece risco amarelo ou azul
    for volta in range(4):
        n = m.copy()
        for j in range(H):
            for i in range(W):
                if not vivo[j, i] or m[j, i, 0]: continue
                h, s, v = hue[j, i], sat[j, i], val[j, i]; tinge = cor_kit(h, s, v) or (t == 'B' and 24 < h < 60 and s > .72)
                if not tinge and not (s < .5 and v > .3 and volta < 3): continue
                c = {}; luzes = []
                for q in range(max(0, j - 1), min(H, j + 2)):
                    for r in range(max(0, i - 1), min(W, i + 2)):
                        k = int(m[q, r, 0])
                        if 1 <= k <= 4: c[k] = c.get(k, 0) + 1; luzes.append(int(m[q, r, 1]))
                if not c or (not tinge and sum(c.values()) < 4): continue
                k = max(c, key=c.get); media = sum(luzes) / len(luzes); n[j, i] = (k, max(1, int(min(media, 200 * v / (REF if tinge else .9)))) if v < .5 else int(media * .94), 0)
        m = n
    # gotas de suor e fumaça em volta da cabeça saem junto com ela
    for j in range(H):
        for i in range(W):
            X, Y = i + x0, j + y0
            if vivo[j, i] and not m[j, i, 0] and Y < C[3] - 22 and C[0] - 90 < X < C[2] + 90 and (sat[j, i] < .5 and (180 < hue[j, i] < 240 or sat[j, i] < .12) and val[j, i] > .3 or (base == 'B.bracos' and Y < 456 and 1744 < X < 1912)) and t != 'G': m[j, i, 2] = 2
    # marca a cabeça inteira, sem pegar camisa, braço ou mão
    for j in range(H):
        for i in range(W):
            X, Y = i + x0, j + y0
            if not vivo[j, i] or not (C[0] - 16 <= X <= C[2] + 14 and C[1] - 16 <= Y <= C[3] + 3) or 1 <= m[j, i, 0] <= 4: continue
            fx, fy = (X - cx) / (C[2] - C[0]), (Y - C[1]) / (C[3] - C[1])
            if fy > .86 and abs(fx) > .5 - (fy - .86) * 1.1: continue
            if m[j, i, 0] in (SOME, BORDA): continue
            if m[j, i, 0] == PELE and abs(fx) > .5 and fy > .62: continue
            m[j, i, 2] = 2 + (1 if .2 < fy < .31 and C[0] <= X <= C[2] else 0)
    return m

def passada(corpo, pernas):
    """Monta o quadro de pernas cruzadas: tronco do jogador + pernas do 2º quadro do juiz, vestidas de calção e meia."""
    f, x0, y0, x1, y1, corte, meio, esc, claro = corpo
    a = np.array(folhas[f].crop((x0, y0, x1, y1))); solta = a[corte - y0:corte - y0 + 12, :72].copy(); a[corte - y0:] = 0
    if y0 > 700: a[corte - y0:corte - y0 + 12, :72] = solta                     # luva do goleiro passa da cintura
    P = np.array(folhas[1].crop((545, 399, 722, 505))); m = np.zeros(P.shape[:2] + (3,), np.uint8)
    P[:8, :14] = 0                                                              # pontinha da mão do juiz
    for j in range(P.shape[0]):
        for i in range(P.shape[1]):
            X, Y = i + 545, j + 399; R, G, B, al = (int(v) for v in P[j, i]); mx, mn = max(R, G, B), min(R, G, B)
            if al < 24: P[j, i] = 0; continue
            if mx > 100 and mx - mn > 40: m[j, i] = (PELE, min(250, int(mx / 242 * 200)), 0); continue
            if not 27 < mx < 90: continue
            calcao = Y < 452 and 596 < X < 664 and not (Y > 444 and X < 604)
            meia = (656 < X < 688 and 418 < Y < 466 and X - 676 < (456 - Y) * .55) or (583 < X < 628 and 440 < Y < 474)
            if calcao or meia:
                luz = .74 if mx < 45 else 1; m[j, i] = (CALCAO if calcao else MEIAO, int(luz * 200), 0); P[j, i, :3] = [int(c * luz) for c in (claro[0] if calcao else claro[1])]
    q = Image.fromarray(P).resize((round(P.shape[1] * esc), round(P.shape[0] * esc)), Image.NEAREST); qm = Image.fromarray(m).resize(q.size, Image.NEAREST)
    alt = max(corte - y0 + q.height + 4, a.shape[0]); W = a.shape[1] + 40; tela = Image.new('RGBA', (W, alt)); tm = Image.new('RGB', (W, alt))
    px, py = round(meio - x0 - (632 - 545) * esc), corte - y0 - 4
    tela.alpha_composite(q, (px, py)); tm.paste(qm, (px, py)); topo = Image.fromarray(a); tela.alpha_composite(topo)
    return tela, tm, topo

def limpa(a, nome):
    """Apaga pedaços pequenos que encostam na borda do recorte (sobra do boneco ao lado)."""
    m = a[..., 3] > 0; h, w = m.shape; vis = np.zeros_like(m); total = m.sum()
    for x in (0, w - 1):
        for y in range(h):
            if not m[y, x] or vis[y, x]: continue
            pilha, comp = [(y, x)], []; vis[y, x] = True
            while pilha:
                j, i = pilha.pop(); comp.append((j, i))
                for q, r in ((j+1,i),(j-1,i),(j,i+1),(j,i-1)):
                    if 0 <= q < h and 0 <= r < w and m[q, r] and not vis[q, r]: vis[q, r] = True; pilha.append((q, r))
            if len(comp) < total * .15:
                for j, i in comp: a[j, i] = 0
    return a
def troca_varal(a, x0, y0):
    """Camisas do varal em cores inventadas (roxo com branco, verde-água com creme) e sem escudo."""
    import colorsys
    H, W = a.shape[:2]
    for j in range(H):
        for i in range(W):
            X, Y = i + x0, j + y0
            r, g, b, al = (int(v) for v in a[j, i])
            if al < 24: continue
            h, s, v = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255); h *= 360
            if 1398 < X < 1506 and 596 < Y < 720:
                if 38 < h < 66 and s > .45 and v > .4: alvo = (124, 66, 178)
                elif 75 < h < 175 and s > .3 and v > .2: alvo, v = (246, 240, 226), min(1, v / .6)
                else: continue
            elif 1508 < X < 1606 and 556 < Y < 684:
                if (h > 342 or h < 9) and s > .62 and v > .45: alvo = (38, 160, 160)
                elif 1562 < X < 1586 and 586 < Y < 616 and v > .3: alvo, v = (38, 160, 160), .85   # escudo
                else: continue
            else: continue
            a[j, i, :3] = [min(255, int(c * min(1.1, v / .93))) for c in alvo]
    return a
# folha, recorte, altura do corte na cintura, meio da cintura, escala das pernas, (cor do calção, cor da meia)
PASSADAS = {'A.passa': ('A.corre1', (2,518,65,752,400, 285, 628, 1.0, ((248,248,250),(248,248,250)))), 'B.passa': ('B.corre1', (2,540,435,792,748, 638, 652, 1.12, ((52,140,72),(52,140,72)))), 'G.passa': ('G.corre0', (2,395,775,680,1090, 965, 524, 1.06, ((56,56,60),(232,78,128))))}
pecas = []; mascaras = {}
itens = [(n, None) for n in CORTES] + [(n, v) for n, v in PASSADAS.items()]
for nome, extra in itens:
    if extra:
        base, corpo = extra; f, x0, y0 = corpo[0], corpo[1], corpo[2]; p, mp, topo = passada(corpo, None)
        t = np.array(topo); mt = mascara(t, nome, x0, y0); mm = np.array(mp); mm[:t.shape[0], :t.shape[1]][t[..., 3] > 24] = mt[t[..., 3] > 24]; mascaras[nome] = mm
    else: f, x0, y0, x1, y1 = CORTES[nome]; p = folhas[f].crop((x0, y0, x1, y1))
    a = np.array(p)
    a[a[..., 3] < 24] = 0
    if nome == 'o.muro': a = troca_varal(a, x0, y0)
    if nome == 'o.torre': a[(a[..., 3] < 235)] = 0          # tira o facho: a luz é do jogo
    a = limpa(a, nome); ys, xs = np.nonzero(a[..., 3] > 60)
    bx = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1); p = Image.fromarray(a).crop(bx)
    if nome in CABECA: mascaras[nome] = mascara(a, nome, x0, y0)
    if nome in mascaras: mascaras[nome] = Image.fromarray(mascaras[nome]).crop(bx)
    al = np.array(p)[..., 3] > 128; ax = float(np.nonzero(al)[1].mean())   # centro de massa = pé do boneco
    e = ICONE if nome[0] == 'i' else ESCALA
    p = p.resize((max(1, round(p.width * e)), max(1, round(p.height * e))), Image.LANCZOS)
    if nome in mascaras: mascaras[nome] = mascaras[nome].resize(p.size, Image.NEAREST)
    pecas.append((nome, p, ax * e, bx, (x0, y0), e))
pecas.sort(key=lambda t: -t[1].height)
x = y = alt = 0; pos = {}; lugar = []
for nome, p, ax, bx, o, e in pecas:
    if x + p.width + 2 > LARG: x, y, alt = 0, y + alt + 2, 0
    lugar.append((p, x, y)); pos[nome] = [x, y, p.width, p.height, round(ax, 1), o[0] + int(bx[0]), o[1] + int(bx[1])]
    x += p.width + 2; alt = max(alt, p.height)
atlas = Image.new('RGBA', (LARG, y + alt))
for p, x, y in lugar: atlas.paste(p, (x, y))
masc = Image.new('RGB', atlas.size)
for n, m in mascaras.items(): masc.paste(m, tuple(pos[n][:2]))
bm = io.BytesIO(); masc.save(bm, 'PNG', optimize=True)
tronco = {n: list(TRONCO[n]) for n in TRONCO}; tronco['A.passa'] = tronco['A.corre1']; tronco['B.passa'] = tronco['B.corre1']; tronco.update({'G.para': [206, 940, 100, 84, 0], 'G.corre0': [530, 925, 92, 88, 10], 'G.passa': [530, 925, 92, 88, 10], 'G.mao': [822, 935, 92, 84, 0], 'G.cai': [1160, 955, 92, 100, 60], 'G.bracos': [1556, 935, 96, 88, 0]})
cabeca = {n: list(CABECA[n]) for n in CABECA}; cabeca['A.passa'] = cabeca['A.corre1']; cabeca['B.passa'] = cabeca['B.corre1']; cabeca['G.passa'] = cabeca['G.corre0']
b = io.BytesIO(); atlas.save(b, 'WEBP', quality=88, alpha_quality=95, method=6)
atlas.save('/tmp/atlas.png') if os.environ.get('VER') else None
with open(f'{RAIZ}/sprites.js', 'w') as s:
    s.write('/* Gerado por ferramentas/gera_sprites.py. Não edite à mão.\n   nome: [x, y, largura, altura, centro, x na folha, y na folha] */\n')
    s.write('const ATLAS_POS = {\n' + ',\n'.join(f'  {json.dumps(k)}: {json.dumps(v)}' for k, v in pos.items()) + '\n};\n')
    s.write(f'const ATLAS_ESCALA = {ESCALA};\nconst ATLAS_IMG = "data:image/webp;base64,{base64.b64encode(b.getvalue()).decode()}";\n')
    s.write(f'// tronco de cada pose na folha: centro x, y, largura, altura, inclinação\nconst TRONCO = {json.dumps(tronco)};\n// caixa da cabeça de cada pose na folha: x0, y0, x1, y1\nconst CABECA = {json.dumps(cabeca)};\nconst ATLAS_MASC = "data:image/png;base64,{base64.b64encode(bm.getvalue()).decode()}";\n')
masc.save('/tmp/masc.png') if os.environ.get('VER') else None
print('máscara', len(bm.getvalue()) // 1024, 'KB')
print(atlas.size, len(b.getvalue()) // 1024, 'KB', len(pos), 'sprites')
