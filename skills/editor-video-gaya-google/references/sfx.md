# SFX dan musik

Skill ini **tidak membawa file audio**. Ada dua cara mendapat SFX tanpa mengunduh apa pun:
1. **Bikin sendiri dengan FFmpeg** (resep di bawah, sudah diuji berjalan).
2. **Pakai paket SFX milik pengguna** bila diunggah (zip atau folder audio). Ekstrak dengan alat yang tersedia, kelompokkan menurut jenis di bawah, dan ingatkan soal lisensi. Hindari suara yang meniru produk atau IP pihak lain (notifikasi iPhone, game, kartun) untuk video yang dimonetisasi.

## Jenis SFX
| Jenis | Dipakai untuk |
|---|---|
| whoosh / swoosh | transisi antar scene, objek bergerak cepat |
| pop / bubble | kartu, teks, ikon, chip yang muncul |
| klik / tap | kursor atau tombol ditekan, demo UI, tick untuk Clock Wipe |
| notifikasi / ping | chat masuk, alert, badge |
| sukses / kilau (shine) | hasil, pencapaian, reveal logo atau angka penting |
| sci-fi / glitch | tema AI atau teknologi, loading, scan |
| ketik (typing) | efek mengetik teks atau kode |
| musik latar dan ambience | bed di bawah VO |

## Saran per transisi
Crossfade: pop lembut atau tanpa suara. Push dan Wipe: whoosh. Clock Wipe: klik atau tick. Blinds: whoosh pendek. Whip Pan: whoosh cepat. Iris: kilau atau pop. Tile Reveal: beberapa pop berurutan (jarak 60 sampai 100 ms). Shape Morph: pop atau sci-fi. Zoom Through: whoosh panjang.
Video panjang: SFX lebih jarang (transisi bab dan elemen penting). Short: lebih padat, hampir tiap pergantian beat.

## Resep FFmpeg (keluaran WAV)
```bash
# whoosh (0,7 detik)
ffmpeg -f lavfi -i "anoisesrc=d=0.7:c=pink:a=0.7" -af "highpass=f=250,lowpass=f=7000,afade=t=in:st=0:d=0.3,afade=t=out:st=0.3:d=0.4" whoosh.wav

# pop (0,14 detik)
ffmpeg -f lavfi -i "sine=f=700:d=0.14" -af "afade=t=out:st=0.01:d=0.13,volume=0.8" pop.wav

# klik (0,04 detik)
ffmpeg -f lavfi -i "anoisesrc=d=0.04:c=white:a=0.9" -af "highpass=f=1800,afade=t=out:st=0:d=0.04" click.wav

# ding / notifikasi (0,6 detik)
ffmpeg -f lavfi -i "sine=f=880:d=0.6" -f lavfi -i "sine=f=1318:d=0.6" -filter_complex "[0][1]amix=inputs=2:normalize=0,afade=t=out:st=0.05:d=0.55,volume=0.5" ding.wav

# kilau / shine (arpeggio naik, 0,9 detik)
ffmpeg -f lavfi -i "aevalsrc='0.4*sin(2*PI*1047*t)*lt(t,0.12)+0.4*sin(2*PI*1319*t)*between(t,0.12,0.24)+0.4*sin(2*PI*1568*t)*gte(t,0.24)':d=0.9:s=44100" -af "afade=t=out:st=0.3:d=0.6" shine.wav

# ketik (8 ketukan, ±1 detik)
ffmpeg -f lavfi -i "anoisesrc=d=0.03:c=white:a=0.9" -af "highpass=f=2500,afade=t=out:st=0:d=0.03,apad=whole_dur=0.12,aloop=loop=7:size=6000" typing.wav
```
Tambahkan `-y` hanya bila ingin menimpa file. Ubah frekuensi, durasi, dan fade untuk variasi (mis. pop kedua dengan `f=900` agar tidak monoton).

## Mencampur dengan VO
```bash
ffmpeg -i vo.mp3 -i whoosh.wav \
  -filter_complex "[1:a]adelay=3200|3200,volume=0.6[s];[0:a][s]amix=inputs=2:normalize=0[a]" \
  -map "[a]" out.m4a
```
Beberapa SFX: tambah input, beri `adelay` masing-masing (milidetik), lalu `amix=inputs=N:normalize=0`.
Aturan level: VO utama; SFX di bawah VO (volume 0,3 sampai 0,7); musik latar sekitar 0,1 sampai 0,2. Jangan menormalkan secara buta. Tulis SFX di kolom "Transisi + SFX" pada storyboard dengan jenis dan waktunya.
