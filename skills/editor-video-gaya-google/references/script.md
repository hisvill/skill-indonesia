# Menulis script (wajib dipakai tiap kali menulis naskah VO)

Alur: **riset, tulis, cek pola tulisan AI, hitung kata dan durasi, keluarkan TXT.** Tujuannya script natural, tidak terdengar buatan AI, dan lancar dibaca Speechma.
Pola yang dibuang di bawah ini terinspirasi dari skill "Hapus Gaya AI" (perpustakaan Hisvill) dan ditulis ulang dengan kata sendiri. Bila pengguna punya skill itu, boleh dipakai berdampingan.

## 1. Struktur default 90 detik
| Bagian | Durasi | Perkiraan kata* | Isi |
|---|---|---|---|
| HOOK | 25 detik | ±60 sampai 70 | Langsung ke inti: fakta mengejutkan, masalah nyata penonton, atau pertanyaan konkret. Tanpa "Halo guys", tanpa basa-basi. Bangun rasa penasaran, akhiri dengan janji apa yang akan dijelaskan |
| INTRO | 5 detik | ±12 sampai 15 | Satu sampai dua kalimat pendek: perkenalan singkat dan janji. Isi sesuai identitas channel pengguna; jangan mengarang nama atau slogan yang tidak diberikan |
| PEMBAHASAN | 60 detik | ±150 sampai 170 | Isi utama, berurutan, satu ide per kalimat atau paragraf, detail nyata (angka, nama, tanggal) dari riset |
| RANGKUMAN | akhir pembahasan | ±25 sampai 35 | Ringkasan atau perbandingan singkat bila relevan (contoh: PHP vs Go vs Rust). Bila tidak relevan, tutup dengan satu kalimat inti |

*Perkiraan kasar ±2,6 kata per detik. Kecepatan Speechma berbeda tiap suara. Setelah VO direkam, cocokkan dengan durasi mp3 asli; bila melenceng lebih dari 10%, revisi.

**Durasi lain:** skalakan: hook ≈ 28%, intro ≈ 5 sampai 6%, pembahasan ≈ 66%. Video panjang (≥ 3 menit): hook 15 sampai 30 detik, intro 5 sampai 10 detik, lalu beberapa **bab** (judul pendek, satu ide, pembuka dan penutup singkat), ditutup ringkasan. Nama bab dipakai juga sebagai title card di storyboard.

## 2. Aturan teks untuk Speechma
- Teks **polos .txt**: tanpa emoji, tanpa markdown (`*`, `#`, tabel), tanpa tanda pisah panjang, tanpa tanda kurung untuk instruksi di dalam teks VO.
- Jeda diatur dengan koma, titik, dan baris kosong antar bagian. Kalimat rata-rata pendek (≤ 20 kata), panjangnya divariasikan.
- Angka, satuan, tahun, persen: tulis seperti diucapkan bila perlu ("dua ribu dua puluh enam", "lima puluh persen"). Singkatan yang dibaca per huruf ditulis seperti bunyinya; yang dibaca sebagai kata biasa biarkan.
- Nama atau istilah yang berpotensi salah dibaca: tulis ejaan bunyinya di teks VO dan catat di "Catatan ejaan" pada TXT supaya bisa diuji di Speechma.
- Tanpa audio tag (itu untuk ElevenLabs); buat versi itu hanya bila pengguna minta.
- Satu blok **TEKS LENGKAP UNTUK SPEECHMA** tanpa label bagian, siap disalin.

## 3. Gaya natural
- Tulis seperti bicara ke satu teman: kata sehari-hari, boleh santai, tetap jelas.
- **Buang pembuka dan penutup basa-basi:** "Di era digital ini", "Yuk simak", "Mari kita bahas", "Semoga bermanfaat", "Kesimpulannya", "Pada akhirnya".
- **Buang kata kosong:** "inovatif", "revolusioner", "luar biasa", "solusi tepat", "game-changer", "next level", "powerful", "seamless".
- **Hindari pola kalimat berulang:** "tidak hanya X, tetapi juga Y" terus-menerus; selalu tiga poin atau tiga kata sifat ("cepat, mudah, dan praktis"); "penting untuk diingat bahwa"; pertanyaan retoris di tiap paragraf; semua kalimat sama panjang.
- Ganti klaim umum dengan detail nyata dari riset. Bila detailnya tidak ada, tulis lebih sederhana. **Jangan mengarang** fakta, angka, nama, atau testimoni.
- Pertahankan ejaan nama produk, istilah teknis, dan fakta persis seperti sumbernya.
- Setelah menulis, baca ulang sekali dengan daftar di atas dan perbaiki.

## 4. Riset
Untuk produk, berita, versi, atau hal yang bisa berubah, cari dulu di web (pakai tanggal hari ini untuk menilai "terbaru") dan catat di CATATAN RISET: fakta kunci, sumber, tanggal cek, dan hal yang belum pasti. Bila topik tidak bisa diverifikasi, katakan terus terang di TXT dan di jawaban; jangan menulis seolah pasti.

## 5. Isi file TXT (urutan)
1. Catatan riset dan catatan ejaan. 2. Script per bagian (HOOK, INTRO, PEMBAHASAN, RANGKUMAN) dengan perkiraan kata dan durasi. 3. Teks lengkap untuk Speechma. 4. Storyboard (perkiraan). 5. Bahan yang dibutuhkan. 6. Langkah berikutnya. Gunakan `references/script-template.txt`.

## 6. Setelah TXT jadi
Berhenti. Beri tahu pengguna: (a) rekam VO dari blok Speechma, (b) siapkan bahan di daftar, (c) kirim mp3 dan bahan lalu bilang "mulai". Jangan membuat video sebelum itu.
