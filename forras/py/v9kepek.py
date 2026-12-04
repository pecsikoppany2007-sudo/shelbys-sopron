# v9 képek: hangulatos hero (087), pince-sorozat 16:9, itallap 4:5, fénylayer, szemcse.
# Helyi AI-felskálázás: Real-ESRGAN x4plus (spandrel, CPU). python3 forras/py/v9kepek.py
import numpy as np, cv2, torch
from PIL import Image, ImageOps
from spandrel import ModelLoader
S = '/home/user/sfoto/'; OUT = 'site/img/'
torch.set_num_threads(4)
M = ModelLoader().load_from_file('/home/user/w/RealESRGAN_x4plus.pth').model.eval()

def grade(a, warm=0.0):
    m = a.reshape(-1, 3).mean(0); g = m.mean(); a = a * (1 + .45 * (g / m - 1)); a[..., 0] *= 1 + warm; a[..., 2] *= 1 - warm
    lo, hi = np.percentile(a, .4), np.percentile(a, 99.7); a = np.clip((a - lo) / (hi - lo), 0, 1)
    a = a ** 1.08; a = a + .08 * np.sin(np.pi * a) * (a - .5) * 2
    l = a.mean(2, keepdims=True); return np.clip(l + (a - l) * .95, 0, 1)

def sr(im, L):
    s = min(1, L / max(im.size)); small = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    a = np.asarray(small).astype(np.float32) / 255; H, W = a.shape[:2]; T, P = 256, 16
    o = np.zeros((H * 4, W * 4, 3), np.float32)
    with torch.no_grad():
        for y in range(0, H, T):
            for x in range(0, W, T):
                y0, x0 = max(y - P, 0), max(x - P, 0); y1, x1 = min(y + T + P, H), min(x + T + P, W)
                r = M(torch.from_numpy(a[y0:y1, x0:x1].transpose(2, 0, 1)).unsqueeze(0)).clamp(0, 1)[0].numpy().transpose(1, 2, 0)
                ty, tx = (y - y0) * 4, (x - x0) * 4; h2, w2 = min(T, H - y) * 4, min(T, W - x) * 4
                o[y * 4:y * 4 + h2, x * 4:x * 4 + w2] = r[ty:ty + h2, tx:tx + w2]
    lz = np.asarray(im.resize((W * 4, H * 4), Image.LANCZOS)).astype(np.float32) / 255
    return .82 * o + .18 * lz

def kesz(src, box, L, warm, outs, name, feny=None):
    im = ImageOps.exif_transpose(Image.open(S + src)).convert('RGB')
    if box: im = im.crop(box)
    a = grade(np.asarray(im).astype(np.float32) / 255, warm)
    if L: up = sr(Image.fromarray((a * 255 + .5).astype(np.uint8)), L)
    else: up = cv2.fastNlMeansDenoisingColored((a * 255 + .5).astype(np.uint8)[..., ::-1], None, 3, 4, 7, 21)[..., ::-1].astype(np.float32) / 255
    u = (np.clip(up, 0, 1) * 255).astype(np.float32); bl = cv2.GaussianBlur(u, (0, 0), 1.2)
    big = Image.fromarray(np.clip(u + (u - bl) * .35, 0, 255).astype(np.uint8))
    for W, H in outs:
        if W > big.width: print('  kicsi forrás', name, W, big.width)
        big.resize((W, H), Image.LANCZOS).save(f'{OUT}{name}-{W}.webp', quality=84, method=6)
    if feny:  # csak a csúcsfények fekete alapon, elmosva: ez pislákol screen keveréssel
        W, H = feny; f = np.asarray(big.resize((W, H), Image.LANCZOS)).astype(np.float32) / 255
        lum = f.max(2, keepdims=True); k = np.clip((lum - .62) / .38, 0, 1) ** 1.6
        g = cv2.GaussianBlur(f * k, (0, 0), W / 260) * 1.25 + f * k * .5
        Image.fromarray((np.clip(g, 0, 1) * 255).astype(np.uint8)).save(f'{OUT}{name}-feny-{W}.webp', quality=70, method=6)
    print(name, big.size, flush=True)

# hero: asztal + itallap + genever + kristálypoharak a vörös pult előtt
import sys
kesz('insta/087_p_CqJDcfNsxZS.jpg', (0, 215, 1440, 1025), 1100, 0, [(1400, 788), (2400, 1350), (3200, 1800)], 'hero', (1400, 788))
kesz('insta/087_p_CqJDcfNsxZS.jpg', (215, 0, 1205, 1237), 700, 0, [(900, 1125), (1400, 1750), (2240, 2800)], 'herom', (900, 1125))
# pince
P = [('google-fotok/g083.jpg', (0, 190, 2000, 1315), .02, 'p-pult'), ('google-fotok/g101.jpg', (0, 120, 2000, 1245), 0, 'p-polc'),
     ('google-fotok/g023.jpg', (0, 260, 2000, 1385), 0, 'p-fulke'), ('google-fotok/g046.jpg', (470, 330, 2000, 1191), 0, 'p-gyertya'),
     ('insta/082_p_Cr5ZO5SMSzh.jpg', (0, 150, 1440, 960), 0, 'p-boltiv')]
for src, box, w, n in P: kesz(src, box, 820, w, [(1400, 788), (2400, 1350), (3200, 1800)], n)
# itallap 4:5
I = [('insta/109_p_Ceja_SMICqZ.jpg', None, 'i-gt'), ('google-fotok/g060.jpg', (1040, 300, 2000, 1500), 'i-polc'),
     ('fb-nagy/F201_2048x1366.jpg', (540, 0, 1633, 1366), 'i-koktel'), ('insta/063_p_C4BUJyDM-9B.jpg', None, 'i-narancs')]
for src, box, n in I: kesz(src, box, 400 if n == 'i-polc' else 0, 0, [(900, 1125), (1200, 1500)], n)
# szemcse
r = np.random.default_rng(7).normal(128, 38, (180, 180)); Image.fromarray(np.clip(r, 0, 255).astype(np.uint8), 'L').save(OUT + 'szemcse.png', optimize=True)
