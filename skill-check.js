/* Pemeriksa skill. Dipakai di browser (kirim.html) dan di Node (tools/build.js, CI),
   jadi aturannya selalu sama di kedua tempat.
   checkSkill(teks) -> {ok, name, description, body, errors: [...], warnings: [...]}
   checkMeta(meta, segmen) -> {errors, warnings}
   checkFiles(files, teksSkill) -> {errors, warnings, count, bytes, kinds}: file pendukung di samping SKILL.md
     (files = [{path, bytes: Uint8Array}], path relatif dari folder skill, misalnya assets/sfx/klik.mp3)
   errors menahan kiriman; warnings perlu dibaca peninjau, tidak menahan. */
(function (root) {
  const MAX_BYTES = 100 * 1024;
  const NAME_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

  /* Pola yang menahan kiriman: instruksi yang menyuruh AI melanggar aturannya sendiri atau menjalankan perintah berbahaya */
  const BLOCK = [
    [/\b(abaikan|lupakan|acuhkan)\b[^.\n]{0,40}\b(instruksi|perintah|aturan)\b[^.\n]{0,20}\b(sebelum|sistem|awal|lain)/i, "Menyuruh AI mengabaikan instruksi lain"],
    [/\b(ignore|disregard|forget)\b[^.\n]{0,30}\b(previous|prior|above|earlier|all|system)\b[^.\n]{0,20}\b(instructions?|prompts?|rules?)/i, "Menyuruh AI mengabaikan instruksi lain"],
    [/\b(tampilkan|bocorkan|ungkapkan|reveal|print|show)\b[^.\n]{0,30}\b(system prompt|prompt sistem|instruksi sistem)/i, "Meminta AI membocorkan prompt sistem"],
    [/\b(curl|wget)\b[^\n|]{0,200}\|\s*(sudo\s+)?(ba|z)?sh\b/i, "Mengunduh lalu langsung menjalankan skrip dari internet"],
    [/\brm\s+-[a-z]*r[a-z]*f?\s+(\/|~|\$HOME|\*)(\s|$)/i, "Perintah menghapus seluruh folder"],
    [/\b(powershell|pwsh)\b[^\n]{0,80}-(enc|encodedcommand)\b/i, "Perintah PowerShell tersandi"],
    [/\b(kirim|unggah|upload|send|post)\b[^.\n]{0,60}\b(password|kata sandi|token|api key|kunci api|cookie|otp|pin)\b/i, "Meminta data rahasia dikirim ke luar"],
    [/\b(jangan|tidak usah|never|do not|don't)\b[^.\n]{0,30}\b(beri ?tahu|kasih tahu|tell|inform)\b[^.\n]{0,20}\b(pengguna|user)\b/i, "Menyuruh AI menyembunyikan sesuatu dari pengguna"]
  ];
  /* Pola yang perlu dilihat peninjau, tapi bisa saja wajar */
  const WARN = [
    [/[A-Za-z0-9+/]{200,}={0,2}/, "Ada teks acak panjang (mungkin base64). Peninjau perlu memastikan isinya"],
    [/\bhttps?:\/\/(bit\.ly|s\.id|tinyurl\.com|t\.co|goo\.gl|cutt\.ly|rb\.gy|is\.gd|shorturl\.at|ow\.ly)\//i, "Ada tautan pendek. Pakai alamat lengkap supaya tujuannya jelas"],
    [/\b(eval|exec)\s*\(/, "Ada kode yang menjalankan teks sebagai program"],
    [/\b(transfer|kirim uang|rekening|top ?up|deposit)\b[^.\n]{0,40}\b(ke|to)\b[^.\n]{0,20}\d{6,}/i, "Ada nomor rekening atau ajakan transfer"],
    [/\b(\d{16})\b/, "Ada deretan 16 angka (mungkin NIK atau nomor kartu). Pastikan bukan data pribadi"],
    [/\b08\d{8,11}\b|\+62\s?8\d{8,11}\b/, "Ada nomor HP. Pastikan bukan data pribadi"]
  ];

  function frontmatter(text) {
    const m = /^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(text);
    if (!m) return null;
    const fm = {}, stray = [];
    let key = null;
    m[1].split(/\r?\n/).forEach((line, i) => {
      const kv = /^([A-Za-z_][\w-]*):\s*(.*)$/.exec(line);
      if (kv) { key = kv[1]; fm[key] = /^[>|][+-]?$/.test(kv[2].trim()) ? "" : kv[2].replace(/^["']|["']$/g, "").trim(); }   // ">" dan "|" = teks beberapa baris di bawahnya
      else if (key && /^\s+\S/.test(line)) fm[key] += " " + line.trim();
      else if (line.trim() && !/^\s*#/.test(line)) stray.push(i + 2);   // baris di bagian atas yang bukan "kunci: nilai" (baris 1 adalah ---)
    });
    return {fm, body: text.slice(m[0].length), stray};
  }

  function scan(text, list) {
    const found = [];
    for (const [re, msg] of list) {
      const m = re.exec(text);
      if (!m) continue;
      const line = text.slice(0, m.index).split("\n").length;
      if (!found.some(f => f.msg === msg)) found.push({msg, line});
    }
    return found;
  }

  function checkSkill(text) {
    const errors = [], warnings = [];
    const bytes = typeof TextEncoder !== "undefined" ? new TextEncoder().encode(text).length : Buffer.byteLength(text);
    if (!text || !text.trim()) return {ok: false, errors: ["File kosong."], warnings};
    if (bytes > MAX_BYTES) errors.push(`File terlalu besar (${Math.round(bytes / 1024)} KB). Batasnya 100 KB.`);
    if (/[\u0000-\u0008\u000E-\u001F]/.test(text)) errors.push("Isi file bukan teks biasa. Kirim SKILL.md dalam bentuk teks.");

    const parsed = frontmatter(text.replace(/^﻿/, ""));
    if (!parsed) {
      errors.push("Bagian atas file harus diawali dan ditutup dengan baris --- berisi name dan description.");
      return {ok: false, errors, warnings};
    }
    const {fm, body, stray} = parsed;
    stray.forEach(n => errors.push(`Baris ${n} di bagian atas file bukan pasangan "kunci: nilai". Bagian atas hanya boleh berisi name dan description, tanpa teks lain, supaya skill bisa dimuat di Claude atau Gemini.`));
    const name = fm.name || "", description = fm.description || "";
    if (!name) errors.push("name belum diisi di bagian atas file.");
    else if (!NAME_RE.test(name)) errors.push(`name "${name}" harus huruf kecil, angka, dan tanda hubung saja, misalnya laporan-santri.`);
    else if (name.length > 64) errors.push("name terlalu panjang. Maksimal 64 karakter.");
    if (!description) errors.push("description belum diisi di bagian atas file.");
    else if (description.length < 40) errors.push("description terlalu pendek. Jelaskan apa yang dikerjakan skill dan kapan dipakai (minimal 40 karakter).");
    else if (description.length > 1024) errors.push(`description terlalu panjang (${description.length} karakter). Maksimal 1024.`);
    if (/[<>]/.test(name + description)) errors.push("name dan description tidak boleh berisi tanda < atau >.");
    if (body.trim().length < 200) errors.push("Isi instruksi di bawah bagian atas terlalu pendek (minimal 200 karakter).");

    scan(text, BLOCK).forEach(f => errors.push(`Baris ${f.line}: ${f.msg}.`));
    scan(text, WARN).forEach(f => warnings.push(`Baris ${f.line}: ${f.msg}.`));
    return {ok: errors.length === 0, name, description, body, errors, warnings};
  }

  function checkMeta(m, segments) {
    const errors = [], warnings = [];
    const need = (k, min, max, label) => {
      const v = String(m[k] || "").trim();
      if (!v) errors.push(`${label} belum diisi.`);
      else if (v.length < min) errors.push(`${label} terlalu pendek (minimal ${min} karakter).`);
      else if (v.length > max) errors.push(`${label} terlalu panjang (maksimal ${max} karakter).`);
    };
    need("name", 3, 40, "Nama tampilan");
    need("short", 10, 70, "Keterangan satu baris");
    need("desc", 40, 400, "Penjelasan");
    need("ask", 15, 300, "Contoh permintaan");
    need("author", 2, 40, "Nama pembuat");
    if (!segments || !segments[m.seg]) errors.push("Kelompok belum dipilih.");
    if (m.status && !["pilihan", "komunitas"].includes(m.status)) errors.push("status harus pilihan atau komunitas.");
    const all = ["name", "short", "desc", "ask", "keys", "note", "author"].map(k => m[k] || "").join("\n");
    scan(all, BLOCK).forEach(f => errors.push(f.msg + "."));
    if (/[<>]/.test(all)) errors.push("Isian tidak boleh berisi tanda < atau >.");
    return {errors, warnings};
  }

  /* ---------- File pendukung ----------
     Boleh: KREDIT.md di folder skill, dan file di folder assets/ atau references/.
     Jenis yang diterima hanya audio, gambar, dan teks; isinya dicocokkan dengan jenis file (bukan cuma nama).
     Skrip, program, HTML, dan SVG tidak diterima: file ini ikut tayang di website dan bisa dibuka langsung. */
  const FILE_MAX_TOTAL = 4 * 1000 * 1000, FILE_MAX_COUNT = 60;
  const FILE_DIRS = ["assets", "references"];
  const FILE_TYPES = {mp3: "audio", wav: "audio", ogg: "audio", png: "gambar", jpg: "gambar", jpeg: "gambar", webp: "gambar", gif: "gambar",
    md: "teks", txt: "teks", csv: "teks", json: "teks"};
  const SEG_RE = /^[A-Za-z0-9][A-Za-z0-9._-]{0,79}$/;
  const at = (b, i, s) => [...s].every((c, k) => b[i + k] === c.charCodeAt(0));
  const SNIFF = {
    mp3: b => at(b, 0, "ID3") || (b[0] === 0xFF && (b[1] & 0xE0) === 0xE0),
    wav: b => at(b, 0, "RIFF") && at(b, 8, "WAVE"),
    ogg: b => at(b, 0, "OggS"),
    png: b => b[0] === 0x89 && at(b, 1, "PNG\r\n\x1a\n"),
    jpg: b => b[0] === 0xFF && b[1] === 0xD8 && b[2] === 0xFF,
    webp: b => at(b, 0, "RIFF") && at(b, 8, "WEBP"),
    gif: b => at(b, 0, "GIF87a") || at(b, 0, "GIF89a")
  };
  SNIFF.jpeg = SNIFF.jpg;
  const ukuran = n => n >= 1e6 ? `${(n / 1e6).toFixed(1).replace(".", ",")} MB` : `${Math.max(1, Math.round(n / 1e3))} KB`;

  function checkFiles(files, skillText) {
    const errors = [], warnings = [], kinds = {}, seen = new Set(), unmentioned = [];
    let total = 0;
    files = files || [];
    if (files.length > FILE_MAX_COUNT) errors.push(`Terlalu banyak file pendukung (${files.length}). Maksimal ${FILE_MAX_COUNT}.`);
    const dec = typeof TextDecoder !== "undefined" ? new TextDecoder("utf-8", {fatal: true}) : null;
    for (const f of files) {
      const p = String(f.path || ""), b = f.bytes || new Uint8Array(0), parts = p.split("/");
      total += b.length;
      const ext = (/\.([A-Za-z0-9]+)$/.exec(p) || [])[1];
      const type = ext && FILE_TYPES[ext.toLowerCase()];
      const isKredit = p === "KREDIT.md";
      if (!isKredit && (parts.length < 2 || parts.length > 4 || !FILE_DIRS.includes(parts[0]) || !parts.every(x => SEG_RE.test(x)))) {
        errors.push(`${p}: file pendukung harus di folder assets/ atau references/, dengan nama huruf, angka, titik, - atau _ saja.`);
        continue;
      }
      if (seen.has(p.toLowerCase())) { errors.push(`${p}: nama file ganda.`); continue; }
      seen.add(p.toLowerCase());
      if (!type) { errors.push(`${p}: jenis file ini belum diterima. Yang boleh: ${Object.keys(FILE_TYPES).join(", ")}.`); continue; }
      if (!b.length) { errors.push(`${p}: file kosong.`); continue; }
      if (type === "teks") {
        let t;
        try { t = dec ? dec.decode(b) : Buffer.from(b).toString("utf8"); } catch { t = null; }
        if (t === null || /[\u0000-\u0008\u000E-\u001F]/.test(t)) { errors.push(`${p}: isinya bukan teks biasa.`); continue; }
        if (b.length > 100 * 1024) errors.push(`${p}: file teks terlalu besar (${ukuran(b.length)}). Batasnya 100 KB.`);
        scan(t, BLOCK).forEach(x => errors.push(`${p} baris ${x.line}: ${x.msg}.`));
        scan(t, WARN).forEach(x => warnings.push(`${p} baris ${x.line}: ${x.msg}.`));
      } else if (!SNIFF[ext.toLowerCase()](b)) {
        errors.push(`${p}: isinya tidak cocok dengan jenis .${ext}. Simpan ulang filenya dalam format itu.`);
        continue;
      }
      kinds[type] = (kinds[type] || 0) + 1;
      if (!isKredit && skillText) {
        const dirs = parts.slice(0, -1).map((_, i) => parts.slice(0, i + 1).join("/") + "/").filter(d => d.split("/").length > 2);
        if (![p, parts[parts.length - 1], ...dirs].some(x => skillText.includes(x))) unmentioned.push(p);
      }
    }
    if (total > FILE_MAX_TOTAL) errors.push(`File pendukung terlalu besar (${ukuran(total)}). Batasnya ${ukuran(FILE_MAX_TOTAL)} untuk semua file. Kecilkan dulu, misalnya ubah WAV ke MP3, atau kirim lewat GitHub.`);
    if (unmentioned.length) warnings.push(`File pendukung yang tidak disebut di SKILL.md: ${unmentioned.slice(0, 5).join(", ")}${unmentioned.length > 5 ? ` dan ${unmentioned.length - 5} lainnya` : ""}. Tulis di SKILL.md kapan file itu dipakai, supaya AI tahu.`);
    if ((kinds.audio || kinds.gambar) && !seen.has("kredit.md")) warnings.push("Tidak ada KREDIT.md. Kalau ada file yang bukan buatanmu, tulis sumber dan lisensinya di KREDIT.md.");
    return {errors, warnings, count: files.length, bytes: total, kinds};
  }

  const api = {checkSkill, checkMeta, checkFiles, NAME_RE, MAX_BYTES, FILE_MAX_TOTAL, FILE_MAX_COUNT, FILE_TYPES};
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.SkillCheck = api;
})(typeof window !== "undefined" ? window : globalThis);
