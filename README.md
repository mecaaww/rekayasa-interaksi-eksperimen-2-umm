# Eksperimen 2 · PRD + UX Skill

Pencarian UMM Institutional Repository untuk Eksperimen B (UX-Driven) mata kuliah Rekayasa Interaksi. Aplikasi dibangun oleh AI coding agent dari PRD yang sama dengan Eksperimen 1, ditambah UX Skill (empat spesifikasi UX) dan AGENTS.md. Versi terbaru (1.1) mencakup beranda, Dashboard, hasil pencarian, Advanced Search, dan detail karya. Label **Advanced Search** dan font **DM Sans** mengikuti revisi pengguna.

| Yang ditunjukkan | Tautan |
| --- | --- |
| Repo GitHub | [mecaaww/rekayasa-interaksi-eksperimen-2-umm](https://github.com/mecaaww/rekayasa-interaksi-eksperimen-2-umm), terpisah dari repo Eksperimen 1 (PRD Only) [mecaaww/rekayasa-interaksi-eksperimen-1-umm](https://github.com/mecaaww/rekayasa-interaksi-eksperimen-1-umm) |
| PRD | [Product Requirements Document](#product-requirements-document) di README ini |
| Changelog | [CHANGELOG.md](CHANGELOG.md) |
| ACCEPTANCE-CRITERIA.md | [ACCEPTANCE-CRITERIA.md](ACCEPTANCE-CRITERIA.md) |
| AGENTS.md | [AGENTS.md](AGENTS.md) |
| DESIGN-SYSTEM.md | [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md) |
| INTERACTION-SPEC.md | [INTERACTION-SPEC.md](INTERACTION-SPEC.md) |
| UX-SPEC.md | [UX-SPEC.md](UX-SPEC.md) |
| Project | [dist/](dist/) untuk aplikasi, [tests/](tests/) untuk pengujian, penjelasan di bagian [Project file](#project-file) |
| Link website | **https://mecaaww.github.io/rekayasa-interaksi-eksperimen-2-umm/** ([Dashboard](https://mecaaww.github.io/rekayasa-interaksi-eksperimen-2-umm/#/dashboard)) |
| Perbandingan PRD Only dengan PRD + UX Skill | Bagian [Perbandingan](#perbandingan-prd-only-dan-prd--ux-skill) di README ini |

## UX Skill

Empat dokumen berikut merinci PRD menjadi spesifikasi pengalaman, tampilan, interaksi, dan pengujian. Strukturnya mengikuti contoh dokumentasi lengkap dari dosen, sedangkan isinya ditulis khusus untuk repository UMM. Versi 1.0 ditetapkan pada commit `aac6293` sebelum kode aplikasi ditulis. Versi 1.1 menambahkan Dashboard pada commit `4266aec` sebelum kode Dashboard dibuat.

| Dokumen | Isi |
| --- | --- |
| [UX-SPEC.md](UX-SPEC.md) | Tujuan dan dasar pengguna, struktur informasi, spesifikasi halaman, alur utama, responsif dan aksesibilitas |
| [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md) | Token warna, tipografi DM Sans, spasi dan layout, komponen dan state, aturan aksesibilitas visual, tampilan Dashboard |
| [INTERACTION-SPEC.md](INTERACTION-SPEC.md) | State dan pencocokan, tabel tindakan, form dan validasi, loading dan kegagalan, hasil kosong, navigasi, perilaku Dashboard |
| [ACCEPTANCE-CRITERIA.md](ACCEPTANCE-CRITERIA.md) | Kriteria teknis T01–T23, kriteria uji responden U01–U04, pelaporan rilis |

[AGENTS.md](AGENTS.md) berisi instruksi kerja untuk AI coding agent: dokumen yang wajib dibaca, cara bekerja, batas cakupan, dan penyelesaian.

## Perbandingan PRD Only dan PRD + UX Skill

Kedua eksperimen memakai produk, kebutuhan UX01–UX07, data 12 karya contoh, label, font, dan teknologi yang sama. Hasil pencarian keduanya identik pada 16.800 kombinasi pencarian. Perbedaannya terletak pada dokumen input dan hasil implementasi berikut.

| Aspek | Eksperimen 1 · PRD Only | Eksperimen 2 · PRD + UX Skill |
| --- | --- | --- |
| Dokumen input | PRD.md | PRD.md, UX-SPEC, DESIGN-SYSTEM, INTERACTION-SPEC, ACCEPTANCE-CRITERIA, AGENTS |
| Aturan tampilan | Diputuskan agen saat implementasi | Token warna dan komponen ditetapkan di DESIGN-SYSTEM sebelum kode |
| Aturan interaksi | Diterjemahkan langsung dari kebutuhan PRD | Draft, Batal, hapus kriteria, URL, dan fokus dirinci di INTERACTION-SPEC sebelum kode |
| Form Advanced Search | Label, petunjuk, dan penerapan kriteria | Form dikelompokkan, dengan pratinjau jumlah hasil dan kriteria draft |
| Kriteria aktif | Ringkasan kriteria dengan tindakan ubah dan reset | Ringkasan berupa chip yang bisa dihapus satu per satu |
| Status pencarian | Hasil, kondisi kosong, dan validasi tahun | Membedakan loading, gagal muat dengan coba lagi, isian tidak valid, dan hasil kosong |
| Dashboard | Ringkasan koleksi dan satu dokumen masukan (PRD) | Ringkasan koleksi dan enam dokumen masukan |
| Verifikasi teknis | 10 tes logika, 16 pemeriksaan browser | 12 tes logika, 22 pemeriksaan browser, kontrol data dan hasil, 22 pasangan warna |
| Uji usability dengan responden | Dilaporkan pada Worksheet 13 | Dilaporkan pada Worksheet 13 |

Jumlah tes berbeda karena cakupan spesifikasinya berbeda, sehingga angka tersebut bukan skor kualitas yang bisa dibandingkan langsung. Eksperimen 2 dikerjakan setelah Eksperimen 1 oleh agen yang sama, sehingga perbedaan hasil tidak bisa dianggap hanya berasal dari jumlah dokumen. Rincian lengkap ada di [catatan/PERBANDINGAN-A-B.md](catatan/PERBANDINGAN-A-B.md).

---

## Product Requirements Document

Perbaikan Pencarian UMM Institutional Repository

**Versi:** kebutuhan produk 1.2, dokumentasi B 1.1

**Eksperimen:** 2 / B, dokumentasi lengkap

**Tanggal revisi:** 6 Desember 2026

### Tujuan dan pengguna

Mahasiswa menggunakan UMM Institutional Repository untuk mencari referensi tugas akhir. Perbaikan ini bertujuan agar mereka dapat memulai pencarian dengan mudah, mengganti kata kunci langsung dari halaman hasil, serta mempersempit hasil melalui Advanced Search yang mudah dipahami.

Dalam riset WS 5–7, R1 harus kembali ke halaman sebelumnya untuk mencari ulang. R2 kesulitan memahami beberapa kolom Advanced Search. R3 kesulitan menemukan cara memulai pencarian dan menentukan tindakan setelah hasil muncul.

### Cakupan dan prioritas

Cakupan meliputi halaman awal, halaman hasil, dan formulir Advanced Search. Akses ke detail karya mendukung tindakan dari halaman hasil. Perubahan akun, unggah karya, dan algoritma pencarian berada di luar cakupan perbaikan ini.

Pencarian ulang dari halaman hasil (UX01) menjadi fokus pertama karena hambatan ini muncul pada R1 dan R3. UX02, UX03, UX04, dan UX06 mendukung alur utama. Konteks hasil (UX05) merupakan kebutuhan pendukung.

### Alur yang diusulkan

Pencarian awal. Halaman awal → masukkan kata kunci → pilih Cari → tinjau hasil.

Pencarian ulang. Halaman hasil → ganti kata kunci → pilih Cari → tinjau hasil terbaru.

Advanced Search. Halaman hasil → buka Advanced Search → isi kriteria → terapkan → tinjau hasil → ubah kriteria bila perlu.

### Dasar penyusunan

WS 3 User dan Stakeholder, WS 5 User Interview versi revisi, WS 6 Empathy Map dan Persona, WS 7 User Journey, serta pemetaan kebutuhan dan User Stories di WS 8.

### Kebutuhan produk

#### UX01 Pencarian ulang dari halaman hasil

**Prioritas.** P1 Fokus pertama

**Kebutuhan pengguna.** Pengguna membutuhkan cara mengganti kata kunci tanpa kembali ke halaman sebelumnya agar pencarian ulang lebih praktis.

**Fungsi yang diusulkan.** Sistem menyediakan kolom kata kunci dan tindakan Cari pada halaman hasil untuk menjalankan pencarian ulang.

**Kriteria penerimaan.** Pengguna dapat mencari dengan kata kunci baru dari halaman hasil tanpa kembali ke halaman awal atau meminta arahan fasilitator.

#### UX02 Akses pencarian awal

**Prioritas.** P1 Tinggi

**Kebutuhan pengguna.** Pengguna membutuhkan kejelasan tempat memulai pencarian agar dapat bertindak tanpa menebak fungsi elemen halaman.

**Fungsi yang diusulkan.** Sistem menampilkan akses pencarian utama dengan label Kata kunci dan Cari yang konsisten.

**Kriteria penerimaan.** Pengguna dapat mengenali tempat memasukkan kata kunci dan memulai pencarian tanpa membuka menu yang tidak terkait atau meminta arahan.

#### UX03 Petunjuk isian Advanced Search

**Prioritas.** P1 Tinggi

**Kebutuhan pengguna.** Pengguna membutuhkan pemahaman fungsi dan cara mengisi kolom agar dapat memasukkan kriteria dengan yakin.

**Fungsi yang diusulkan.** Sistem menyediakan label, penjelasan, contoh, dan status wajib atau opsional pada tiap kolom Advanced Search.

**Kriteria penerimaan.** Pengguna dapat menjelaskan fungsi kolom dan mengisinya sesuai petunjuk tanpa arahan. Petunjuk tetap terbaca saat pengguna mengetik.

### Kebutuhan produk lanjutan

#### UX04 Penyesuaian kriteria pencarian

**Prioritas.** P1 Tinggi

**Kebutuhan pengguna.** Pengguna membutuhkan arah untuk mempersempit dan menyesuaikan pencarian agar hasil sesuai kebutuhan referensi.

**Fungsi yang diusulkan.** Sistem menyediakan akses Advanced Search, petunjuk, tindakan Terapkan pencarian, dan Ubah kriteria.

**Kriteria penerimaan.** Dari halaman hasil, pengguna dapat menemukan Advanced Search, menerapkan kriteria sesuai skenario, lalu mengubahnya tanpa arahan.

#### UX05 Konteks hasil pencarian

**Prioritas.** P2 Sedang

**Kebutuhan pengguna.** Pengguna membutuhkan konteks pencarian yang jelas untuk memahami hasil dan menentukan penyesuaian.

**Fungsi yang diusulkan.** Sistem menampilkan kata kunci atau kriteria aktif pada hasil dan memperbaruinya setelah pencarian berubah.

**Kriteria penerimaan.** Pengguna dapat menyebutkan kata kunci atau kriteria aktif secara benar setelah pencarian awal dan setelah perubahan pencarian.

#### UX06 Tindakan setelah hasil muncul

**Prioritas.** P1 Tinggi

**Kebutuhan pengguna.** Pengguna membutuhkan kejelasan pilihan langkah setelah hasil muncul agar dapat melanjutkan sesuai tujuan.

**Fungsi yang diusulkan.** Sistem menyediakan label tindakan melihat detail, mencari ulang, dan Advanced Search pada halaman hasil.

**Kriteria penerimaan.** Pengguna dapat memilih tindakan yang sesuai skenario pada halaman hasil tanpa mencoba menu yang tidak terkait atau meminta arahan.

#### UX07 Dashboard

**Prioritas.** P2, ditambahkan atas permintaan pengguna setelah rilis awal.

**Kebutuhan pengguna.** Pengguna ingin melihat ringkasan koleksi dan membuka dokumentasi eksperimen dari satu halaman.

**Fungsi yang diusulkan.** Menu **Dashboard** membuka halaman dengan jumlah karya contoh, jumlah program studi, rentang tahun, dan jumlah karya per jenis. Jenis karya dapat dipilih untuk membuka hasil dengan filter yang sesuai. Sediakan akses ke Koleksi, Advanced Search, dan keenam dokumen masukan Eksperimen 2 versi berjalan di GitHub. Tautan Change log dan Hasil pengujian berada di area riwayat pengerjaan.

**Kriteria penerimaan.** Ringkasan sesuai dengan data contoh, navigasi dan tautan dokumen dapat dipakai dengan keyboard, serta tampilan terbaca pada lebar 320 px. Bagian dokumen masukan menampilkan enam dokumen.

### Ketentuan label dan font

Bagian pencarian dengan kriteria tambahan menggunakan label **Advanced Search** pada navigasi, tautan, tombol akses, breadcrumb, dan judul bagiannya. Label ini menggantikan Pencarian lanjutan. Tindakan **Cari**, **Terapkan pencarian**, **Ubah kriteria**, dan **Lihat detail** tetap memakai istilah tersebut.

Seluruh teks antarmuka menggunakan **DM Sans**, termasuk judul beranda, judul bagian, judul hasil, judul detail karya, label, isi, dan tombol. Font ini sama dengan font judul karya pada daftar hasil yang dijadikan contoh oleh pengguna. Font cadangan adalah Arial dan sans-serif. Tidak menggunakan Times New Roman atau font serif lainnya. Ukuran dan bobot teks boleh berbeda untuk menjaga hierarki dan keterbacaan pada desktop serta ponsel.

### Batas implementasi eksperimen

Hasil berupa prototipe web dengan beranda, Dashboard, hasil pencarian, Advanced Search, dan detail karya. Koleksi menggunakan data contoh yang diberi penanda.

Rilis pembanding pada tag `eksperimen-2-v1` memakai kebutuhan UX01–UX06 yang sama dengan Eksperimen 1 versi 1.1. UX07 berlaku mulai revisi ini. Kebutuhan di Eksperimen 2 diperinci oleh UX-SPEC.md, DESIGN-SYSTEM.md, INTERACTION-SPEC.md, ACCEPTANCE-CRITERIA.md, dan AGENTS.md.

---

## Project file

Aplikasi ini adalah aplikasi web statis yang ditulis dengan HTML, CSS, dan JavaScript (ES modules) tanpa framework, ditambah server lokal Node.js untuk menjalankannya di komputer. Proyek ini tidak memakai PHP maupun server database. Sesuai batas PRD, prototipe tidak terhubung ke database UMM; 12 karya contoh disimpan di `dist/data.json`.

| File | Fungsi |
| --- | --- |
| [dist/index.html](dist/index.html) | Kerangka halaman, navigasi, dan footer |
| [dist/app.js](dist/app.js) | Pengendali state dan rute halaman |
| [dist/core/model.js](dist/core/model.js) | Pencocokan, validasi, dan pembacaan kriteria dari URL |
| [dist/ui/components.js](dist/ui/components.js) | Komponen UI: kotak pencarian, chip, kartu karya, form |
| [dist/ui/pages.js](dist/ui/pages.js) | Halaman beranda, hasil, Advanced Search, dan detail |
| [dist/ui/dashboard.js](dist/ui/dashboard.js) | Halaman Dashboard |
| [dist/data.json](dist/data.json) | Data 12 karya contoh (pengganti database) |
| [dist/styles.css](dist/styles.css) | Token desain, tampilan, dan tata letak responsif |
| [server.mjs](server.mjs) | Server lokal |
| [tests/](tests/) | Tes logika, browser, warna, serta kontrol dataset dan hasil |

## Cara mencoba

Buka **Dashboard** untuk melihat ringkasan koleksi dan memilih hasil per jenis karya. Panel **Dokumen masukan** memuat keenam spesifikasi yang dipakai dalam Eksperimen 2.

1. Cari **usability** dari beranda: muncul empat karya.
2. Ubah kata kunci menjadi **machine learning** dari halaman hasil: muncul satu karya.
3. Buka **Advanced Search**, kosongkan kata kunci, lalu isi penulis **Nadia**, tahun **2024–2024**, program **Informatika**, jenis **Artikel**.
4. Pratinjau menunjukkan satu karya. Pilih **Terapkan pencarian** untuk membuka hasil.
5. Coba **Ubah kriteria** lalu **Batal**, atau hapus satu chip kriteria.
6. Buka **Lihat detail** lalu **Kembali ke hasil**. Kriteria tetap tersimpan.

**Kosongkan isian** hanya membersihkan draft. **Hapus filter** di hasil mempertahankan kata kunci. **Reset pencarian** membersihkan seluruh kriteria.

## Menjalankan di komputer

Diperlukan Node.js; diverifikasi pada Node 24.22.1. Aplikasi tidak memerlukan pemasangan paket.

```sh
npm start
```

Buka http://127.0.0.1:4174 dari browser. Jalankan dari folder proyek, bukan dengan membuka `index.html` melalui `file://`. Untuk port lain di PowerShell:

```powershell
$env:PORT = '4175'
npm start
```

## Pengujian

```sh
npm test
node tests/design-check.mjs
```

Pada versi 1.1, 12 tes logika dan 22 pemeriksaan browser lulus, termasuk T21–T23 untuk Dashboard. Tes browser memerlukan Playwright pada lingkungan pengujian dan server lokal yang aktif:

```sh
node tests/browser-check.mjs
```

`PLAYWRIGHT_ENTRY` dapat menunjuk berkas `playwright/index.mjs` dan `BROWSER_EXECUTABLE` dapat menunjuk Chrome. `BASE_URL` dapat diisi bila port berubah. Dependensi ini hanya untuk pemeriksaan, bukan penggunaan aplikasi.

Pemeriksaan kontrol terhadap Eksperimen 1:

```sh
node tests/baseline-parity.mjs
```

Perintah terakhir membaca commit pembanding `eksperimen-1-v1.1` dari repositori `eksperimen-1-repository-umm` di sebelah folder ini. `BASELINE_ROOT` dapat menentukan lokasi repositori A lain.

## Deployment

Aplikasi berupa file statis di folder `dist/`. Branch `gh-pages` berisi salinan isi `dist/` dan dipublikasikan oleh GitHub Pages ke https://mecaaww.github.io/rekayasa-interaksi-eksperimen-2-umm/. Setelah aplikasi di `dist/` diubah, perbarui juga branch `gh-pages` agar situsnya ikut berubah.

Repository GitHub ini bersifat publik. Hosting awal yang dikonfigurasi di `.openai/hosting.json` bersifat privat dan hanya bisa dibuka dengan akun pemilik.

## Catatan eksperimen

- [Hasil pengujian teknis](catatan/HASIL-EKSPERIMEN.md)
- [Perbandingan teramati A/B](catatan/PERBANDINGAN-A-B.md)
- [Prompt dan iterasi](catatan/PROMPT-DAN-ITERASI.md)
- [Panduan uji responden](catatan/PANDUAN-UJI-RESPONDEN.md)
- [Sumber dan adaptasi](catatan/SUMBER.md)

## Struktur dan batas

- `PRD.md`, empat dokumen UX Skill, dan `AGENTS.md`: enam dokumen input. Hash versi 1.0 tercatat di `catatan/input-manifest.json` dan tersimpan di tag `eksperimen-2-v1`. Versi 1.1 menambahkan Dashboard. Isi `PRD.md` sama dengan bagian PRD di README ini.
- `CHANGELOG.md`: riwayat perubahan per versi beserta tanggal dan jamnya.
- `dist/`: aplikasi statis dan 12 karya fiktif.
- `tests/`: tes logika, browser, warna, serta kontrol dataset dan hasil.
- `catatan/`: sumber, iterasi, laporan, bukti JSON, dan screenshot.
- `server.mjs`: server lokal.

Data sama dengan Eksperimen 1. Aplikasi tidak terhubung dengan database UMM dan tidak menyediakan akun, unggah, atau unduh karya asli. DM Sans dimuat melalui Google Fonts, dengan Arial/sans-serif sebagai cadangan bila layanan font tidak tersedia. Kata kunci berada di URL bagian hash, bukan dikirim ke mesin pencarian eksternal.

Kelulusan teknis belum membuktikan kemudahan penggunaan oleh responden. Hasil uji usability U01–U04 dilaporkan pada Worksheet 13. Versi A tetap berada di repository terpisah. Rilis pembanding B ditandai `eksperimen-2-v1`, dan versi 1.1 dengan Dashboard berada di branch `main`.
