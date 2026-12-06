# Eksperimen 2 · Advanced Search Repository UMM

Prototipe Eksperimen B dibuat dari enam dokumen untuk kebutuhan pencarian UMM Institutional Repository. Halamannya mencakup beranda, Dashboard, hasil pencarian, Advanced Search, dan detail karya. Seluruh halaman memakai DM Sans.

- [Aplikasi privat](https://marsya-repository-umm-eksperimen-2.teal-pony-8760.chatgpt.site)
- [Dashboard di demo](https://marsya-repository-umm-eksperimen-2.teal-pony-8760.chatgpt.site/#/dashboard)
- [Repository GitHub](https://github.com/mecaaww/rekayasa-interaksi-eksperimen-2-umm)
- [Hasil pengujian](catatan/HASIL-EKSPERIMEN.md)
- [Perbandingan teramati A/B](catatan/PERBANDINGAN-A-B.md)
- [Prompt dan iterasi](catatan/PROMPT-DAN-ITERASI.md)
- [Panduan uji responden](catatan/PANDUAN-UJI-RESPONDEN.md)

Repository GitHub dapat dibuka publik. Tautan demo memerlukan akses hosting. Aplikasi juga bisa dijalankan secara lokal.

## Enam dokumen input

Semua dokumen ditetapkan dalam commit dokumentasi sebelum kode aplikasi ditulis.

| Dokumen | Isi |
| --- | --- |
| [PRD.md](PRD.md) | Kebutuhan UX01–UX06 dari WS 8 dan tambahan Dashboard pada UX07 |
| [UX-SPEC.md](UX-SPEC.md) | Struktur halaman, alur dan konteks pengguna |
| [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md) | DM Sans, token warna, spasi, komponen dan responsivitas |
| [INTERACTION-SPEC.md](INTERACTION-SPEC.md) | Perilaku draft, penerapan, URL, validasi dan pemulihan |
| [ACCEPTANCE-CRITERIA.md](ACCEPTANCE-CRITERIA.md) | T01–T20 teknis dan U01–U04 untuk responden |
| [AGENTS.md](AGENTS.md) | Instruksi implementasi, pengujian dan pencatatan eksperimen |

## Mencoba aplikasi

Buka **Dashboard** untuk melihat ringkasan koleksi dan memilih hasil per jenis karya. Panel **Dokumen masukan** memuat keenam spesifikasi yang dipakai dalam Eksperimen 2. Change log dan Hasil pengujian ada di bagian bawah panel.

1. Cari **usability** dari beranda: muncul empat karya.
2. Ubah kata kunci menjadi **machine learning** dari halaman hasil: muncul satu karya.
3. Buka **Advanced Search**, kosongkan kata kunci, lalu isi penulis **Nadia**, tahun **2024–2024**, program **Informatika**, jenis **Artikel**.
4. Pratinjau menunjukkan satu karya. Pilih **Terapkan pencarian** untuk membuka hasil.
5. Coba **Ubah kriteria** lalu **Batal**, atau hapus satu chip kriteria.
6. Buka **Lihat detail** lalu **Kembali ke hasil**. Kriteria tetap tersimpan.

**Kosongkan isian** hanya membersihkan draft. **Hapus filter** di hasil mempertahankan kata kunci. **Reset pencarian** membersihkan seluruh kriteria.

## Menjalankan secara lokal

Diperlukan Node.js; diverifikasi pada Node 24.22.1. Aplikasi tidak memerlukan pemasangan paket.

```sh
npm start
```

Buka http://127.0.0.1:4174 dari browser. Jalankan dari folder proyek, bukan dengan membuka index.html melalui file://. Untuk port lain di PowerShell:

```powershell
$env:PORT = '4175'
npm start
```

## Mengulang pengujian

```sh
npm test
node tests/design-check.mjs
```

Tes browser memerlukan Playwright pada lingkungan pengujian dan server lokal yang aktif:

```sh
node tests/browser-check.mjs
```

PLAYWRIGHT_ENTRY dapat menunjuk berkas playwright/index.mjs dan BROWSER_EXECUTABLE dapat menunjuk Chrome. BASE_URL dapat diisi bila port berubah. Dependensi ini hanya untuk pemeriksaan, bukan penggunaan aplikasi.

Pemeriksaan kontrol terhadap Eksperimen 1:

```sh
node tests/baseline-parity.mjs
```

Perintah terakhir membaca commit pembanding `eksperimen-1-v1.1` dari repositori eksperimen-1-repository-umm di sebelah folder ini. BASELINE_ROOT dapat menentukan lokasi repositori A lain.

## Struktur dan batas

- dist/: aplikasi statis dan 12 karya fiktif.
- tests/: tes logika, browser, warna dan kontrol dataset/hasil.
- catatan/: sumber, iterasi, laporan, bukti JSON dan screenshot.
- server.mjs: server lokal.
- .openai/hosting.json: konfigurasi hosting.

Data sama dengan Eksperimen 1; aplikasi tidak terhubung dengan database UMM dan tidak menyediakan akun, unggah atau unduh karya asli. DM Sans dimuat melalui Google Fonts, dengan Arial/sans-serif sebagai cadangan bila layanan font tidak tersedia. Kata kunci berada di URL bagian hash, bukan dikirim ke mesin pencarian eksternal.

Kelulusan teknis belum membuktikan kemudahan penggunaan oleh responden. U01–U04 masih **Not Tested**. Versi A tetap pada folder dan repository terpisah. Rilis B ditandai **eksperimen-2-v1**.

