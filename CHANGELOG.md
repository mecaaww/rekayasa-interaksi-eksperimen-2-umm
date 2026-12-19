# Changelog

Dokumen ini mencatat perubahan pada Eksperimen 2 (PRD + UX Skill). Catatan disusun dari yang terbaru. Tanggal dan jam mengikuti waktu commit Git dalam WIB (UTC+7). Proses setiap tahap dijelaskan di [catatan/PROMPT-DAN-ITERASI.md](catatan/PROMPT-DAN-ITERASI.md), sedangkan hasil pengujian ada di [catatan/HASIL-EKSPERIMEN.md](catatan/HASIL-EKSPERIMEN.md).

## Riwayat Update

| Tanggal | Jam | Commit | Versi | Isi update |
| --- | --- | --- | --- | --- |
| 19 Des 2026 | 09.25 | – | Dokumentasi | Nomor commit pada tabel ini disesuaikan setelah pesan commit dirapikan |
| 19 Des 2026 | 09.08 | `357470f` | Dokumentasi | Hasil uji usability Worksheet 13 dengan tiga responden ditambahkan |
| 19 Des 2026 | 09.07 | `535e8e4` (branch `gh-pages`) | Pengujian | Website diterbitkan ulang tanpa kode UXtweak |
| 19 Des 2026 | 09.07 | `a2d75ce` | Pengujian | Kode UXtweak dilepas setelah pengujian selesai |
| 19 Des 2026 | 04.42 | `756d93e` (branch `gh-pages`) | Pengujian | Website diterbitkan ulang dengan kode UXtweak |
| 19 Des 2026 | 04.41 | `86e9276` | Pengujian | Kode UXtweak dipasang pada `dist/index.html` untuk uji usability |
| 19 Des 2026 | 04.02 | `4b0d040` | Dokumentasi | Identitas mahasiswa ditambahkan di awal README |
| 18 Des 2026 | 20.44 | `5a230e5` | Dokumentasi | Penulisan README, CHANGELOG, keenam dokumen masukan, dan catatan eksperimen dirapikan |
| 18 Des 2026 | 20.22 | `9a96e5a` | Dokumentasi | Branch `main` disamakan dengan versi terbaru |
| 17 Des 2026 | 16.17 | `ae999b0` | Dokumentasi | Baris 17 Desember ditambahkan pada tabel ini |
| 17 Des 2026 | 15.52 | `31dc4e4` (branch `gh-pages`) | 1.1 | Website di GitHub Pages diperbarui ke versi 1.1 yang memuat Dashboard |
| 17 Des 2026 | 15.51 | `98069f2` | 1.1 | Update Dashboard 6 Desember digabung dengan dokumentasi 12 Desember |
| 12 Des 2026 | 10.20 | `6fc6806` | Dokumentasi | Tabel riwayat update ditambahkan |
| 12 Des 2026 | 10.16 | `a225e35` | Dokumentasi | Keterangan AI yang dipakai untuk pembaruan dokumentasi ditambahkan |
| 12 Des 2026 | 10.11 | `83b6e3f` (branch `gh-pages`) | 1.0 | Website dipublikasikan melalui GitHub Pages |
| 12 Des 2026 | 10.10 | `5b36a33` | Dokumentasi | README memuat PRD lengkap dan bagian UX Skill, serta CHANGELOG dibuat |
| 6 Des 2026 | 23.05 | `4f3028b` | 1.1 | Halaman Dashboard, pemeriksaan T21–T23, bukti tampilan, dan kontrol terhadap Eksperimen 1 |
| 6 Des 2026 | 22.57 | `4266aec` | 1.1 | Keenam dokumen direvisi ke versi 1.1 untuk Dashboard (UX07 dan T21–T23) sebelum kode ditulis |
| 17 Nov 2026 | 23.12 | `e84a013` (tag `eksperimen-2-v1`) | 1.0 | Pengujian T01–T20, bukti, laporan, perbandingan A dan B, serta rencana uji responden |
| 17 Nov 2026 | 19.28 | `b1c178f` | 1.0 | Implementasi aplikasi dari keenam dokumen |
| 17 Nov 2026 | 19.22 | `aac6293` | 1.0 | Keenam dokumen masukan ditetapkan sebelum kode ditulis, dan dataset disalin dari Eksperimen 1 |

Selisih waktu antara commit `b1c178f` (19.28) dan `e84a013` (23.12) sudah termasuk jeda, sehingga bukan durasi kerja aktif. Rinciannya ada di `catatan/waktu-pengerjaan.json`. Pembaruan dokumentasi 12 Desember dibuat dari salinan di GitHub yang saat itu masih versi 1.0, karena update Dashboard 6 Desember belum di-push. Kedua jalur tersebut baru digabung pada 17 Desember.

