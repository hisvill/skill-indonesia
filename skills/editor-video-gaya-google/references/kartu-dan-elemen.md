# Kartu, panel, chip, dan elemen kaca

Semua elemen memakai gaya **kaca gelap**: isi tembus pandang, border tipis, highlight lembut di sisi atas. Pakai Python (Pillow, OpenCV) bila ada, atau CSS/SVG lewat browser. Ukuran di bawah untuk kanvas 1080 sisi pendek; kalikan dengan skala bila memakai 1920x1080 atau ingin kartu lebih besar.

## Kartu utama
| Properti | Nilai |
|---|---|
| Ukuran dasar | 815 x 220 px, bisa diperbesar dengan faktor `scale` |
| Sudut | radius 44 px (x scale) |
| Border | 3 px (x scale), gradient kiri ke kanan `#35D8FF` ke `#9B7BFF` |
| Isi | gradient kiri ke kanan `#12182E` ke `#1E143A` + highlight lembut di sisi atas (+22 kecerahan, memudar ke bawah) |
| Judul | Inter Bold 72 px, putih `#FFFFFF`, di tengah |
| Teks kecil | Inter Regular 34 px, abu-abu `#A1A1AA`, jarak 26 px di bawah judul |
| Logo (opsional) | tinggi 60% tinggi kartu, di kiri judul, jarak 30 px |

Perbesar kartu dengan `scale` (mis. 1,25 atau 1,6), ganti judul dan teks kecil sesuai isi. Judul angka besar boleh memakai Bebas Neue.

CSS setara:
```css
.kartu{width:815px;height:220px;border-radius:44px;border:3px solid transparent;
  background:linear-gradient(90deg,#12182E,#1E143A) padding-box,
             linear-gradient(90deg,#35D8FF,#9B7BFF) border-box;
  display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff}
.kartu .judul{font:700 72px Inter,sans-serif}
.kartu .kecil{font:400 34px Inter,sans-serif;color:#A1A1AA;margin-top:26px}
```

## Elemen lain
| Elemen | Spesifikasi |
|---|---|
| Panel kaca | radius 28, isi putih alpha 22/255 (bisa memudar ke bawah), border putih alpha 60/255 tebal 2 px |
| Panel berlogo | radius 30; logo di kiri (tinggi ±52% panel), judul Inter Bold 52 px putih, teks kecil Inter 30 px abu-abu; label opsional (pill kuning) di kanan atas |
| Chip / pill | tinggi ≈ 2,1 x ukuran font (font 34 px), radius penuh, padding kiri-kanan 38 px, isi putih alpha 24/255, border putih alpha 70/255; chip kategori kecil huruf kapital di atas angka |
| Chip aksen | isi kuning `(255,221,0)` alpha 30/255, border kuning alpha 120/255, teks kuning |
| Node (kotak alur) | radius 34, border putih alpha 80/255; versi aksen: border kuning `(255,221,0)` alpha 170/255; teks Inter Bold 40 px, teks kecil 28 px |
| Orb / kotak kaca kecil | squircle radius 0,32 x ukuran, gradien diagonal dua warna, alpha ±0,55 |
| Ubin ikon | ubin terang `#F0EEE9`, radius 0,24 x ukuran, ikon di dalam 74% ukuran. Dipakai untuk ikon berwarna gelap atau bergaris hitam agar kontras |
| Angka besar | Bebas Neue, kuning `#FFDD00`, ukuran 180 sampai 260 px; glow = salinan teks yang di-blur (radius ±12 px) opacity ±0,6 di belakang teks tajam |

## Pola dari video rujukan (daftar peringkat)
Satu scene per item: chip kategori kecil di atas, angka besar kuning, logo atau ikon di tengah (pada ubin terang bila perlu), kartu kaca dengan nama dan teks kecil di bawah, chip kuning kecil sebagai sorotan (mis. "Tanpa install"). Background varian 2 sampai 4, grid mati.

## Aturan
- Satu elemen, satu tugas. Jangan menumpuk kartu di atas teks lain.
- Teks di kartu singkat; teks utama putih, pendukung abu-abu.
- Logo dan ikon harus asli atau dikirim pengguna; jangan menggambar ulang logo merek.
