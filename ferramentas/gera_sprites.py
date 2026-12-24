"""Recorta as folhas de arte/ e gera sprites.js (objetos e ícones: atlas embutido em data URI + posições).
Uso: python3 ferramentas/gera_sprites.py   (precisa de Pillow e numpy)
Embutir evita que o navegador bloqueie a leitura dos pixels quando o jogo é aberto direto do arquivo.
Os personagens não passam por aqui: são desenhados em bonecos.js."""
import base64, io, json, os
import numpy as np
from PIL import Image
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FOLHAS = {3: '3-kombi', 4: '4-objetos'}
# nome: (folha, x0, y0, x1, y1). Coordenadas na folha de 2000 x 1125.
CORTES = {
 'K.para': (3,135,778,578,1095),
 'o.bola': (4,45,158,198,314), 'o.murcha': (4,215,190,400,320), 'o.volei': (4,425,160,580,314), 'o.isopor': (4,580,148,866,372), 'o.chinelo': (4,866,145,1014,315), 'o.cesta': (4,1026,128,1260,345),
 'o.escanteio': (4,1280,108,1400,346), 'o.banco': (4,1690,72,1972,380), 'o.pastel': (4,48,440,392,852), 'o.torre': (4,436,424,600,836), 'o.caixa': (4,704,518,948,768),
 'o.alambrado': (4,1010,468,1298,832), 'o.muro': (4,1325,466,1632,832), 'o.raio': (4,1655,470,1962,822),
 'i.rep': (4,34,926,172,1066), 'i.aut': (4,190,930,338,1062), 'i.int': (4,354,926,495,1066), 'i.men': (4,515,926,662,1066), 'i.cafe': (4,674,926,838,1066), 'i.caderno': (4,852,926,1002,1066),
 'i.bateria': (4,1014,932,1138,1064), 'i.tenis': (4,1152,932,1322,1066), 'i.oculos': (4,1340,950,1510,1042), 'i.livro': (4,1522,922,1668,1070), 'i.cartoes': (4,1682,932,1822,1058), 'i.celular': (4,1838,918,1966,1072),
}
ESCALA, ICONE, LARG = .72, .55, 1800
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
    a = np.array(folhas[f].crop((x0, y0, x1, y1)))
    a[a[..., 3] < 24] = 0
    if nome == 'o.muro': a = troca_varal(a, x0, y0)
    if nome == 'o.torre': a[(a[..., 3] < 235)] = 0          # tira o facho: a luz é do jogo
    a = limpa(a, nome); ys, xs = np.nonzero(a[..., 3] > 60)
    p = Image.fromarray(a).crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1))
    al = np.array(p)[..., 3] > 128; ax = float(np.nonzero(al)[1].mean())   # centro de massa = ponto de apoio
    e = ICONE if nome[0] == 'i' else ESCALA
    pecas.append((nome, p.resize((max(1, round(p.width * e)), max(1, round(p.height * e))), Image.LANCZOS), ax * e))
pecas.sort(key=lambda t: -t[1].height)
x = y = alt = 0; pos = {}; lugar = []
for nome, p, ax in pecas:
    if x + p.width + 2 > LARG: x, y, alt = 0, y + alt + 2, 0
    lugar.append((p, x, y)); pos[nome] = [x, y, p.width, p.height, round(ax, 1)]
    x += p.width + 2; alt = max(alt, p.height)
atlas = Image.new('RGBA', (LARG, y + alt))
for p, x, y in lugar: atlas.paste(p, (x, y))
b = io.BytesIO(); atlas.save(b, 'WEBP', quality=88, alpha_quality=95, method=6)
with open(f'{RAIZ}/sprites.js', 'w') as s:
    s.write('/* Gerado por ferramentas/gera_sprites.py. Não edite à mão.\n   nome: [x, y, largura, altura, centro] */\n')
    s.write('const ATLAS_POS = {\n' + ',\n'.join(f'  {json.dumps(k)}: {json.dumps(v)}' for k, v in pos.items()) + '\n};\n')
    s.write(f'const ATLAS_ESCALA = {ESCALA};\nconst ATLAS_IMG = "data:image/webp;base64,{base64.b64encode(b.getvalue()).decode()}";\n')
print(atlas.size, len(b.getvalue()) // 1024, 'KB', len(pos), 'sprites')