## 19 Desember 2026: Perapian Pesan Commit

Baris co-author pada pesan commit sejak 12 Desember dihapus, sehingga nomor commit-nya berubah. Isi file, tanggal, dan urutan commit tidak berubah. Commit sebelum 12 Desember dan tag rilis tetap sama. Penggunaan Claude (Claude Code) tetap dicatat pada setiap bagian yang dikerjakannya.

## 19 Desember 2026: Uji Usability dengan Responden

Fungsi dan tampilan aplikasi tidak berubah. Pembaruan ini dikerjakan dengan Claude (Claude Code).

### Ditambahkan

- Kode UXtweak pada `dist/index.html` untuk merekam sesi uji usability Worksheet 13. Kode ini dilepas kembali setelah pengujian selesai.

### Diubah

- README bagian 6 memuat perbandingan kedua versi dari sisi pengguna.
- Status U01–U04 pada `catatan/HASIL-EKSPERIMEN.md` diisi sesuai rekaman responden.
- `catatan/PANDUAN-UJI-RESPONDEN.md` disesuaikan dengan pelaksanaan. Rencana uji dengan Google Form tidak dilaksanakan dan diganti dengan UXtweak.

## 19 Desember 2026: Identitas Mahasiswa

Tidak ada perubahan pada kode aplikasi maupun website. Pembaruan ini dikerjakan dengan Claude (Claude Code).

### Ditambahkan

- Tabel identitas mahasiswa (nama, NIM, dan kelas) di awal README.

## 18 Desember 2026: Perapian Dokumentasi dan Sinkronisasi Branch

Tidak ada perubahan pada kode aplikasi maupun website. Pembaruan ini dikerjakan dengan Claude (Claude Code).

### Diubah

- Branch `main` disamakan dengan branch `final/sinkron-dashboard` secara *fast-forward* tanpa menulis ulang riwayat commit. Link repository kini langsung menampilkan versi 1.1 yang sama dengan website.
- README disusun ulang mengikuti urutan kelengkapan tugas, yaitu PRD, Changelog, kelima dokumen UX Skill, file proyek, link website, dan perbandingan PRD Only dengan PRD + UX Skill, lalu dilengkapi daftar isi.
- Penulisan keenam dokumen masukan dirapikan. Setiap dokumen kini diawali tabel keterangan, bagiannya diberi nomor, dan kalimatnya ditulis lengkap. Isi ketentuan tidak berubah, kecuali daftar menu navigasi pada UX-SPEC yang dilengkapi dengan menu Dashboard sesuai aplikasi versi 1.1. Versi dokumen yang dipakai saat implementasi tetap tersimpan pada tag `eksperimen-2-v1` (versi 1.0) dan commit `4266aec` (versi 1.1).
- Penulisan CHANGELOG dan catatan eksperimen dirapikan. `catatan/PANDUAN-UJI-RESPONDEN.md` disesuaikan dengan pelaksanaan Worksheet 13, yaitu uji mandiri melalui Google Form dengan tiga tugas. Rancangan awal dengan empat tugas tetap tersimpan pada commit `e84a013`.

## 17 Desember 2026: Sinkronisasi Dashboard

Tidak ada perubahan pada kode aplikasi maupun enam dokumen masukan. Pembaruan ini dikerjakan dengan Claude (Claude Code).

### Diubah

- Update Dashboard 6 Desember, yang sebelumnya hanya tersimpan di komputer pengguna, digabung dengan dokumentasi 12 Desember melalui *merge commit*. Riwayat commit lama tidak ditulis ulang.
- README memuat PRD versi 1.2, tabel tautan untuk setiap dokumen yang diminta, bagian File Proyek, dan bagian Perbandingan PRD Only dan PRD + UX Skill. Aplikasi tidak memakai PHP maupun database, dan data contoh disimpan di `dist/data.json`.
- Website di GitHub Pages diperbarui ke versi 1.1 sehingga menu Dashboard ikut tampil.

## 12 Desember 2026: Dokumentasi Progres

Tidak ada perubahan pada kode aplikasi maupun enam dokumen masukan. Pembaruan ini dibuat dari salinan di GitHub yang saat itu masih versi 1.0.

