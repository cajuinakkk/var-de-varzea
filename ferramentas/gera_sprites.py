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
ESCALA, ICONE, LARG = .6, .55, 1500
folhas = {k: Image.open(f'{RAIZ}/arte/{n}.webp').convert('RGBA') for k, n in FOLHAS.items()}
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
pecas = []
for nome, (f, x0, y0, x1, y1) in CORTES.items():
    p = folhas[f].crop((x0, y0, x1, y1)); a = np.array(p)
    a[a[..., 3] < 24] = 0
    if nome == 'o.muro': a = troca_varal(a, x0, y0)
    if nome == 'o.torre': a[(a[..., 3] < 235)] = 0          # tira o facho: a luz é do jogo
    a = limpa(a, nome); ys, xs = np.nonzero(a[..., 3] > 60)
    bx = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1); p = Image.fromarray(a).crop(bx)
    al = np.array(p)[..., 3] > 128; ax = float(np.nonzero(al)[1].mean())   # centro de massa = pé do boneco
    e = ICONE if nome[0] == 'i' else ESCALA
    p = p.resize((max(1, round(p.width * e)), max(1, round(p.height * e))), Image.LANCZOS)
    pecas.append((nome, p, ax * e, bx, (x0, y0), e))
pecas.sort(key=lambda t: -t[1].height)
x = y = alt = 0; pos = {}; lugar = []
for nome, p, ax, bx, o, e in pecas:
    if x + p.width + 2 > LARG: x, y, alt = 0, y + alt + 2, 0
    lugar.append((p, x, y)); pos[nome] = [x, y, p.width, p.height, round(ax, 1), o[0] + int(bx[0]), o[1] + int(bx[1])]
    x += p.width + 2; alt = max(alt, p.height)
atlas = Image.new('RGBA', (LARG, y + alt))
for p, x, y in lugar: atlas.paste(p, (x, y))
b = io.BytesIO(); atlas.save(b, 'WEBP', quality=88, alpha_quality=95, method=6)
atlas.save('/tmp/atlas.png') if os.environ.get('VER') else None
with open(f'{RAIZ}/sprites.js', 'w') as s:
    s.write('/* Gerado por ferramentas/gera_sprites.py. Não edite à mão.\n   nome: [x, y, largura, altura, centro, x na folha, y na folha] */\n')
    s.write('const ATLAS_POS = {\n' + ',\n'.join(f'  {json.dumps(k)}: {json.dumps(v)}' for k, v in pos.items()) + '\n};\n')
    s.write(f'const ATLAS_ESCALA = {ESCALA};\nconst ATLAS_IMG = "data:image/webp;base64,{base64.b64encode(b.getvalue()).decode()}";\n')
print(atlas.size, len(b.getvalue()) // 1024, 'KB', len(pos), 'sprites')
