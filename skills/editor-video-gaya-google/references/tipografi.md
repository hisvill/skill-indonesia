# Tipografi dan teks bergerak

## Hierarki
- Gaya minimal ala presentasi produk (terinspirasi Apple, bukan klaim resmi): judul besar putih, teks pendukung lebih kecil dan abu-abu, spasi lega, banyak ruang kosong.
- Teks utama: besar, kontras tinggi, default putih `#FFFFFF` di scene gelap.
- Teks pendukung: jelas lebih kecil dan lebih redup; default abu-abu `#A1A1AA`, `#71717A` untuk informasi tersier selama kontras cukup.
- Teks pendukung singkat. Jaga pemenggalan baris, perataan, spasi, dan area aman. Teks pendukung tidak boleh bersaing dengan judul.
- Warna aksen seperlunya: kuning `#FFDD00` untuk angka atau sorotan, cyan `#35D8FF`, ungu `#9B7BFF`, hijau limau `#B7FF35`. Jangan memakai semua aksen di satu scene.

## Font
- Pakai font yang **sudah terpasang** di lingkungan. Cek dulu (`fc-list | grep -i inter`). Jangan mengunduh font.
- Pilihan utama: **Inter** (teks dan judul) dan **Bebas Neue** (angka besar, judul kapital). Kalau SF Pro Display tersedia secara sah, boleh dipakai.
- Pilihan gratis komersial lain yang umum: Poppins, Montserrat, Roboto, Open Sans, Lato, Oswald, Raleway, Anton, Playfair Display, Nunito, Rubik, Space Grotesk, Plus Jakarta Sans, DM Sans, Outfit, Bangers, Fredoka, Permanent Marker (semua berlisensi OFL, Permanent Marker Apache-2.0).
- Kalau font pilihan tidak ada, pakai cadangan sans-serif tebal yang terpasang (mis. DejaVu Sans Bold atau Liberation Sans Bold) dan beri tahu pengguna.
- Font milik pengguna (mis. font gratis non-komersial) hanya dipakai bila dikirim pengguna, dan ingatkan soal lisensi bila video dimonetisasi.

## Blur ke tajam
Urutan yang disarankan untuk masuk:
1. Mulai dengan blur sedang dan opacity rendah.
2. Fade in sambil blur menurun ke nol.
3. Opsional: skala menetap halus (0,98 ke 1,00).
4. Tahan tajam dan stabil.
5. Fade out; blur ringan saat keluar hanya bila cocok dengan scene.

Pakai gerak ease-in-out yang halus. Hindari pantulan, putaran, dan preset generik yang berlebihan. Waktu setiap animasi teks diselaraskan dengan VO dan aksi scene. Angka-angka adalah titik awal kreatif; sesuaikan setelah preview.

## Blur dan glow harus sinkron
- Blur dan glow punya interval masuk dan keluar yang sama dengan teksnya. Glow tidak muncul sebelum teks dan tidak tertinggal setelah teks hilang.
- Glow halus, warnanya mengikuti aksen teks. Tahan akhir tetap tajam; hindari bloom yang menutupi huruf.
- Catat waktu mulai, durasi blur ke tajam, tahan, dan keluar di storyboard.

## Tanpa caption konvensional di bawah
- Jangan memasang strip subtitle kata-demi-kata di bawah kecuali pengguna memintanya (subtitle atau aksesibilitas).
- Taruh frasa kunci singkat di sekitar komposisi tengah, tidak menutupi subjek atau UI. Pilih ide, nama produk, angka, atau pernyataan penting; jangan menyalin semua kata narasi. Sinkronkan dengan narasi.
- Bila caption penuh diperlukan, ikuti permintaan eksplisit dan pisahkan secara visual dari teks judul.
