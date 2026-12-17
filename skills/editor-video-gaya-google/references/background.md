# Background (wajib mengikuti video rujukan)

Rujukan gaya: video pembuat skill, "10 AI Agent Coding untuk Pemula" (portrait 1080x1920). Tiga gambar contoh di bawah dibuat dari kode acuan di file ini (tanpa teks, logo, atau karakter). Lihat ketiganya sebelum membuat background:
- `assets/bg-hook-grid-on.jpg` (hook dan intro, grid hidup, varian 1)
- `assets/bg-poin-grid-off.jpg` (scene poin, grid mati, varian 3)
- `assets/bg-video-panjang.jpg` (video panjang 16:9, varian 2, grid hidup)

## Kenapa ini wajib
Pernah terjadi: setelah pindah versi, video baru (16:9 "kenapa banyak format file") memakai background glow polos. Kotak kaca melayang dan grid hilang, jadi tampilannya berubah total dari video rujukan. Standar background adalah **glow + kotak kaca melayang + grid**. Jangan diganti glow polos kecuali pengguna meminta.

## Unsur (hasil ukur dari video rujukan)
| Unsur | Spesifikasi |
|---|---|
| Dasar | hampir hitam `#020308` sampai `#05060B` |
| Glow | dua cahaya radial per varian + vignette tipis (rumus di bawah). Nilai piksel cocok dengan rujukan (biru kanan atas ≈ `#0E2657`, ungu kiri bawah ≈ `#2D1761`) |
| Kotak kaca melayang | squircle miring (±8 sampai 14°), gradien diagonal tembus pandang (alpha 0,45 sampai 0,55), ±280 px pada kanvas 1080, sebagian blur (lingkaran kecil amber/teal blur 6 sampai 9 px). 2 sampai 3 per varian, bergerak pelan (±20 sampai 26 px) dan sedikit berputar |
| Grid | garis 2 px tiap **54 px**, warna `(120,150,255)`, alpha ≈ 0,16, memudar ke tepi, bergeser pelan ke atas (siklus loop 8 detik) |
| Grid hidup / mati | hidup di hook, intro, penutup. Mati di scene poin atau daftar (kotak kaca dan glow tetap ada) |

## Empat varian
| Varian | Glow | Cocok untuk |
|---|---|---|
| 1 | biru kanan atas + ungu kiri bawah | hook, intro |
| 2 | oranye + ungu | poin atau bab hangat |
| 3 | cyan + ungu | poin atau bab teknis |
| 4 | merah + indigo | peringatan, kontras |

Posisi dan warna lengkap ada di `references/background.json`. Variasikan varian antar scene (short) atau antar bab (video panjang). Jangan ganti gaya di tengah video.

## Ukuran kanvas
- Short: 1080x1920. Video panjang: 1920x1080. Unsur sama; ukuran kotak dan jarak grid diskalakan terhadap **sisi pendek** (1080), sedangkan posisi memakai pecahan lebar/tinggi. Radius glow juga terhadap sisi pendek.

