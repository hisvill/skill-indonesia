# Video panjang (16:9) dan short (9:16)

Aset yang dipakai sama untuk dua format (background, kartu, font, transisi, SFX, karakter maskot bila dipakai). Yang berbeda hanya kanvas, tata letak, dan ritme. Format ditentukan pengguna di Tahap A dan dikunci untuk seluruh proyek.

## Video panjang: landscape 1920x1080
- **Keluaran:** 1920x1080, 30 fps, H.264 `yuv420p` + AAC. Bila render terlalu berat, turun ke 1280x720 dan skalakan semua ukuran proporsional; beri tahu pengguna.
- **Background dan kartu:** kanvas 1920x1080 dengan unsur yang sama (lihat `background.md`). Kartu pada skala 1,0 sampai 1,6 biasanya pas di lebar 1920.
- **Tata letak:** margin aman 96 px. Komposisi dua kolom (teks kiri ±40%, visual atau kartu kanan ±60%) atau tengah. Jangan taruh teks kecil di pojok.
- **Ukuran teks (acuan):** judul 96 sampai 140 px, teks pendukung 40 sampai 56 px (minimal 36 px), angka atau aksen 120 sampai 200 px. Aturan hierarki dan tanpa caption bawah tetap berlaku.
- **Struktur:** hook 15 sampai 30 detik, intro singkat, beberapa **bab** (tiap bab punya title card dan nomor), lalu ringkasan atau penutup. Scene 4 sampai 10 detik, ubah ritme visual tiap 20 sampai 40 detik (kartu, grafik, bukti UI, zoom). Jangan memaksakan potongan 1 sampai 2 detik ala short.
- **Background:** variasikan varian 1 sampai 4 per bab, bukan per kalimat.
- **Transisi:** pakai 10 preset bergantian. Transisi besar (Zoom Through, Shape Morph, Clock Wipe) untuk pergantian bab; Crossfade, Push, Wipe di dalam bab.
- **SFX dan musik:** lebih jarang daripada short; hanya di transisi bab dan elemen penting. Musik latar di bawah VO.
- **Render:** bagi per bab karena satu perintah dibatasi 300 detik; render tiap segmen di foreground, gabung dengan concat, lalu `ffprobe` untuk cek durasi dan sinkron dengan VO. Preview 10 sampai 15 detik per tipe scene sebelum render penuh.
- **Nama keluaran:** `output/<judul>_16x9_1920x1080.mp4`.

## Short: portrait 1080x1920
- **Keluaran:** 1080x1920, 30 fps, H.264 `yuv420p` + AAC, umumnya ≤ 60 sampai 90 detik.
- **Area aman (perkiraan, beda tiap platform):** sisakan ±250 px di atas dan ±400 px di bawah dari tampilan aplikasi; teks utama di tengah.
- **Ritme:** hook dalam 3 detik pertama, scene 1 sampai 3 detik, satu ide per beat, teks besar, SFX lebih padat (pop atau whoosh tiap pergantian beat).
- **Nama keluaran:** `output/<judul>_9x16_1080x1920.mp4`.

## Struktur script menurut format
- Short 90 detik: hook 25, intro 5, pembahasan 60 (lihat `script.md`).
- Video panjang: hook 15 sampai 30, intro 5 sampai 10, bab-bab, penutup.
