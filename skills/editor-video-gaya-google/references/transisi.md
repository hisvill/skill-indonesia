# 10 transisi (siap diubah)

Resep FFmpeg yang bisa dipakai ulang. Pilih transisi yang mendukung cerita, lalu sesuaikan **bentuk, teks, warna, arah, durasi, dan easing**. Jangan memasang transisi di setiap pergantian shot, dan jangan mengganti semuanya dengan `xfade` biasa. Kalau satu transisi tidak didukung FFmpeg yang ada, cari implementasi alternatif yang setia pada desain aslinya dan catat sebagai perkiraan.

## Kontrak umum
- Masukan `A.mp4`, `B.mp4`; keluaran `transition-output.mp4`.
- Samakan dulu ukuran frame, frame rate, format piksel, dan layout audio kedua klip.
- Render uji pendek sebelum memproses seluruh proyek.
- `D` = durasi transisi (detik). `O` = offset dari awal klip A. Contoh di bawah memakai 1920x1080, 30 fps, `D=0,8`. Hitung `O = durasi(A) - D` dari durasi klip yang sebenarnya.
- Build FFmpeg berbeda-beda. Cek `ffmpeg -filters` dan `ffmpeg -h filter=xfade`.
- Transisi audio terpisah dari visual; pakai `acrossfade` bila perlu: `[0:a][1:a]acrossfade=d=0.8:c1=tri:c2=tri[a]`.
- Untuk short 9:16, ganti `1920:1080` menjadi `1080:1920`.

### Normalisasi bersama
```bash
ffmpeg -i A.mp4 -i B.mp4 -filter_complex \
"[0:v]scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2,fps=30,format=yuv420p,settb=AVTB,setpts=PTS-STARTPTS[a]; \
 [1:v]scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2,fps=30,format=yuv420p,settb=AVTB,setpts=PTS-STARTPTS[b]; \
 [a][b]xfade=transition=fade:duration=0.8:offset=4.2[v]" \
-map "[v]" -an -c:v libx264 -crf 18 -preset medium transition-output.mp4
```
Ganti `4.2` dengan `durasi(A) - D`.

## Daftar transisi

### 01. Crossfade
Menyatukan scene A ke B secara lembut. Cocok untuk shot produk yang tenang, pergantian bab, dan lompatan waktu halus.

**Saran SFX:** pop lembut atau tanpa suara.

```bash
ffmpeg -i A.mp4 -i B.mp4 -filter_complex \
"[0:v]setpts=PTS-STARTPTS,format=yuv420p[a];[1:v]setpts=PTS-STARTPTS,format=yuv420p[b]; \
 [a][b]xfade=transition=fade:duration=0.8:offset=4.2[v]" \
-map "[v]" -an -c:v libx264 -crf 18 output-crossfade.mp4
```

### 02. Push
Scene baru mendorong scene lama keluar. Ganti `left` dengan `right`, `up`, atau `down` (`slideleft`, `slideright`, `slideup`, `slidedown`).

**Saran SFX:** whoosh.

```bash
ffmpeg -i A.mp4 -i B.mp4 -filter_complex \
"[0:v]setpts=PTS-STARTPTS,format=yuv420p[a];[1:v]setpts=PTS-STARTPTS,format=yuv420p[b]; \
 [a][b]xfade=transition=slideleft:duration=0.8:offset=4.2[v]" \
-map "[v]" -an -c:v libx264 -crf 18 output-push.mp4
```

### 03. Wipe
Sapuan terarah membuka scene berikutnya. Coba `wipeleft`, `wiperight`, `wipeup`, `wipedown`.

**Saran SFX:** whoosh.

```bash
ffmpeg -i A.mp4 -i B.mp4 -filter_complex \
"[0:v]setpts=PTS-STARTPTS,format=yuv420p[a];[1:v]setpts=PTS-STARTPTS,format=yuv420p[b]; \
 [a][b]xfade=transition=wipeleft:duration=0.8:offset=4.2[v]" \
-map "[v]" -an -c:v libx264 -crf 18 output-wipe.mp4
```

### 04. Clock Wipe
Sapuan radial membuka scene berikutnya. Cocok untuk progres, tahapan, atau motif lingkaran.

**Saran SFX:** klik pendek atau tick.

```bash
ffmpeg -i A.mp4 -i B.mp4 -filter_complex \
"[0:v]setpts=PTS-STARTPTS,format=yuv420p[a];[1:v]setpts=PTS-STARTPTS,format=yuv420p[b]; \
 [a][b]xfade=transition=clock:duration=0.8:offset=4.2[v]" \
-map "[v]" -an -c:v libx264 -crf 18 output-clock.mp4
```

### 05. Blinds
Bilah horizontal atau vertikal membuka scene berikutnya. Cek dukungan `hlslice` dan `vuslice` di build FFmpeg yang terpasang.

**Saran SFX:** whoosh pendek.

```bash
ffmpeg -i A.mp4 -i B.mp4 -filter_complex \
"[0:v]setpts=PTS-STARTPTS,format=yuv420p[a];[1:v]setpts=PTS-STARTPTS,format=yuv420p[b]; \
 [a][b]xfade=transition=hlslice:duration=0.8:offset=4.2[v]" \
-map "[v]" -an -c:v libx264 -crf 18 output-blinds.mp4
```