## Cara membuat (pilih yang tersedia)
1. **Python dengan numpy, OpenCV, Pillow** (cara utama bila pustaka ada). Kode acuan di bawah sudah diuji berjalan sendiri. Satu frame ±0,3 detik, jadi untuk video buat loop 8 detik (240 frame pada 30 fps, ±70 detik) lalu ulang dengan `ffmpeg -stream_loop -1 -i loop.mp4 -t <detik> -c copy bg.mp4`. Gerak berulang tiap 8 detik sehingga loop mulus.
2. **Hanya FFmpeg** (bila pustaka gambar tidak ada): glow dan grid dari filter `geq` dan `drawgrid`. Kotak kaca membulat tidak bisa dibuat murni dengan FFmpeg; pakai gambar PNG kotak kaca dari langkah 1 atau `drawbox` (sudut tidak membulat) dan beri tahu pengguna. Contoh glow varian 1 (1080x1920, grid mati: hapus bagian `drawgrid`):
```bash
ffmpeg -f lavfi -i "color=c=0x05060B:s=1080x1920:d=1,format=rgb24" \
  -vf "geq=r='clip((r(X,Y)+pow(max(0,1-hypot(X-950,Y-192)/1026),2.2)*0.55*40+pow(max(0,1-hypot(X-108,Y-1766)/972),2.2)*0.5*120)*(1-0.3*pow(hypot(X-540,Y-960)/hypot(540,960),2)),0,255)':g='clip((g(X,Y)+pow(max(0,1-hypot(X-950,Y-192)/1026),2.2)*0.55*110+pow(max(0,1-hypot(X-108,Y-1766)/972),2.2)*0.5*60)*(1-0.3*pow(hypot(X-540,Y-960)/hypot(540,960),2)),0,255)':b='clip((b(X,Y)+pow(max(0,1-hypot(X-950,Y-192)/1026),2.2)*0.55*255+pow(max(0,1-hypot(X-108,Y-1766)/972),2.2)*0.5*255)*(1-0.3*pow(hypot(X-540,Y-960)/hypot(540,960),2)),0,255)',drawgrid=w=54:h=54:t=2:c=0x7896FF@0.16" -frames:v 1 bg1.png
```
   Untuk varian lain atau 1920x1080, ganti pusat dan radius glow dengan nilai di `background.json` (pusat = pecahan x lebar dan tinggi, radius = r x 1080).
3. **SVG atau HTML** yang dirender browser, bila tersedia: radial-gradient untuk glow, `div` ber-`border-radius` dan `backdrop-filter` untuk kotak kaca, `background-image` garis untuk grid, `@keyframes` untuk gerak.

## Kode acuan (Python)
Dipakai sebagai spesifikasi yang bisa dijalankan. `make_bg_scene(n, t)` mengembalikan satu frame RGB (n = varian 1 sampai 4, t = detik).

