# Rujukan gaya

Catatan ini berdasarkan pengamatan frame dan metadata video rujukan pengguna. Ini panduan praktis, bukan klaim bahwa setiap frame atau setelan produksi sudah direkayasa balik. Font persis, warna hex persis, kurva easing, dan plugin transisi tidak bisa dipastikan dari sampel frame; perlakukan nilai sebagai perkiraan desain.

## A. Rujukan utama: "Everything New in Google AI Studio" (16:9, ±68 detik)
- Latar hitam atau hampir hitam dengan banyak ruang kosong; tipografi sans-serif putih yang bersih; kata atau frasa pendek yang besar sebagai ketukan judul.
- Identitas produk muncul sebagai logo atau judul yang tenang di atas hitam. UI produk menjadi pahlawan (permukaan prompt gelap, tombol aksi biru bercahaya, antarmuka ponsel).
- Warna dipakai selektif (biru/cyan di UI, aksen gradien sesekali), bukan latar warna-warni terus-menerus.
- Ritme: ketukan judul bersih, detail UI makro, lalu demo produk lengkap.
- Rekreasi: hitam sebagai panggung default, warna untuk aksi atau aksen; gerak skala/opacity/posisi yang halus dengan ease-in-out; glow lembut hanya di sekitar aksi fokus; judul pendek; tunjukkan interaksi (kursor, aksi, hasil, tahan sebentar).

## B. Rujukan pendukung: video alternatif gratis di GitHub (9:16, ±56 detik)
- Latar terang; presenter 3D/chibi di bagian bawah dengan robot pendamping; strip logo aplikasi di atas, kartu produk di tengah, label Indonesia singkat. Komposisi vertikal untuk layar ponsel.
- Rekreasi: grid potret yang stabil (strip identitas atas, kartu tengah, zona presenter bawah); presenter dengan skala dan posisi konsisten; entri kartu sederhana dengan tahan yang cukup untuk dibaca. Ini preset terang yang berbeda, jangan otomatis diubah jadi preset gelap.

## C. Rujukan pendukung: sinkronisasi GitHub (4:5, ±45 detik)
- Latar gelap untuk beberapa ketukan merek dan fitur; logo dan judul terisolasi; tampilan antarmuka nyata di bagian lain; satu panel gradien multiwarna sebagai ketukan visual; kartu satu kata (mis. "Publish") sebagai transisi atau judul.
- Rekreasi: interstisial merek gelap, bukti UI nyata, judul fitur ringkas, hasil atau manfaat. Gradien adalah aksen sengaja, bukan alasan memberi gradien di semua shot. Pertahankan 4:5 bila tujuannya feed.

## D. Rujukan background dan daftar peringkat: "10 AI Agent Coding untuk Pemula" (9:16, ±139 detik)
Ini **rujukan background standar** (lihat `background.md` dan `assets/`).
- Hook dan intro: background glow dua warna + kotak kaca melayang + grid; judul besar putih dengan kata kunci cyan atau kuning; karakter maskot di bawah dengan ekspresi sesuai narasi (bila pengguna memakai karakter).
- Scene daftar: satu item per scene dengan chip kategori kecil, angka besar kuning (Bebas Neue) dengan glow, logo di tengah, kartu kaca dengan nama dan teks kecil, chip kuning sebagai sorotan. Grid mati, kotak kaca dan glow tetap ada, varian background berganti.
- Maskot muncul hanya di beberapa momen.

## Aturan gabungan
1. Kejelasan produk lebih penting daripada dekorasi.
2. Gaya gelap Google adalah default hanya bila pengguna memilih rujukan utama.
3. Tiap animasi harus memperjelas hierarki, mengungkap fitur, atau mengarahkan perhatian.
4. Lebih sedikit transisi tapi lebih baik. Utamakan potongan bersih, fade, gerak skala yang tertahan, dan sorotan cahaya yang punya tujuan.
5. Pakai footage dan screenshot asli. Jangan memalsukan keadaan UI lalu menyebutnya nyata.
6. Sesuaikan rasio dengan brief pengiriman, bukan dengan rujukan yang paling mencolok.

## E. Bahasa overlay produksi (arahan kreatif pengguna)
- Tipografi bersih ala presentasi Apple: judul putih besar, frasa pendukung abu-abu lebih kecil, spasi tertahan, ruang negatif lega.
- Teks masuk dari blur lembut dan opacity rendah menjadi tajam; glow sinkron dengan interval teks.
- Hindari caption bawah yang menetap; pakai frasa editorial singkat di tengah.
- Grid kontras rendah boleh bergeser ke atas di belakang scene gelap; matikan bila mengganggu kejelasan produk.
- Pakai ikon kontekstual, logo dari pengguna, UI asli, dan karakter maskot milik pengguna secukupnya (lihat `references/karakter-maskot.md`).
