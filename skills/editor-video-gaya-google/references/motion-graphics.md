# Komponen motion graphic

Daftar komponen yang bisa disusun ulang untuk menjelaskan narasi. Ubah **parameter** (teks, bentuk, warna, ukuran, posisi, durasi), jangan membuat ulang dari nol tiap kali. Pilih komponen yang memperjelas isi VO; teks singkat, jangan menjadikan tiap kalimat sebuah caption.

## Token desain
| Nama | Nilai |
|---|---|
| Dasar gelap | `#080B14` (atau `#05060B` untuk background standar) |
| Navy dalam | `#101A2D` |
| Putih | `#FFFFFF` |
| Abu-abu pendukung | `#A1A1AA` |
| Hijau limau | `#B7FF35` |
| Cyan | `#35D8FF` |
| Ungu | `#9B7BFF` |
| Kuning hangat | `#FFD166` / `#FFDD00` |

Campur palet dengan sengaja; jangan tampilkan semua aksen di setiap scene.

## Komponen
1. **Teks bergerak (kinetic typography).** Parameter: `eyebrow` (label kecil huruf kapital), `kata[]` (kata judul), `pendukung`, `aksen`. Kata muncul bergiliran (jeda 80 sampai 150 ms) dengan blur ke tajam, fade, dan skala halus. Kata kunci diberi warna aksen.
2. **Grafik easing (kurva gerak).** Parameter: `judul`, `keterangan`, `aksen`. Gambar kurva easing dengan titik kontrol berwarna dan glow tipis; titik bergerak mengikuti kurva untuk menunjukkan kecepatan. Kurva umum: ease-in-out `cubic-bezier(0.42,0,0.58,1)`, ease-out `cubic-bezier(0,0,0.58,1)`, ease-in `cubic-bezier(0.42,0,1,1)`.
3. **Bentuk bergerak.** Parameter: `jumlah` (1 sampai 5), `durasi` animasi (±6 detik). Bentuk geometris (orb atau squircle) melayang, berputar pelan, dan berganti bentuk halus sebagai aksen latar atau transisi. Untuk transisi Shape Morph, lihat `transisi.md`.
4. **Elemen infografik.** Parameter: `label`, `nilai` (mis. "76%"), `progres`, `catatan`, `aksen`. Kartu metrik dengan angka besar, bilah progres yang terisi dengan ease-out, node dan garis penghubung untuk diagram alur.
5. **Panel UI melayang.** Parameter: `ikon`, `judul`, `deskripsi`, `tag` (pill), `aksen`. Panel kaca kecil yang melayang halus memperkenalkan satu manfaat produk.
6. **Grid bergeser.** Garis grid tipis yang bergeser pelan ke atas sebagai suasana teknis (lihat `background.md`); jangan dipaksakan di semua scene.

## Cara membuat (pilih yang tersedia)
1. SVG atau HTML dengan animasi CSS, dirender oleh browser tanpa kepala bila tersedia, menjadi urutan PNG transparan atau video, lalu ditempel dengan FFmpeg `overlay`.
2. Python (Pillow, numpy, OpenCV): gambar tiap frame (kode acuan background di `background.md` bisa dijadikan dasar).
3. Hanya FFmpeg: `drawbox`, `drawtext`, `drawgrid`, `geq`, `gblur`, dan `overlay` dengan ekspresi waktu untuk bentuk sederhana.
Bila tidak ada pilihan yang pas, gunakan SVG statis sebagai overlay atau sederhanakan komponennya, dan beri tahu pengguna.

## Aturan
- Gerak hanya bila membantu menjelaskan VO.
- Jaga hierarki: teks pendukung lebih kecil dan abu-abu.
- Render komponen ke gambar atau video transparan dulu, lalu gabungkan dengan FFmpeg; pisahkan layer agar opacity dan kecepatan bisa disetel sendiri.