Pembaruan dokumentasi dan deployment ini dikerjakan dengan Claude (Claude Code). Aplikasi dan enam dokumen masukan versi 1.0 dibuat dengan Codex pada 17 November 2026, sesuai [catatan iterasi](catatan/PROMPT-DAN-ITERASI.md). Hasil eksperimen tidak berubah.

### Ditambahkan

- Berkas `CHANGELOG.md` ini, yang disusun dari riwayat commit dan catatan iterasi.
- Bagian UX Skill di README yang mengelompokkan empat spesifikasi UX (UX-SPEC, DESIGN-SYSTEM, INTERACTION-SPEC, dan ACCEPTANCE-CRITERIA) beserta AGENTS.md.
- Deployment publik melalui GitHub Pages di https://mecaaww.github.io/rekayasa-interaksi-eksperimen-2-umm/. Branch `gh-pages` berisi salinan isi `dist/`. Hosting awal bersifat privat sehingga hanya dapat dibuka dengan akun pemilik.

### Diubah

- README memuat PRD lengkap dan tabel tautan progres. `PRD.md` tetap disimpan sebagai masukan asli eksperimen.

### Diperbaiki

- README sebelumnya menyebut repository ini privat, padahal repository ini publik. Keterangannya sudah diperbaiki.

## Versi 1.1: 6 Desember 2026

Revisi atas permintaan pengguna (tahap 4).

### Ditambahkan

- Commit `4266aec`: keenam dokumen direvisi sebelum kode Dashboard dibuat. PRD naik ke versi 1.2 dengan kebutuhan UX07 Dashboard. UX-SPEC, DESIGN-SYSTEM, INTERACTION-SPEC, ACCEPTANCE-CRITERIA (kriteria T21–T23), dan AGENTS naik ke versi 1.1.
- Commit `4f3028b`: halaman Dashboard (`dist/ui/dashboard.js`) yang menampilkan jumlah karya, jumlah program studi, rentang tahun, dan jumlah karya per jenis. Memilih jenis karya akan membuka hasil yang sudah terfilter. Panel Dokumen masukan menautkan keenam spesifikasi, disertai tautan Change log dan Hasil pengujian.

### Diverifikasi

- Dua belas tes logika dan 22 pemeriksaan browser lulus. T21–T23 memeriksa menu Dashboard, ringkasan data, akses keyboard, dan tampilan pada lebar 1440, 768, 390, dan 320 px. Kontrol T20 kembali menemukan hasil dan urutan yang sama dengan Eksperimen 1 pada 16.800 kombinasi. Buktinya ada di `catatan/bukti/dashboard/`.

## Versi 1.0: 17 November 2026

Versi awal PRD + UX Skill, ditandai dengan tag `eksperimen-2-v1`.

### Ditambahkan

- Tahap 0, commit `aac6293`: keenam dokumen masukan (PRD, UX-SPEC, DESIGN-SYSTEM, INTERACTION-SPEC, ACCEPTANCE-CRITERIA, dan AGENTS) ditetapkan sebelum kode aplikasi ditulis. Strukturnya mengikuti contoh dari dosen, sedangkan isinya khusus untuk repository UMM. Dataset 12 karya disalin identik dari Eksperimen 1 versi 1.1.
- Tahap 1, commit `b1c178f`: implementasi baru yang terpisah dari kode Eksperimen 1. Isinya model pencarian dan validasi (`dist/core/model.js`), komponen tampilan, halaman, dan pengendali kondisi aplikasi. Advanced Search memiliki pratinjau, validasi, dan tombol Batal. Halaman hasil memiliki penanda kriteria yang dapat dihapus satu per satu, serta kondisi memuat, gagal memuat dengan tombol Coba lagi, dan hasil kosong.
- Tahap 2 dan 3, commit `e84a013`: 12 unit test, 19 skenario browser untuk T01–T20, pemeriksaan kontras 22 pasangan warna, dan kontrol terhadap Eksperimen 1 (12 data identik dan 16.800 kombinasi pencarian dengan hasil yang sama). Commit ini juga memuat screenshot pada lebar 320, 390, 768, dan 1440 px, laporan hasil, perbandingan A dan B, serta rencana uji responden.

### Diperbaiki

- Perbaikan dilakukan pada skrip tes, bukan pada aplikasi. Skenario keyboard T16 sempat gagal karena perpindahan halaman mempertahankan posisi fokus, sehingga muat ulang halaman ditambahkan di awal skenario. Posisi awal screenshot juga distandarkan ke bagian atas halaman. Kode aplikasi tidak direvisi setelah commit `b1c178f`.

### Belum Dilakukan

- Uji responden U01–U04 masih berstatus Not Tested karena belum ada responden nyata.
