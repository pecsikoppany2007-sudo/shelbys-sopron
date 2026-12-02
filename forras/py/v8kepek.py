# v8 képek: palackok (világító + lekapcsolt, alfával) és a pince fotói egységes, tiszta színkezeléssel.
# python3 forras/py/v8kepek.py   (forrás: /home/user/sfoto)
import glob, json, numpy as np, cv2
from PIL import Image, ImageOps
S = '/home/user/sfoto/'; OUT = 'site/img/'
B = [('F266', 'ginmare'), ('F267', 'botanist'), ('F268', 'bobbys'), ('F269', 'michler'), ('F270', 'tanqueray'), ('F271', 'opihr'), ('F272', 'whitley')]
info = {}
for src, n in B:
    im = Image.open(S + 'kiv/f_' + src + '.png').convert('RGBA')
    a = np.asarray(im).astype(np.float32); rgb, al = a[..., :3], a[..., 3:] / 255
    den = cv2.fastNlMeansDenoisingColored(rgb[..., ::-1].astype(np.uint8), None, 4, 6, 7, 21)[..., ::-1].astype(np.float32)
    bl = cv2.GaussianBlur(den, (0, 0), 1.2); lit = np.clip(den + (den - bl) * .45, 0, 255)
    lum = lit.mean(2); m = (al[..., 0] > .5) & (lum > np.percentile(lum[al[..., 0] > .5], 85))
    col = lit[m].mean(0); col = col / col.max() * 255
    g = lit.mean(2, keepdims=True)
    dark = np.clip((lit * .3 + g * .7) * .16 + 5, 0, 255)
    for h in (560, 1100):
        w = round(im.width * h / im.height)
        for tag, arr in (('be', lit),):
            o = Image.fromarray(np.dstack([arr, al * 255]).astype(np.uint8), 'RGBA').resize((w, h), Image.LANCZOS)
            o.save(f'{OUT}palack-{n}-{tag}-{h}.webp', quality=86 if tag == 'be' else 70, method=6)
    info[n] = {'ar': round(im.width / im.height, 4), 'szin': '#%02x%02x%02x' % tuple(int(c) for c in col)}
json.dump(info, open('forras/palackok.json', 'w'), indent=1)

def grade(im, warm=0.0):
    a = np.asarray(im).astype(np.float32) / 255
    # félig semlegesített fehéregyensúly: a gyertyafény meleg marad, de nem narancs
    m = a.reshape(-1, 3).mean(0); g = m.mean(); a = a * (1 + .45 * (g / m - 1)); a[..., 0] *= 1 + warm; a[..., 2] *= 1 - warm
    lo, hi = np.percentile(a, .4), np.percentile(a, 99.6); a = np.clip((a - lo) / (hi - lo), 0, 1)
    a = a ** 1.06; a = a + .07 * np.sin(np.pi * a) * (a - .5) * 2   # finom S-görbe
    l = a.mean(2, keepdims=True); a = l + (a - l) * .92
    u = (np.clip(a, 0, 1) * 255).astype(np.uint8)
    u = cv2.fastNlMeansDenoisingColored(u[..., ::-1], None, 3, 4, 7, 21)[..., ::-1]
    f = u.astype(np.float32); bl = cv2.GaussianBlur(f, (0, 0), 1.0)
    return Image.fromarray(np.clip(f + (f - bl) * .5, 0, 255).astype(np.uint8))

P = {'pult': ('google-fotok/g083.jpg', None, .02), 'fulke': ('google-fotok/g023.jpg', None, 0), 'asztalok': ('google-fotok/g043.jpg', None, .02),
     'koktel': ('fb-nagy/F201_2048x1366.jpg', None, 0), 'ajto': ('google-fotok/g031.jpg', None, 0), 'amuerte': ('google-fotok/g027.jpg', None, 0)}
for n, (f, crop, w) in P.items():
    im = ImageOps.exif_transpose(Image.open(S + f)).convert('RGB')
    if crop: im = im.crop(crop)
    im = grade(im, w)
    for W in ((800, 1100) if n == 'ajto' else (800, 1600)):
        if W > im.width: W = im.width
        r = im.resize((W, round(im.height * W / im.width)), Image.LANCZOS)
        r.save(f'{OUT}{n}-{W}.webp', quality=84, method=6)
    print(n, im.size)
print(json.dumps(info))
