# Panduan mengirim skill

Terima kasih sudah mau berbagi. Setiap skill dipakai orang lain untuk mengatur AI mereka, jadi setiap kiriman diperiksa otomatis lalu ditinjau sebelum tampil.

Aturan lengkap, termasuk data apa saja yang menjadi publik, ada di [perpustakaan-skill.vercel.app/aturan.html](https://perpustakaan-skill.vercel.app/aturan.html).

## Syarat skill

- Satu folder `skills/<nama-skill>/` berisi **SKILL.md** dan **meta.json**, ditambah file pendukung kalau perlu (lihat bawah).
- `name` di SKILL.md sama dengan nama folder: huruf kecil, angka, dan tanda hubung (misalnya `laporan-santri`).
- `description` menjelaskan apa yang dikerjakan skill dan kapan dipakai (40 sampai 1024 karakter).
- Isi instruksi minimal 200 karakter, ukuran file maksimal 100 KB.
- Berbahasa Indonesia, untuk pekerjaan nyata yang berulang.
- Skill buatanmu sendiri, dan kamu setuju skill itu dibagikan dengan lisensi CC BY 4.0. Boleh terinspirasi skill lain, asal ditulis ulang dan disebut sumbernya.

## File pendukung (boleh, tidak wajib)

Skill boleh membawa file yang dipakainya, misalnya efek suara, gambar contoh, atau daftar acuan.

- Taruh di folder `assets/` (audio, gambar) atau `references/` (teks acuan) di dalam folder skill. Boleh ada subfolder, misalnya `assets/sfx/klik.mp3`.
- Jenis yang diterima: audio **mp3, wav, ogg**; gambar **png, jpg, webp, gif**; teks **md, txt, csv, json** (teks maksimal 100 KB per file).
- Semua file pendukung paling besar **4 MB** dan paling banyak **60 file**. Ubah WAV ke MP3 kalau terlalu besar.
- Skrip, program, HTML, SVG, dan file lain belum diterima.
- Sebut di SKILL.md kapan setiap file dipakai, misalnya "untuk perpindahan adegan, pakai assets/sfx/whoosh.mp3".
- File yang bukan buatanmu wajib berlisensi bebas (misalnya CC0 atau CC BY). Tulis sumber dan lisensinya di `KREDIT.md` di folder skill.
- Catatan: Gemini belum bisa memakai file audio di skill. Claude bisa.

## Yang tidak diterima

- Instruksi yang menyuruh AI mengabaikan aturannya, menyembunyikan sesuatu dari pengguna, atau membocorkan prompt sistem.
- Perintah yang mengunduh lalu menjalankan skrip, menghapus file, atau mengirim kata sandi, token, OTP, atau data lain ke luar.
- Data pribadi: nomor HP, NIK, alamat, nama orang sungguhan, nomor rekening.
- Penipuan, judi, pinjol ilegal, ujaran kebencian, dan konten dewasa.
- Saran medis, hukum, atau keuangan yang menggantikan ahli. Skill boleh membantu memahami, tetapi harus menyarankan bertanya ke ahli untuk keputusan penting.
- Promosi terselubung, tautan afiliasi, dan tautan pendek.

## Cara 1: tanpa akun GitHub

1. Buka [perpustakaan-skill.vercel.app/kirim.html](https://perpustakaan-skill.vercel.app/kirim.html).
2. Pilih file SKILL.md atau tempel isinya, lalu isi data tampilannya. Kalau skill-mu punya file pendukung, pilih filenya di kolom **File pendukung**, dan tulis sumbernya di kolom **Sumber file** kalau ada yang bukan buatanmu.
3. Perbaiki semua yang ditandai **Perlu diperbaiki**, centang persetujuan, lalu tekan **Kirim skill**.

## Cara 2: dengan akun GitHub

Hanya pemilik repo yang bisa mengunggah file langsung ke repo ini. Jadi buat salinan (fork) dulu di akunmu, unggah skill ke salinan itu, lalu ajukan Pull Request.

1. Di halaman kirim, tekan **Unduh paket kiriman**, lalu ekstrak file .zip-nya. Isinya satu folder bernama sama dengan skill-mu.
2. Buka [halaman fork repo ini](https://github.com/hisvill/skill-indonesia/fork), lalu tekan **Create fork**. Salinan repo muncul di akunmu, di alamat `github.com/<akunmu>/skill-indonesia`. Cukup sekali; kiriman berikutnya memakai salinan yang sama.
3. Di salinanmu, buka folder `skills`, tekan **Add file** lalu **Upload files**. Seret folder hasil ekstrak ke halaman itu, lalu tekan **Commit changes**.
4. Kembali ke halaman utama salinanmu, tekan **Contribute** lalu **Open pull request**. Tulis judul seperti `Skill baru: laporan-santri`, lalu tekan **Create pull request**.

Lewat HP, folder tidak bisa diseret. Sesudah langkah 2, di salinanmu tekan **Add file** lalu **Create new file**, ketik nama `skills/laporan-santri/SKILL.md` (tanda `/` otomatis membuat folder), tempel isi SKILL.md, lalu tekan **Commit changes**. Ulangi untuk `skills/laporan-santri/meta.json` dan file teks lain seperti `KREDIT.md` atau `references/daftar.md`. File audio dan gambar lebih mudah diunggah dari komputer dengan langkah 3. Setelah semua file masuk, lanjut ke langkah 4.

Kalau salinanmu sudah lama dibuat, tekan **Sync fork** di halaman utama salinan sebelum mengunggah.

Kalau lebih suka cara biasa: clone salinanmu, tambahkan folder di `skills/`, jalankan `node tools/periksa.js`, push, lalu buka Pull Request.

## Setelah dikirim

- Pemeriksaan otomatis berjalan di Pull Request. Kalau gagal, pesan kesalahannya menjelaskan bagian yang perlu diperbaiki.
- Setiap hari pukul 19.00 WIB, Hisvill meninjau semua kiriman yang masuk dan membaca isinya. Kiriman setelah jam itu ditinjau pada jadwal hari berikutnya. Mungkin ada permintaan perubahan.
- Setelah disetujui, skill tampil di website dengan label **Komunitas** dan namamu sebagai pembuat, dalam beberapa menit setelah disetujui.
- Skill yang terbukti melanggar aturan dicabut tanpa pemberitahuan lebih dulu. Mau mencabut skill buatanmu sendiri? Kirim DM ke Instagram @hisvill atau buka Pull Request.

## Memperbaiki skill yang sudah ada

Pull Request untuk memperbaiki skill boleh, asal `status` dan `author` di meta.json tidak diubah. Jelaskan apa yang diperbaiki dan kenapa.
