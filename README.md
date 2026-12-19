# Eksperimen 2: PRD + UX Skill

| Identitas | Keterangan |
| --- | --- |
| Nama | Rima Marsya Putri Sabrina |
| NIM | 202310370311425 |
| Kelas | Rekayasa Interaksi C |

Repository ini berisi prototipe perbaikan pencarian UMM Institutional Repository untuk tugas mata kuliah Rekayasa Interaksi. Pada Eksperimen 2, aplikasi dibangun oleh AI coding agent dari PRD yang sama dengan Eksperimen 1, ditambah lima dokumen UX Skill, yaitu ACCEPTANCE-CRITERIA.md, AGENTS.md, DESIGN-SYSTEM.md, INTERACTION-SPEC.md, dan UX-SPEC.md. Hasilnya dibandingkan dengan Eksperimen 1 yang hanya memakai PRD.

Versi terbaru adalah versi 1.1. Aplikasi terdiri atas halaman beranda, Dashboard, hasil pencarian, Advanced Search, dan detail karya.

- Website: https://mecaaww.github.io/rekayasa-interaksi-eksperimen-2-umm/
- Repository Eksperimen 1 (PRD Only): https://github.com/mecaaww/rekayasa-interaksi-eksperimen-1-umm

## Daftar Isi

1. [Product Requirements Document (PRD)](#1-product-requirements-document-prd)
2. [Changelog](#2-changelog)
3. [Dokumen UX Skill](#3-dokumen-ux-skill)
4. [File Proyek](#4-file-proyek)
5. [Link Website](#5-link-website)
6. [Perbandingan PRD Only dan PRD + UX Skill](#6-perbandingan-prd-only-dan-prd--ux-skill)
7. [Menjalankan di Komputer](#7-menjalankan-di-komputer)
8. [Pengujian](#8-pengujian)
9. [Batasan](#9-batasan)

Bagian 1 sampai 6 berisi kelengkapan yang diminta pada tugas, yaitu PRD dalam bentuk README, CHANGELOG.md, kelima dokumen UX Skill, file proyek, link website, dan perbandingan antara PRD Only dengan PRD + UX Skill.

## 1. Product Requirements Document (PRD)

Isi bagian ini sama dengan berkas [PRD.md](PRD.md). Kebutuhan produknya sama dengan Eksperimen 1. Perbedaannya hanya pada keterangan eksperimen, isi Dashboard, dan batas implementasi.

| Keterangan | Isi |
| --- | --- |
| Produk | Perbaikan Pencarian UMM Institutional Repository |
| Versi | Kebutuhan produk 1.2, dokumentasi Eksperimen 2 versi 1.1 |
| Eksperimen | Eksperimen 2 (PRD + UX Skill) |
| Tanggal revisi | 6 Desember 2026 |
| Catatan | Penulisan dirapikan pada 18 Desember 2026 tanpa mengubah isi kebutuhan |

### 1.1 Tujuan dan Pengguna

Mahasiswa menggunakan UMM Institutional Repository untuk mencari referensi tugas akhir. Perbaikan ini bertujuan agar mahasiswa dapat memulai pencarian dengan mudah, mengganti kata kunci langsung dari halaman hasil, dan mempersempit hasil melalui Advanced Search yang mudah dipahami.

Riset pada WS 5 sampai WS 7 menemukan tiga hambatan. R1 harus kembali ke halaman sebelumnya untuk mencari ulang. R2 kesulitan memahami beberapa kolom Advanced Search. R3 kesulitan menemukan cara memulai pencarian dan menentukan tindakan setelah hasil muncul.

### 1.2 Dasar Penyusunan

PRD ini disusun dari WS 3 (User dan Stakeholder), WS 5 (User Interview versi revisi), WS 6 (Empathy Map dan Persona), WS 7 (User Journey), serta pemetaan kebutuhan dan User Stories pada WS 8.

### 1.3 Cakupan dan Prioritas

Cakupan perbaikan meliputi halaman awal, halaman hasil, dan formulir Advanced Search. Akses ke detail karya disertakan untuk mendukung tindakan dari halaman hasil. Perubahan akun, unggah karya, dan algoritma pencarian berada di luar cakupan.

Pencarian ulang dari halaman hasil (UX01) menjadi fokus pertama karena hambatan ini dialami oleh R1 dan R3. UX02, UX03, UX04, dan UX06 mendukung alur utama, sedangkan UX05 merupakan kebutuhan pendukung. UX07 ditambahkan pada revisi 1.2.

| Kode | Kebutuhan | Prioritas |
| --- | --- | --- |
| UX01 | Pencarian ulang dari halaman hasil | P1, fokus pertama |
| UX02 | Akses pencarian awal | P1, tinggi |
| UX03 | Petunjuk isian Advanced Search | P1, tinggi |
| UX04 | Penyesuaian kriteria pencarian | P1, tinggi |
| UX05 | Konteks hasil pencarian | P2, sedang |
| UX06 | Tindakan setelah hasil muncul | P1, tinggi |
| UX07 | Dashboard | P2, sedang |

### 1.4 Alur yang Diusulkan

1. Pencarian awal: pengguna membuka halaman awal, memasukkan kata kunci, memilih Cari, lalu meninjau hasil.
2. Pencarian ulang: dari halaman hasil, pengguna mengganti kata kunci, memilih Cari, lalu meninjau hasil terbaru.
3. Advanced Search: dari halaman hasil, pengguna membuka Advanced Search, mengisi kriteria, menerapkannya, meninjau hasil, lalu mengubah kriteria bila perlu.

### 1.5 Kebutuhan Produk

#### UX01 Pencarian Ulang dari Halaman Hasil

| Aspek | Keterangan |
| --- | --- |
| Prioritas | P1, fokus pertama |
| Kebutuhan pengguna | Pengguna membutuhkan cara mengganti kata kunci tanpa kembali ke halaman sebelumnya agar pencarian ulang lebih praktis. |
| Fungsi yang diusulkan | Sistem menyediakan kolom kata kunci dan tombol Cari pada halaman hasil untuk menjalankan pencarian ulang. |
| Kriteria penerimaan | Pengguna dapat mencari dengan kata kunci baru dari halaman hasil tanpa kembali ke halaman awal atau meminta arahan fasilitator. |

#### UX02 Akses Pencarian Awal

| Aspek | Keterangan |
| --- | --- |
| Prioritas | P1, tinggi |
| Kebutuhan pengguna | Pengguna membutuhkan kejelasan tempat memulai pencarian agar dapat bertindak tanpa menebak fungsi elemen halaman. |
| Fungsi yang diusulkan | Sistem menampilkan akses pencarian utama dengan label Kata kunci dan Cari yang konsisten. |
| Kriteria penerimaan | Pengguna dapat mengenali tempat memasukkan kata kunci dan memulai pencarian tanpa membuka menu yang tidak terkait atau meminta arahan. |

#### UX03 Petunjuk Isian Advanced Search

| Aspek | Keterangan |
| --- | --- |
| Prioritas | P1, tinggi |
| Kebutuhan pengguna | Pengguna membutuhkan pemahaman tentang fungsi dan cara mengisi setiap kolom agar dapat memasukkan kriteria dengan yakin. |
| Fungsi yang diusulkan | Sistem menyediakan label, penjelasan, contoh, dan status wajib atau opsional pada setiap kolom Advanced Search. |
| Kriteria penerimaan | Pengguna dapat menjelaskan fungsi kolom dan mengisinya sesuai petunjuk tanpa arahan. Petunjuk tetap terbaca saat pengguna mengetik. |

#### UX04 Penyesuaian Kriteria Pencarian

| Aspek | Keterangan |
| --- | --- |
| Prioritas | P1, tinggi |
| Kebutuhan pengguna | Pengguna membutuhkan arahan untuk mempersempit dan menyesuaikan pencarian agar hasil sesuai dengan kebutuhan referensi. |
| Fungsi yang diusulkan | Sistem menyediakan akses ke Advanced Search, petunjuk pengisian, tombol Terapkan pencarian, dan tombol Ubah kriteria. |
| Kriteria penerimaan | Dari halaman hasil, pengguna dapat menemukan Advanced Search, menerapkan kriteria sesuai skenario, lalu mengubahnya tanpa arahan. |

#### UX05 Konteks Hasil Pencarian

| Aspek | Keterangan |
| --- | --- |
| Prioritas | P2, sedang |
| Kebutuhan pengguna | Pengguna membutuhkan konteks pencarian yang jelas untuk memahami hasil dan menentukan penyesuaian. |
| Fungsi yang diusulkan | Sistem menampilkan kata kunci atau kriteria yang sedang aktif pada halaman hasil dan memperbaruinya setelah pencarian berubah. |
| Kriteria penerimaan | Pengguna dapat menyebutkan kata kunci atau kriteria aktif dengan benar, baik setelah pencarian awal maupun setelah pencarian diubah. |

#### UX06 Tindakan setelah Hasil Muncul

| Aspek | Keterangan |
| --- | --- |
| Prioritas | P1, tinggi |
| Kebutuhan pengguna | Pengguna membutuhkan kejelasan pilihan langkah setelah hasil muncul agar dapat melanjutkan sesuai tujuan. |
| Fungsi yang diusulkan | Sistem menyediakan label tindakan untuk melihat detail, mencari ulang, dan membuka Advanced Search pada halaman hasil. |
| Kriteria penerimaan | Pengguna dapat memilih tindakan yang sesuai skenario pada halaman hasil tanpa mencoba menu yang tidak terkait atau meminta arahan. |

#### UX07 Dashboard

| Aspek | Keterangan |
| --- | --- |
| Prioritas | P2, ditambahkan atas permintaan pengguna setelah rilis awal |
| Kebutuhan pengguna | Pengguna ingin melihat ringkasan koleksi dan membuka dokumentasi eksperimen dari satu halaman. |
| Fungsi yang diusulkan | Menu Dashboard membuka halaman yang menampilkan jumlah karya contoh, jumlah program studi, rentang tahun, dan jumlah karya per jenis. Setiap jenis karya dapat dipilih untuk membuka hasil dengan filter yang sesuai. Halaman ini juga menyediakan akses ke Koleksi, Advanced Search, dan keenam dokumen masukan Eksperimen 2 versi terbaru di GitHub. Tautan Change log dan Hasil pengujian ditempatkan pada bagian riwayat pengerjaan. |
| Kriteria penerimaan | Ringkasan sesuai dengan data contoh, navigasi dan tautan dokumen dapat dipakai dengan keyboard, dan tampilan tetap terbaca pada lebar layar 320 px. Bagian dokumen masukan menampilkan enam dokumen. |

### 1.6 Ketentuan Label dan Font

Bagian pencarian dengan kriteria tambahan memakai label Advanced Search pada navigasi, tautan, tombol akses, breadcrumb, dan judul bagian. Label ini menggantikan label Pencarian lanjutan. Tombol Cari, Terapkan pencarian, Ubah kriteria, dan Lihat detail tetap memakai nama tersebut.

Seluruh teks antarmuka memakai font DM Sans, termasuk judul beranda, judul bagian, judul hasil, judul detail karya, label, isi, dan tombol. Font ini sama dengan font judul karya pada daftar hasil yang dijadikan contoh oleh pengguna. Font cadangannya adalah Arial dan sans-serif. Times New Roman dan font serif lainnya tidak digunakan. Ukuran dan ketebalan teks boleh berbeda untuk menjaga hierarki dan keterbacaan di desktop maupun ponsel.

### 1.7 Batas Implementasi

Hasil yang diharapkan berupa prototipe web dengan halaman beranda, Dashboard, hasil pencarian, Advanced Search, dan detail karya. Koleksi memakai data contoh yang diberi penanda.

Rilis pembanding pada tag `eksperimen-2-v1` memakai kebutuhan UX01–UX06 yang sama dengan Eksperimen 1 versi 1.1. Kebutuhan UX07 berlaku mulai revisi ini. Pada Eksperimen 2, kebutuhan dalam PRD ini dirinci lebih lanjut oleh UX-SPEC.md, DESIGN-SYSTEM.md, INTERACTION-SPEC.md, ACCEPTANCE-CRITERIA.md, dan AGENTS.md.

## 2. Changelog

Riwayat perubahan lengkap beserta tanggal dan jamnya dicatat di [CHANGELOG.md](CHANGELOG.md). Ringkasannya adalah sebagai berikut.

| Versi | Tanggal | Perubahan utama |
| --- | --- | --- |
| 1.0 | 17 November 2026 | Enam dokumen masukan ditetapkan sebelum kode ditulis, lalu aplikasi dibangun dan diuji dengan kriteria T01–T20 |
| 1.1 | 6 Desember 2026 | Keenam dokumen direvisi untuk kebutuhan UX07, lalu halaman Dashboard dibuat dan diuji dengan kriteria T21–T23 |
| Dokumentasi | 12–18 Desember 2026 | README dan CHANGELOG dibuat, website dipublikasikan melalui GitHub Pages, branch `main` disamakan dengan versi terbaru, dan penulisan dokumen dirapikan |

Versi 1.0 tersimpan pada tag `eksperimen-2-v1`, sedangkan versi 1.1 tersimpan pada branch `main`.

## 3. Dokumen UX Skill

Lima dokumen berikut merinci PRD menjadi ketentuan pengalaman pengguna, tampilan, interaksi, pengujian, dan cara kerja AI coding agent. Strukturnya mengikuti contoh dokumentasi dari dosen, sedangkan isinya disusun khusus untuk repository UMM. Versi 1.0 ditetapkan pada commit `aac6293` sebelum kode aplikasi ditulis. Versi 1.1 ditetapkan pada commit `4266aec` sebelum kode Dashboard dibuat.

| No. | Dokumen | Isi |
| --- | --- | --- |
| 1 | [ACCEPTANCE-CRITERIA.md](ACCEPTANCE-CRITERIA.md) | Kriteria teknis T01–T23, kriteria uji responden U01–U04, dan cara melaporkan hasil |
| 2 | [AGENTS.md](AGENTS.md) | Instruksi kerja untuk AI coding agent, yaitu dokumen yang wajib dibaca, langkah kerja, batas cakupan, dan hasil akhir yang harus diserahkan |
| 3 | [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md) | Warna, tipografi DM Sans, spasi, tata letak, komponen, aksesibilitas visual, dan tampilan Dashboard |
| 4 | [INTERACTION-SPEC.md](INTERACTION-SPEC.md) | Penyimpanan kriteria, perilaku setiap tombol, validasi form, kondisi memuat dan gagal, hasil kosong, navigasi, dan perilaku Dashboard |
| 5 | [UX-SPEC.md](UX-SPEC.md) | Dasar pengguna, struktur informasi, isi setiap halaman, alur utama, tampilan responsif, dan aksesibilitas |

## 4. File Proyek

Aplikasi ini berupa website statis yang ditulis dengan HTML, CSS, dan JavaScript (ES modules) tanpa framework. Proyek ini tidak memakai PHP maupun database. Sesuai batas pada PRD, prototipe tidak terhubung ke database UMM. Sebagai gantinya, 12 data karya contoh disimpan dalam berkas `dist/data.json`. Server lokal Node.js disediakan hanya untuk menjalankan aplikasi di komputer.

| Lokasi | Isi |
| --- | --- |
| [dist/index.html](dist/index.html) | Kerangka halaman, navigasi, dan footer |
| [dist/app.js](dist/app.js) | Pengatur kondisi aplikasi dan perpindahan halaman |
| [dist/core/model.js](dist/core/model.js) | Fungsi pencocokan, validasi, dan pembacaan kriteria dari URL |
| [dist/ui/components.js](dist/ui/components.js) | Komponen tampilan, seperti kotak pencarian, penanda kriteria, kartu karya, dan form |
| [dist/ui/pages.js](dist/ui/pages.js) | Halaman beranda, hasil, Advanced Search, dan detail karya |
| [dist/ui/dashboard.js](dist/ui/dashboard.js) | Halaman Dashboard |
| [dist/data.json](dist/data.json) | Data 12 karya contoh sebagai pengganti database |
| [dist/styles.css](dist/styles.css) | Token desain, tampilan, dan tata letak untuk desktop maupun ponsel |
| [server.mjs](server.mjs) | Server lokal tanpa paket tambahan |
| [tests/](tests/) | Tes logika, pemeriksaan browser, pemeriksaan warna, dan kontrol kesamaan data dengan Eksperimen 1 |
| [catatan/](catatan/) | Hasil pengujian, perbandingan, catatan iterasi, rencana uji responden, sumber, bukti, dan screenshot |
| [PRD.md](PRD.md) dan lima dokumen UX Skill | Enam dokumen masukan Eksperimen 2 |
| [CHANGELOG.md](CHANGELOG.md) | Riwayat perubahan beserta tanggal dan jamnya |

Isi folder `catatan/` adalah sebagai berikut.

1. [HASIL-EKSPERIMEN.md](catatan/HASIL-EKSPERIMEN.md): hasil pengujian teknis.
2. [PERBANDINGAN-A-B.md](catatan/PERBANDINGAN-A-B.md): rincian perbandingan Eksperimen 1 dan Eksperimen 2.
3. [PROMPT-DAN-ITERASI.md](catatan/PROMPT-DAN-ITERASI.md): permintaan, prompt, dan tahapan pengerjaan.
4. [PANDUAN-UJI-RESPONDEN.md](catatan/PANDUAN-UJI-RESPONDEN.md): rencana uji usability dengan responden.
5. [SUMBER.md](catatan/SUMBER.md): sumber yang dipakai dan cara adaptasinya.

## 5. Link Website

Aplikasi dapat dibuka melalui tautan berikut.

- Beranda: https://mecaaww.github.io/rekayasa-interaksi-eksperimen-2-umm/
- Dashboard: https://mecaaww.github.io/rekayasa-interaksi-eksperimen-2-umm/#/dashboard

Website ini dipublikasikan melalui GitHub Pages dari branch `gh-pages`, yang berisi salinan folder `dist/`. Konfigurasi hosting awal pada `.openai/hosting.json` bersifat privat dan hanya dapat dibuka dengan akun pemilik, sehingga tautan yang dipakai untuk tugas adalah tautan GitHub Pages di atas.

Langkah berikut dapat dipakai untuk mencoba fitur utama.

1. Dari beranda, cari kata kunci `usability`. Empat karya contoh akan muncul.
2. Di halaman hasil, ganti kata kunci menjadi `machine learning`. Satu karya akan muncul.
3. Buka Advanced Search, kosongkan kata kunci, lalu isi penulis `Nadia`, tahun `2024` sampai `2024`, program studi `Informatika`, dan jenis karya `Artikel`.
4. Panel Pratinjau menunjukkan satu karya. Pilih Terapkan pencarian untuk membuka hasilnya.
5. Coba pilih Ubah kriteria lalu Batal, atau hapus salah satu penanda kriteria pada halaman hasil.
6. Pilih Lihat detail, lalu Kembali ke hasil. Kriteria pencarian masih tersimpan.

Tombol Kosongkan isian hanya membersihkan isian form yang belum diterapkan. Tombol Hapus filter pada halaman hasil mempertahankan kata kunci, sedangkan Reset pencarian menghapus seluruh kriteria. Halaman Dashboard menampilkan ringkasan koleksi dan tautan ke keenam dokumen masukan.

## 6. Perbandingan PRD Only dan PRD + UX Skill

Kedua eksperimen memakai produk yang sama, kebutuhan UX01–UX07 yang sama, 12 data karya contoh yang sama, serta label, font, dan teknologi yang sama. Hasil pencarian keduanya juga identik pada 16.800 kombinasi pencarian yang diuji. Dengan demikian, perbedaan di bawah ini berasal dari dokumen masukan dan hasil implementasi agen.

| Aspek | Eksperimen 1 (PRD Only) | Eksperimen 2 (PRD + UX Skill) |
| --- | --- | --- |
| Dokumen masukan | PRD.md | PRD.md, UX-SPEC.md, DESIGN-SYSTEM.md, INTERACTION-SPEC.md, ACCEPTANCE-CRITERIA.md, dan AGENTS.md |
| Aturan tampilan | Ditentukan sendiri oleh agen saat implementasi | Token warna dan komponen sudah ditetapkan di DESIGN-SYSTEM.md sebelum kode ditulis |
| Aturan interaksi | Diterjemahkan langsung oleh agen dari kebutuhan PRD | Isian sementara, tombol Batal, penghapusan kriteria, penyimpanan di URL, dan perpindahan fokus sudah dirinci di INTERACTION-SPEC.md |
| Form Advanced Search | Label, petunjuk, dan penerapan kriteria | Kolom dikelompokkan dan dilengkapi pratinjau jumlah hasil serta kriteria yang belum diterapkan |
| Kriteria aktif | Ringkasan kriteria dengan tombol ubah dan reset | Penanda kriteria yang dapat dihapus satu per satu |
| Kondisi pencarian | Hasil, hasil kosong, dan validasi tahun | Kondisi memuat, gagal memuat dengan tombol Coba lagi, isian tidak valid, dan hasil kosong dibedakan |
| Dashboard | Ringkasan koleksi dan satu dokumen masukan (PRD) | Ringkasan koleksi dan enam dokumen masukan |
| Verifikasi teknis | 10 tes logika dan 16 pemeriksaan browser | 12 tes logika, 22 pemeriksaan browser, kontrol kesamaan data dan hasil, serta pemeriksaan 22 pasangan warna |

Jumlah tes pada kedua eksperimen berbeda karena cakupan spesifikasinya berbeda. Oleh karena itu, angka tersebut tidak dapat dibaca sebagai skor kualitas. Eksperimen 2 juga dikerjakan setelah Eksperimen 1 oleh agen yang sama, sehingga perbedaan hasil tidak dapat dianggap hanya berasal dari jumlah dokumen masukan. Rincian perbandingan ada di [catatan/PERBANDINGAN-A-B.md](catatan/PERBANDINGAN-A-B.md).

Perbandingan dari sisi pengguna diperoleh dari uji usability Worksheet 13 pada 19 Desember 2026. Tiga responden mengerjakan langkah yang sama pada kedua versi melalui UXtweak, dan keberhasilannya dinilai dari rekaman.

| Langkah | Eksperimen 1 (Versi A) | Eksperimen 2 (Versi B) |
| --- | --- | --- |
| 1. Mencari ulang dari halaman hasil | 3 dari 3 berhasil, median 42 detik | 2 dari 3 berhasil, median 19,5 detik |
| 2. Menemukan artikel tertentu | 3 dari 3 berhasil, median 24 detik | 3 dari 3 berhasil, median 15 detik |
| 3a. Menghapus satu kriteria | 2 dari 3 berhasil dengan kesulitan, 1 gagal | 1 gagal, 2 tidak dikerjakan |
| 3b. Membuka detail, lalu kembali ke hasil | Tidak dikerjakan | Tidak dikerjakan |

Versi B lebih cepat pada langkah 1 dan 2, tetapi semua responden mengerjakan Versi A lebih dulu, sehingga sudah mengenal tugasnya. Langkah 3 pada Versi B juga belum diselesaikan, sehingga tombol hapus per kriteria belum terbukti membantu. Berdasarkan data ini, belum dapat disimpulkan versi mana yang lebih baik bagi pengguna.

## 7. Menjalankan di Komputer

Aplikasi memerlukan Node.js dan tidak memerlukan pemasangan paket. Pengujian dilakukan pada Node.js 24.22.1. Jalankan perintah berikut dari folder proyek.

```sh
npm start
```

Setelah itu, buka http://127.0.0.1:4174 di browser. Berkas `dist/index.html` tidak dapat dibuka langsung sebagai `file://` karena aplikasi memakai JavaScript modules.

Jika port tersebut sedang dipakai aplikasi lain, tentukan port melalui `PORT`. Contoh pada PowerShell:

```powershell
$env:PORT = '4175'
npm start
```

## 8. Pengujian

Tes logika dan pemeriksaan warna dijalankan dengan perintah berikut.

```sh
npm test
node tests/design-check.mjs
```

Pada versi 1.1, sebanyak 12 tes logika dan 22 pemeriksaan browser lulus, termasuk T21–T23 untuk Dashboard. Pemeriksaan browser memerlukan Playwright dan server lokal yang sedang berjalan.

```sh
node tests/browser-check.mjs
```

Lokasi Playwright dapat diatur melalui `PLAYWRIGHT_ENTRY`, lokasi Chrome melalui `BROWSER_EXECUTABLE`, dan alamat server melalui `BASE_URL` bila port berubah. Paket tersebut hanya diperlukan untuk pemeriksaan, bukan untuk menjalankan aplikasi.

Kesamaan data dan hasil pencarian dengan Eksperimen 1 diperiksa dengan perintah berikut.

```sh
node tests/baseline-parity.mjs
```

Perintah ini membaca commit pembanding `eksperimen-1-v1.1` dari folder `eksperimen-1-repository-umm` yang berada di samping folder ini. Lokasi lain dapat ditentukan melalui `BASELINE_ROOT`.

## 9. Batasan

Aplikasi ini adalah prototipe antarmuka untuk eksperimen akademik, bukan situs resmi UMM. Datanya sama dengan Eksperimen 1 dan seluruhnya merupakan data contoh. Aplikasi tidak terhubung ke database UMM dan tidak menyediakan akun pengguna, unggah karya, maupun unduh dokumen asli.

Font DM Sans dimuat dari Google Fonts dengan Arial dan sans-serif sebagai cadangan. Kata kunci hanya disimpan pada bagian hash URL dan tidak dikirim ke mesin pencari eksternal. Selama uji usability Worksheet 13 pada 19 Desember 2026, website sempat memuat kode UXtweak untuk merekam sesi responden. Kode tersebut sudah dilepas setelah pengujian selesai.

Hash keenam dokumen versi 1.0 tercatat di `catatan/input-manifest.json`. Isi `PRD.md` sama dengan bagian PRD pada README ini.

Kelulusan tes teknis belum membuktikan bahwa aplikasi mudah digunakan oleh responden. Kriteria U01–U04 diuji oleh tiga responden pada Worksheet 13, dan hasil setiap kriteria ada di [HASIL-EKSPERIMEN.md](catatan/HASIL-EKSPERIMEN.md#3-kriteria-uji-responden).