```python
import math
import numpy as np, cv2
from PIL import Image, ImageDraw

W, H = 1080, 1920            # short 9:16. Video panjang 16:9: W, H = 1920, 1080

def make_bg(n):  # glow polos (dasar), dipakai oleh make_bg_scene
    base = np.array([5, 6, 11], np.float32)
    # (cx, cy, radius, color, strength) per varian
    spec = {
        1: [(0.88, 0.10, 0.95, (40, 110, 255), 0.55), (0.10, 0.92, 0.90, (120, 60, 255), 0.50)],
        2: [(0.12, 0.88, 0.95, (255, 150, 40), 0.40), (0.90, 0.12, 0.90, (130, 70, 255), 0.50)],
        3: [(0.90, 0.90, 0.95, (30, 190, 255), 0.45), (0.10, 0.10, 0.90, (110, 60, 255), 0.50)],
        4: [(0.10, 0.10, 0.95, (255, 90, 90), 0.38), (0.90, 0.90, 0.90, (90, 80, 255), 0.50)],
    }[n]
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    img = np.ones((H, W, 3), np.float32) * base
    for cx, cy, r, col, k in spec:
        d = np.hypot(xx - cx * W, yy - cy * H) / (r * min(W, H))
        g = np.clip(1 - d, 0, 1) ** 2.2 * k
        img += g[..., None] * np.array(col, np.float32)
    # lembut vignette
    v = np.hypot(xx - W / 2, yy - H / 2) / math.hypot(W / 2, H / 2)
    img *= (1 - 0.30 * v ** 2)[..., None]
    return np.clip(img, 0, 255).astype(np.uint8)


# ==========================================================================================
# v1.7 — BACKGROUND MENGIKUTI VIDEO RUJUKAN ("10 AI Agent Coding untuk Pemula")
# Bukan glow polos: glow 2 warna (make_bg) + KOTAK KACA MELAYANG (miring, tembus pandang, sebagian blur)
# + GRID tipis 54 px yang bergeser pelan. Hook/intro: grid ON. Scene daftar/poin: grid boleh OFF.
# Gerak berulang tiap LOOP detik (default 8 s) sehingga bisa di-loop mulus.
# Ubah isi SQUARES / parameter di make_bg_scene untuk ganti warna, ukuran, posisi.
# ==========================================================================================
LOOP = 8.0                      # detik per siklus gerak (loop mulus)
_SC = min(W, H) / 1080.0        # skala ukuran: portrait dan landscape sama-sama relatif ke sisi pendek


def make_grid(step=54, alpha=0.10, color=(120, 150, 255), offset_y=0.0, fade=0.55):
    """Grid tipis. Return RGBA uint8 (H, W, 4). offset_y menggeser grid ke atas/bawah."""
    yy, xx = np.mgrid[0:H, 0:W]
    ly = (yy + offset_y) % step
    lx = xx % step
    line = ((lx < 2) | (ly < 2)).astype(np.float32)
    a = line * alpha
    if fade:
        v = np.hypot(xx - W / 2, yy - H / 2) / math.hypot(W / 2, H / 2)
        a = a * (1 - fade * v ** 2)
    out = np.zeros((H, W, 4), np.uint8)
    out[..., :3] = color
    out[..., 3] = np.clip(a * 255, 0, 255).astype(np.uint8)
    return out


_sq_cache = {}
def make_glass_square(size=290, c1=(40, 110, 230), c2=(110, 70, 210), alpha=0.55, radius=0.27, blur=0.0):
    """Kotak kaca (squircle) gradien diagonal c1->c2, tembus pandang. radius 0.5 = lingkaran. Return RGBA float."""
    key = (int(size), c1, c2, alpha, radius, blur)
    if key in _sq_cache:
        return _sq_cache[key]
    S = int(size); pad = int(S * 0.45) + 8; N = S + 2 * pad; ss = 3
    m = Image.new('L', (N * ss, N * ss), 0)
    ImageDraw.Draw(m).rounded_rectangle([pad * ss, pad * ss, (pad + S) * ss, (pad + S) * ss], radius=int(S * radius * ss), fill=255)
    m = np.asarray(m.resize((N, N), Image.LANCZOS)).astype(np.float32) / 255.0
    yy, xx = np.mgrid[0:N, 0:N].astype(np.float32)
    g = np.clip(((xx - pad) + (yy - pad)) / (2.0 * S), 0, 1)[..., None]
    col = np.array(c1, np.float32) * (1 - g) + np.array(c2, np.float32) * g
    hl = np.clip(1 - np.hypot(xx - pad - S * 0.30, yy - pad - S * 0.25) / (S * 0.8), 0, 1)[..., None]
    col = np.clip(col + 28 * hl, 0, 255)
    a = m * alpha
    if blur > 0:
        k = int(blur) * 2 + 1
        a = cv2.GaussianBlur(a, (k, k), blur)
        col = cv2.GaussianBlur(col, (k, k), blur)
    out = np.concatenate([col, a[..., None]], axis=2)
    _sq_cache[key] = out
    return out


def _rot(sprite, angle):
    h, w = sprite.shape[:2]
    M = cv2.getRotationMatrix2D((w / 2, h / 2), angle, 1.0)
    return cv2.warpAffine(sprite, M, (w, h), flags=cv2.INTER_LINEAR, borderValue=(0, 0, 0, 0))


def _over(img, sprite, cx, cy):
    """Alpha-composite sprite RGBA(float) ke img RGB(float) di tengah (cx, cy)."""
    h, w = sprite.shape[:2]
    x0, y0 = int(round(cx - w / 2)), int(round(cy - h / 2))
    xa, ya, xb, yb = max(x0, 0), max(y0, 0), min(x0 + w, W), min(y0 + h, H)
    if xa >= xb or ya >= yb:
        return
    sp = sprite[ya - y0:yb - y0, xa - x0:xb - x0]
    a = sp[..., 3:4]
    img[ya:yb, xa:xb] = img[ya:yb, xa:xb] * (1 - a) + sp[..., :3] * a


# (fx, fy, ukuran px @1080, sudut, warna1, warna2, alpha, blur, radius, amplitudo gerak px, putaran/LOOP, fase)
SQUARES = {
    1: [(0.80, 0.17, 280, 8,   (45, 140, 195), (110, 125, 235), 0.55, 0, 0.27, 26, 1, 0.00),
        (0.157, 0.875, 200, 0, (210, 150, 60), (190, 120, 50), 0.45, 8, 0.50, 20, 1, 0.35)],
    2: [(0.06, 0.62, 300, -9,  (215, 150, 50), (190, 110, 60), 0.50, 5, 0.27, 24, 1, 0.10),
        (0.88, 0.10, 260, 14,  (130, 80, 235), (80, 70, 215), 0.50, 0, 0.27, 24, 1, 0.55),
        (0.92, 0.70, 170, 0,   (40, 170, 200), (50, 120, 190), 0.45, 9, 0.50, 18, 1, 0.80)],
    3: [(0.05, 0.46, 300, -12, (60, 120, 230), (100, 90, 210), 0.50, 2, 0.27, 24, 1, 0.20),
        (0.92, 0.55, 200, 0,   (40, 175, 205), (50, 120, 190), 0.45, 9, 0.50, 20, 1, 0.65),
        (0.16, 0.10, 250, 9,   (125, 75, 235), (80, 70, 215), 0.45, 0, 0.27, 22, 1, 0.40)],
    4: [(0.10, 0.10, 280, -10, (230, 100, 100), (150, 70, 175), 0.45, 0, 0.27, 24, 1, 0.00),
        (0.90, 0.88, 300, 12,  (100, 90, 235), (70, 80, 210), 0.50, 2, 0.27, 24, 1, 0.50),
        (0.08, 0.72, 150, 0,   (210, 150, 60), (190, 120, 50), 0.50, 8, 0.50, 18, 1, 0.75)],
}


def make_bg_scene(n=1, t=0.0, grid=True, squares=True, grid_alpha=0.16, grid_cycles=2):
    """BACKGROUND UTAMA (ikuti video rujukan). n = 1..4, t = detik (animasi). Return RGB uint8 (H, W, 3)."""
    img = make_bg(n).astype(np.float32)
    if squares:
        for fx, fy, size, ang, c1, c2, al, bl, rad, amp, cyc, ph in SQUARES[n]:
            sp = make_glass_square(size * _SC, c1, c2, al, rad, bl * _SC)
            u = 2 * math.pi * (cyc * (t / LOOP) + ph)
            sp = _rot(sp, ang + 4 * math.sin(u))
            _over(img, sp, fx * W + amp * _SC * math.sin(u), fy * H + amp * _SC * math.cos(u))
    img = np.clip(img, 0, 255)
    if grid:
        step = 54
        gl = make_grid(step=step, alpha=grid_alpha, offset_y=-(grid_cycles * step) * (t / LOOP))
        a = gl[..., 3:4].astype(np.float32) / 255.0
        img = img * (1 - a) + gl[..., :3].astype(np.float32) * a
    return np.clip(img, 0, 255).astype(np.uint8)


```

Contoh pemakaian: `Image.fromarray(make_bg_scene(1, 0.0)).save("bg1.png")`. Untuk scene poin: `make_bg_scene(2, t, grid=False)`.

## Aturan
1. Selalu pakai background lengkap (glow + kotak kaca + grid), bukan glow polos.
2. Bandingkan hasil dengan tiga gambar contoh di `assets/` sebelum render penuh.
3. Grid dan kotak kaca harus halus dan tidak bersaing dengan teks, kartu, maskot, atau UI produk.
