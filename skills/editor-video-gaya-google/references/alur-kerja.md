# Alur kerja lengkap

Urutan di `SKILL.md` (Tahap A sampai D) adalah aturan utama. Berikut detail per tahap.

## Tahap A, intake
- Tanya format dulu (video panjang 16:9 atau short 9:16), lalu topik dan durasi. Jangan membuat apa pun sebelum dijawab.
- Hanya tanyakan hal yang menghambat. Kalau pengguna sudah menyebut jawabannya, konfirmasi satu kalimat.

## Tahap B, script (lihat `script.md`)
Hasilnya satu file `.txt` di `/mnt/user-data/outputs/` bernama `script_<judul-singkat>.txt`, memakai `references/script-template.txt`.

## Tahap C, storyboard final dari VO asli
1. Cek durasi dan stream VO:
```bash
ffprobe -v error -show_entries format=duration:stream=codec_name,sample_rate,channels -of default=nw=1 vo.mp3
```
2. Transkrip VO bila alat transkripsi sudah tersedia di lingkungan. Kalau tidak ada, jangan mengarang: pakai script dan durasi total, lalu minta pengguna memberi tanda waktu bagian penting.
3. Buat storyboard bertimecode (`references/storyboard-template.md`). Tiap baris punya tujuan: hook, konteks, bukti/demo, penjelasan, hasil, atau ajakan.
4. Untuk video produk, utamakan rekaman layar asli. Motion graphic membingkai dan memperjelas UI nyata, bukan menggantinya dengan UI karangan.
5. Laporkan bahan yang masih kurang sebelum membuat video.

Bila pengguna mengirim video rujukan atau footage, periksa dulu:
```bash
ffprobe -v error -show_entries stream=codec_type,codec_name,width,height,r_frame_rate,duration -of csv=p=0 video.mp4
ffmpeg -v error -y -i video.mp4 -vf "fps=1/10,scale=320:-1,tile=6x4" -frames:v 1 contact_sheet.jpg
```
Lihat contact sheet dan beberapa frame di sekitar transisi penting. Bedakan pengamatan dari tafsiran; tulis ketidakpastian soal font, warna, dan kurva easing.

## Tahap D, rencana edit dan FFmpeg
Pilih implementasi paling sederhana yang andal:
- potong dan gabung: `-ss`, `-to`/`-t`, concat demuxer atau filter graph
- skala, crop, pad: `scale`, `crop`, `pad`, `setsar`
- teks: `drawtext` setelah cek font dan escaping; bila escaping rumit, buat teks sebagai gambar transparan
- fade: `fade`, `afade`, `xfade`, `acrossfade`
- audio: `volume`, `adelay`, `amix`, `atrim`; `loudnorm` hanya bila memang perlu
- warna: `eq`, `curves`, `colorbalance` secukupnya
- blur: `gblur`, atau layer teks yang di-blur terpisah lalu ditempel dengan rampa opacity; sisakan layer tajam untuk tahan akhir
- glow: duplikat teks yang di-blur terpisah, opacity terkontrol, interval waktu sama dengan teks
- grid: overlay transparan yang bergeser vertikal (lihat `background.md`)
- maskot: PNG transparan dengan posisi, skala, alpha berbasis waktu

Sebelum perintah: cek versi FFmpeg dan filter yang ada (`ffmpeg -filters`), pastikan path, rasio, fps, kebijakan audio, pilih codec dan kualitas, dan jangan menimpa file.

## Preview, validasi, serah
Render preview 5 sampai 15 detik atau satu scene lengkap dulu. Periksa waktu teks, kesejajaran blur dan glow, tepi maskot, ekspresi, gerak grid, area aman, sinkron audio, frame hitam atau beku, dimensi, fps, dan stream. Lihat frame hasil dan jalankan `ffprobe`. Jangan klaim berhasil tanpa verifikasi. Tinjauan lengkap ada di bagian akhir `references/storyboard-template.md`.

## Keamanan FFmpeg
- Jaga file asli. Jangan pakai `-y` terhadap media sumber atau hasil akhir yang sudah ada tanpa izin.
- Nama keluaran: `output/preview_v01.mp4`, `output/final_v01.mp4`.
- Pakai H.264 (libx264), AAC, `yuv420p` agar kompatibel luas.
- Atur frame rate hanya bila perlu; beri tahu bila ada konversi VFR.
- Jaga sinkron audio; jangan menormalkan atau mengompres secara buta.
- Cek path font dan escaping `drawtext`.
- `-shortest` hanya bila memang dimaksudkan.
- Jelaskan keputusan crop, pad, dan reframe; jangan memotong UI atau subjek penting tanpa memeriksa.
- Satu perintah dibatasi sekitar 300 detik di lingkungan sandbox: jalankan di foreground, pecah pekerjaan panjang jadi langkah-langkah (render per bab lalu gabung dengan concat).
