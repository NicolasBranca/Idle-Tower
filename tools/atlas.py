# Arma public/arte/ (monstruos por zona, efectos, sonidos) desde superpowers-asset-packs (CC0).
# Uso: python3 tools/atlas.py <carpeta del pack en el commit e8674a03>   (pillow, numpy y ffmpeg)
import json, os, shutil, subprocess, sys
import numpy as np
from PIL import Image

PACK = sys.argv[1].rstrip('/')
RPG = PACK + '/rpg-battle-system/'
RAIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SAL = os.path.join(RAIZ, 'public', 'arte')

# criatura: (carpeta, ancho, alto, columnas, caminar, golpeado, ataque)
C = {
    'limo': ('slime', 141, 107, 5, range(0, 5), [22], range(5, 10)),
    'murcielago': ('bat', 121, 89, 5, range(0, 5), [17], range(5, 9)),
    'serpiente': ('snake', 147, 94, 5, range(0, 5), [17], range(5, 10)),
    'fantasma': ('ghost', 112, 93, 6, range(0, 6), [26], range(6, 12)),
    'hongo': ('mushroom', 192, 153, 5, range(0, 7), [29], range(8, 20)),
    'dino': ('dino', 154, 118, 5, range(0, 4), [18], range(4, 13)),
    'mimico': ('mimic', 213, 172, 6, range(0, 7), [23], range(7, 11)),
    'reptil': ('reptile', 248, 151, 5, range(0, 5), [13], range(5, 11)),
    'jabali': ('boar', 239, 178, 6, range(0, 7), [20], range(8, 19)),
    'dragon': ('dragon', 258, 209, 5, range(0, 5), [20], range(5, 12)),
    'gigante': ('giant', 385, 318, 8, range(0, 7), [28], range(7, 14)),
    'yeti': ('yeti.png',), 'pulpo': ('octopus.png',),
}

def limpio(im):
    a = np.array(im.convert('RGBA'))
    a[a[..., 3] < 128] = 0
    a[a[..., 3] >= 128, 3] = 255
    return Image.fromarray(a)

# mitad y epx salen de la receta del plan: conservan el contorno
fuente = open(os.path.join(RAIZ, 'docs/referencia/hechizos.py'), encoding='utf-8').read()
exec(fuente[fuente.index('def mitad'):fuente.index('# --- dibujo de efectos')])

def archivo(c, paleta):
    carpeta = RPG + 'monster/' + C[c][0]
    if c in ('yeti', 'pulpo'):
        return carpeta
    hojas = [f for f in os.listdir(carpeta) if f.startswith('sprite-sheet')]
    dos = [f for f in hojas if '-2-' in f]
    return carpeta + '/' + (dos[0] if paleta == 2 else [f for f in hojas if f not in dos][0])

def repartir(seq, n):
    seq = list(seq)
    return seq if len(seq) <= n else [seq[int(i * len(seq) / n)] for i in range(n)]

