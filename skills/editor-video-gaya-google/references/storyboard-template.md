# Storyboard video

## Ringkasan proyek
- Judul kerja:
- Platform tujuan:
- Format dan resolusi: video panjang 16:9 1920x1080 / short 9:16 1080x1920
- Durasi target:
- Sumber VO / script:
- Musik dan SFX:

## Arah kreatif
- Konsep satu kalimat:
- Hierarki visual:
- Font utama dan cadangan (cek yang terpasang):
- Warna teks utama / pendukung: putih `#FFFFFF` / abu-abu `#A1A1AA`
- Background: varian 1 sampai 4, grid hidup atau mati per bagian
- Prinsip gerak:
- Yang harus tetap asli (UI, logo, klaim, layar produk):

## Storyboard bertimecode

| # | Waktu | VO / frasa kunci (bukan caption penuh) | Teks utama | Teks pendukung | Visual / komposisi | Bg (1-4) + grid | Ekspresi karakter (bila dipakai) | Waktu blur / fade / glow | Gerak / easing | Transisi + SFX | Catatan FFmpeg |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 01 | 00:00 sampai 00:04 | | | | | 1, grid hidup | tidak ada | | | | |

Video panjang: kelompokkan baris per **bab** dan beri satu baris "title card bab" di awal tiap bab.

## Daftar bahan
- [ ] Footage / rekaman layar asli
- [ ] Voice over
- [ ] Musik dan SFX
- [ ] Logo / tanda produk
- [ ] Font / aset judul
- [ ] Video rujukan
- [ ] Ekspresi karakter yang dipilih (dari gambar pengguna, bila dipakai)
- [ ] Ikon dan elemen visual pendukung

## Spesifikasi render
- Wadah: mp4
- Codec video / kualitas: H.264 (libx264), crf 18, yuv420p
- Codec audio: AAC
- Frame rate: 30
- File keluaran: `output/<judul>_<rasio>_<resolusi>.mp4`

## Tinjauan preview
- [ ] Teks ringkas, tidak ada strip caption di bawah
- [ ] Teks utama lebih besar dari teks pendukung
- [ ] Teks pendukung abu-abu dan terbaca
- [ ] Blur, fade, glow sejajar dengan waktu teks
- [ ] Teks tajam saat ditahan
- [ ] Grid bergeser pelan ke atas (bila dipakai)
- [ ] Ekspresi maskot cocok dengan narasi, tepi bersih
- [ ] Logo dan ikon relevan dan asli
- [ ] Komposisi dan area aman
- [ ] Audio sinkron dan levelnya pas
- [ ] Tidak ada frame hitam atau beku yang tidak disengaja
- [ ] Durasi, dimensi, frame rate, dan stream benar (`ffprobe`)