### 06. Whip Pan
Blur terarah yang cepat seperti kamera dikibaskan. Contoh memakai transisi slide sebagai dasar aman; tambahkan motion blur pada klip keluar dan masuk sebelum xfade.

**Saran SFX:** whoosh cepat.

```bash
ffmpeg -i A.mp4 -i B.mp4 -filter_complex \
"[0:v]tmix=frames=3:weights='1 2 1',setpts=PTS-STARTPTS,format=yuv420p[a]; \
 [1:v]tmix=frames=3:weights='1 2 1',setpts=PTS-STARTPTS,format=yuv420p[b]; \
 [a][b]xfade=transition=slideleft:duration=0.35:offset=4.65[v]" \
-map "[v]" -an -c:v libx264 -crf 18 output-whip-pan.mp4
```

### 07. Iris
Pembukaan melingkar. Bila `circleopen` tidak ada, pakai `radial` atau mask alpha lingkaran buatan sendiri.

**Saran SFX:** kilau (shine) atau pop.

```bash
ffmpeg -i A.mp4 -i B.mp4 -filter_complex \
"[0:v]setpts=PTS-STARTPTS,format=yuv420p[a];[1:v]setpts=PTS-STARTPTS,format=yuv420p[b]; \
 [a][b]xfade=transition=circleopen:duration=0.8:offset=4.2[v]" \
-map "[v]" -an -c:v libx264 -crf 18 output-iris.mp4
```

### 08. Tile Reveal
Pembukaan berpetak. Pakai `pixelize` sebagai cadangan bila xfade tidak punya transisi petak.

**Saran SFX:** pop berurutan (beberapa pop berjarak 60 sampai 100 ms).

```bash
ffmpeg -i A.mp4 -i B.mp4 -filter_complex \
"[0:v]setpts=PTS-STARTPTS,format=yuv420p[a];[1:v]setpts=PTS-STARTPTS,format=yuv420p[b]; \
 [a][b]xfade=transition=pixelize:duration=0.8:offset=4.2[v]" \
-map "[v]" -an -c:v libx264 -crf 18 output-tile-reveal.mp4
```

### 09. Shape Morph
Transisi berbasis bentuk. `xfade` tidak bisa me-morph bentuk SVG bebas; render urutan mask alpha (SVG atau PNG) lalu gabungkan dengan `maskedmerge` atau `overlay`. Mask harus sesuai bentuk yang diminta (lingkaran, persegi membulat, blob, logo). Jangan mengganti dengan fade lalu menyebutnya morph.

**Saran SFX:** pop atau sci-fi/glitch.

```bash
# Conceptual mask workflow:
# 1) Render an animated grayscale mask sequence: mask-%04d.png
# 2) White reveals B; black keeps A; gray creates a soft edge.
ffmpeg -i A.mp4 -i B.mp4 -framerate 30 -i mask-%04d.png \
-filter_complex "[0:v][1:v][2:v]maskedmerge=shortest=1[v]" \
-map "[v]" -an -c:v libx264 -crf 18 output-shape-morph.mp4
```

### 10. Zoom Through
Dorongan seperti kamera masuk ke scene berikutnya. Pakai `zoomin` bila ada; bila tidak, perbesar dan blur A, perkecil dan blur B, lalu crossfade.

**Saran SFX:** whoosh panjang.

```bash
ffmpeg -i A.mp4 -i B.mp4 -filter_complex \
"[0:v]setpts=PTS-STARTPTS,format=yuv420p[a];[1:v]setpts=PTS-STARTPTS,format=yuv420p[b]; \
 [a][b]xfade=transition=zoomin:duration=0.8:offset=4.2[v]" \
-map "[v]" -an -c:v libx264 -crf 18 output-zoom-through.mp4
```

## Variabel yang boleh diubah
```json
{
  "preset": "shape-morph",
  "bentuk": "rounded-rectangle",
  "teks": "FITUR BERIKUTNYA",
  "warna": "#B7FF35",
  "arah": "left",
  "durasi": 0.8,
  "easing": "ease-in-out",
  "blur": 18,
  "kelembutan_tepi": 0.12
}
```
`bentuk` bisa `circle`, `rounded-rectangle`, `blob`, atau `logo`; `arah` bisa `left`, `right`, `up`, `down`, `radial`. `teks` dan `warna` dipakai oleh overlay judul atau bentuk opsional, bukan oleh filter `xfade` mentah. Untuk easing khusus, buat mask animasi atau overlay berkeyframe; jangan klaim semua `xfade` menerima kurva easing sendiri.

## Daftar cek
1. Kedua klip punya dimensi, fps, time base, dan format piksel yang sama.
2. `offset >= 0` dan `offset + durasi` muat di timeline klip.
3. Nama transisi sudah dicek di FFmpeg yang terpasang.
4. Render uji 2 sampai 3 detik di sekitar potongan.
5. Periksa frame hitam, lompatan, tepi robek, klik audio, dan perubahan rasio yang tidak diinginkan.
6. Kalau tidak didukung, pakai cadangan yang tertulis dan catat di catatan edit.