def cuadros(c, paleta, edad):
    """Devuelve (cuadros recortados, índices por animación, ancla x, ancla y)."""
    hoja = limpio(Image.open(archivo(c, paleta)))
    if c in ('yeti', 'pulpo'):
        anim = {'caminar': [hoja], 'golpe': [hoja], 'ataque': [hoja]}
    else:
        _, w, h, cols, cam, golpe, ata = C[c]
        corta = lambda i: hoja.crop((i % cols * w, i // cols * h, i % cols * w + w, i // cols * h + h))
        chico = edad == 'coloso'
        anim = {'caminar': [corta(i) for i in repartir(cam, 4 if chico else 7)],
                'golpe': [corta(i) for i in golpe],
                'ataque': [corta(i) for i in repartir(ata, 2 if chico else 4)]}
    cajas = [f.getbbox() for v in anim.values() for f in v if f.getbbox()]
    u = (min(b[0] for b in cajas), min(b[1] for b in cajas), max(b[2] for b in cajas), max(b[3] for b in cajas))
    base = [f.getbbox() for f in anim['caminar'] if f.getbbox()]
    cx = (min(b[0] for b in base) + max(b[2] for b in base)) / 2 - u[0]
    cy = (min(b[1] for b in base) + max(b[3] for b in base)) / 2 - u[1]
    pie = max(b[3] for b in base) - u[1]
    cuerpo = (max(b[2] for b in base) - min(b[0] for b in base), max(b[3] for b in base) - min(b[1] for b in base))
    escala = {'cria': (mitad, .5), 'adulto': (lambda i: i, 1), 'coloso': (epx, 2)}[edad]
    lista, indices = [], {}
    for nombre, fs in anim.items():
        indices[nombre] = []
        for f in fs:
            indices[nombre].append(len(lista))
            lista.append(escala[0](f.crop(u)))
    k = escala[1]
    return lista, indices, round(cx * k), round(cy * k), round(pie * k), (round(cuerpo[0] * k), round(cuerpo[1] * k))

def empaquetar(piezas, ancho):
    """Estantes: devuelve posiciones y tamaño final."""
    orden = sorted(range(len(piezas)), key=lambda i: -piezas[i].height)
    pos, x, y, alto = [None] * len(piezas), 0, 0, 0
    for i in orden:
        p = piezas[i]
        if x + p.width > ancho:
            x, y, alto = 0, y + alto, 0
        pos[i] = (x, y)
        x += p.width + 1
        alto = max(alto, p.height + 1)
    return pos, y + alto

zonas = json.load(open(os.path.join(RAIZ, 'src/datos/zonas.json'), encoding='utf-8'))
os.makedirs(SAL + '/monstruos', exist_ok=True)
medidas, cache = {}, {}
for z, zona in enumerate(zonas):
    pedidos = []
    for c, p, edad, _ in zona['monstruos']:
        pedidos.append((c, p, edad))
    edad_jefe = 'coloso' if z >= 6 else 'adulto'
    for c, p in zona['intermedios'] + [zona['jefe']]:
        pedidos.append((c, p, edad_jefe))
    piezas, sprites = [], {}
    for c, p, edad in dict.fromkeys(pedidos):
        clave = f'{c}-{p}-{edad}'
        if clave not in cache:
            cache[clave] = cuadros(c, p, edad)
        lista, ind, ax, ay, pie, cuerpo = cache[clave]
        medidas[clave] = list(cuerpo)
        sprites[clave] = {'cuadros': [len(piezas) + i for i in range(len(lista))], 'anim': ind, 'ax': ax, 'ay': ay, 'pie': pie}
        piezas += lista
    area = sum((p.width + 1) * (p.height + 1) for p in piezas)
    ancho = max(max(p.width for p in piezas) + 1, min(4096, int((area * 1.15) ** .5 + 1)))
    pos, alto = empaquetar(piezas, ancho)
    atlas = Image.new('RGBA', (ancho, alto))
    for p, xy in zip(piezas, pos):
        atlas.paste(p, xy)
    atlas.save(f'{SAL}/monstruos/zona-{z}.png')
    for s in sprites.values():
        s['cuadros'] = [[pos[i][0], pos[i][1], piezas[i].width, piezas[i].height] for i in s['cuadros']]
    json.dump(sprites, open(f'{SAL}/monstruos/zona-{z}.json', 'w'), separators=(',', ':'))
    print('zona', z + 1, atlas.size)
json.dump(medidas, open(os.path.join(RAIZ, 'src/datos/medidas.json'), 'w'), separators=(',', ':'))

# Efectos: tiras horizontales sin medios tonos de transparencia
os.makedirs(SAL + '/fx', exist_ok=True)
for n in ['1', '1-b', '2', '2-b', '3', '4', '4-b', '8', '8-b', '9', '11', '11-b', '13', '14']:
    limpio(Image.open(RPG + f'fx/{n}.png')).save(f'{SAL}/fx/{n}.png')

# Sonidos y música a mp3: anda en cualquier iOS
os.makedirs(SAL + '/sonido', exist_ok=True)
os.makedirs(SAL + '/musica', exist_ok=True)
S, M = RPG + 'sound/', PACK + '/medieval-fantasy/sounds/'
SONIDOS = {'baculo': M + 'woosh-1.wav', 'lanzar': M + 'woosh-2.wav', 'golpe': S + '16.ogg', 'base': S + '7.ogg', 'perfecto': S + '20.ogg',
           'fuego': S + '36.ogg', 'hielo': S + '33.ogg', 'rayo': S + '35.ogg', 'tierra': S + '37.ogg', 'luz': S + '40.ogg', 'sombra': S + '38.ogg',
           'muerte': S + '19.ogg', 'jefe': M + 'victory-1.wav', 'zona': M + 'victory-2.wav', 'pagina': M + 'victory-3.wav',
           'compra': S + '13.ogg', 'boton': S + '14.ogg', 'aviso': S + '39.ogg', 'estrella': S + '3.ogg', 'caida': S + '2.ogg'}
def mp3(origen, destino, kbps, extra=()):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', origen, '-ac', '1', *extra, '-b:a', kbps, destino], check=True)
for n, f in SONIDOS.items():
    mp3(f, f'{SAL}/sonido/{n}.mp3', '64k')
for i, f in enumerate(['medieval-fantasy/music/theme-1', 'rpg-battle-system/music/theme-2', 'rpg-battle-system/music/theme-6', 'medieval-fantasy/music/theme-5', 'rpg-battle-system/music/theme-13', 'rpg-battle-system/music/theme-10']):
    mp3(f'{PACK}/{f}.ogg', f'{SAL}/musica/{i}.mp3', '56k')
shutil.copy(PACK + '/LICENSE.txt', SAL + '/LICENCIA.txt')
