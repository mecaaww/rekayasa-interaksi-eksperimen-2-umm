# Changelog

Semua perubahan penting pada Eksperimen 2 (PRD + UX Skill) dicatat di sini, dari yang terbaru. Format mengikuti [Keep a Changelog](https://keepachangelog.com/id-ID/1.1.0/). Catatan lengkap setiap tahap ada di [catatan/PROMPT-DAN-ITERASI.md](catatan/PROMPT-DAN-ITERASI.md), dan hasil pengujian di [catatan/HASIL-EKSPERIMEN.md](catatan/HASIL-EKSPERIMEN.md).

## Riwayat update

Tanggal dan jam diambil dari waktu commit Git, dalam WIB (UTC+7). Rinciannya ada di bagian versi di bawah tabel.

| Tanggal | Jam | Commit | Versi | Isi update |
| --- | --- | --- | --- | --- |
| 17 Nov 2026 | 19.22 | `aac6293` | 1.0 | Enam dokumen input (PRD, UX Skill, AGENTS) ditetapkan sebelum kode; dataset disalin dari Eksperimen 1 |
| 17 Nov 2026 | 19.28 | `b1c178f` | 1.0 | Implementasi aplikasi dari enam dokumen |
| 17 Nov 2026 | 23.12 | `e84a013` | 1.0, tag `eksperimen-2-v1` | Pengujian T01–T20, bukti, laporan, perbandingan A/B, dan panduan uji responden |
| 6 Des 2026 | 22.57 | `4266aec` | 1.1 | Enam dokumen direvisi ke versi 1.1 untuk Dashboard (UX07, T21–T23) sebelum kode |
| 6 Des 2026 | 23.05 | `4f3028b` | 1.1 | Halaman Dashboard, pemeriksaan T21–T23, bukti tampilan, dan kontrol baseline |
| 12 Des 2026 | 10.10 | `35205bf` | Dokumentasi progres | README berisi PRD lengkap dan bagian UX Skill, CHANGELOG dibuat |
| 12 Des 2026 | 10.11 | `83b6e3f` (branch `gh-pages`) | Dokumentasi progres | Deployment publik ke GitHub Pages |
| 12 Des 2026 | 10.16 | `b2d1cdb` | Dokumentasi progres | Keterangan AI yang dipakai untuk pembaruan dokumentasi |
| 12 Des 2026 | 10.20 | – | Dokumentasi progres | Tabel riwayat update ini |
| 17 Des 2026 | 15.51 | `102bb53` | Sinkronisasi | Update Dashboard 6 Desember digabung dengan dokumentasi 12 Desember; README disusun ulang dari PRD versi 1.2 |
| 17 Des 2026 | 15.52 | `31dc4e4` (branch `gh-pages`) | Sinkronisasi | GitHub Pages diperbarui ke versi 1.1 yang memuat Dashboard |
| 17 Des 2026 | 16.17 | – | Sinkronisasi | Baris 17 Desember pada tabel ini |
| 18 Des 2026 | 20.22 | – | Sinkronisasi | Branch `main` disamakan dengan versi terbaru sehingga link repository menampilkan versi yang sama dengan website; baris ini ditambahkan |

Jarak antara commit `b1c178f` (19.28) dan `e84a013` (23.12) sudah termasuk jeda, jadi bukan durasi kerja aktif. Lihat `catatan/waktu-pengerjaan.json`.

## [Sinkronisasi] – 2026-12-18

Tidak ada perubahan pada kode aplikasi maupun enam dokumen input. Pembaruan ini dikerjakan dengan Claude (Claude Code).

### Diubah

- Branch `main` disamakan dengan branch `final/sinkron-dashboard` secara fast-forward, tanpa menulis ulang riwayat commit. Link repository kini langsung menampilkan versi 1.1 yang sama dengan website.

## [Sinkronisasi] – 2026-12-17

Tidak ada perubahan pada kode aplikasi maupun enam dokumen input. Pembaruan ini dikerjakan dengan Claude (Claude Code).

### Diubah

- Update Dashboard 6 Desember, yang sebelumnya hanya tersimpan di komputer pengguna, digabungkan dengan dokumentasi 12 Desember melalui merge commit. Riwayat commit lama tidak ditulis ulang.
- `README.md` kini memuat PRD versi 1.2, tabel tautan untuk setiap dokumen yang diminta, bagian **Project file**, dan bagian **Perbandingan PRD Only dan PRD + UX Skill**. Aplikasi tidak memakai PHP maupun server database; data contoh disimpan di `dist/data.json`.
- GitHub Pages diperbarui ke versi 1.1 sehingga menu Dashboard ikut tampil.

## [Dokumentasi progres] – 2026-12-12

Tidak ada perubahan pada kode aplikasi maupun enam dokumen input. Pembaruan ini dibuat dari salinan di GitHub, yang saat itu masih versi 1.0.0 karena update Dashboard 6 Desember belum di-push.

Pembaruan dokumentasi dan deployment ini dikerjakan dengan Claude (Claude Code), sehingga commit-nya mencantumkan Claude sebagai co-author. Aplikasi dan enam dokumen input versi 1.0 dibuat dengan Codex pada 17 November 2026, sesuai [catatan iterasi](catatan/PROMPT-DAN-ITERASI.md). Hasil eksperimen tidak berubah.

### Ditambahkan

- `CHANGELOG.md` ini, disusun dari riwayat commit dan catatan iterasi.
- Bagian **UX Skill** di README yang mengelompokkan empat spesifikasi UX (UX-SPEC, DESIGN-SYSTEM, INTERACTION-SPEC, ACCEPTANCE-CRITERIA) beserta AGENTS.md.
- Deployment publik melalui GitHub Pages di https://mecaaww.github.io/rekayasa-interaksi-eksperimen-2-umm/. Branch `gh-pages` berisi salinan isi `dist/` versi 1.0. Hosting awal bersifat privat sehingga hanya bisa dibuka dengan akun pemilik.

### Diubah

- `README.md` kini memuat PRD lengkap dan tabel tautan progres (repo, PRD, changelog, UX Skill, AGENTS.md, source code, deployment). `PRD.md` tetap disimpan tanpa perubahan sebagai input asli eksperimen.

### Diperbaiki

- README sebelumnya menyebut repository GitHub ini privat, padahal repository ini publik. Keterangannya sudah diperbaiki.

## [1.1] – 2026-12-06

Revisi atas permintaan pengguna (tahap 4).

### Ditambahkan

- Commit `4266aec`: keenam dokumen direvisi sebelum kode Dashboard dibuat. PRD naik ke versi 1.2 dengan kebutuhan **UX07 Dashboard**. UX-SPEC, DESIGN-SYSTEM, INTERACTION-SPEC, ACCEPTANCE-CRITERIA (kriteria T21–T23), dan AGENTS naik ke versi 1.1.
- Commit `4f3028b`: halaman **Dashboard** (`dist/ui/dashboard.js`) yang menampilkan jumlah karya, jumlah program studi, rentang tahun, dan jumlah karya per jenis. Memilih jenis karya membuka hasil yang sudah terfilter. Panel Dokumen masukan menautkan keenam spesifikasi, disertai tautan Change log dan Hasil pengujian.

### Diverifikasi

- 12 tes logika dan 22 pemeriksaan browser lulus. T21–T23 memeriksa menu Dashboard, ringkasan data, akses keyboard, dan tampilan pada 1440, 768, 390, serta 320 px. Kontrol T20 kembali menemukan hasil dan urutan yang sama dengan Eksperimen 1 pada 16.800 kombinasi. Bukti ada di `catatan/bukti/dashboard/`.

## [1.0] – 2026-11-17 · tag `eksperimen-2-v1`

### Ditambahkan

- Tahap 0, commit `aac6293`: enam dokumen input (PRD, UX-SPEC, DESIGN-SYSTEM, INTERACTION-SPEC, ACCEPTANCE-CRITERIA, AGENTS) ditetapkan sebelum kode aplikasi ditulis. Strukturnya mengikuti contoh dosen, sedangkan isinya khusus repository UMM. Dataset 12 karya disalin identik dari Eksperimen 1 versi 1.1.
- Tahap 1, commit `b1c178f`: implementasi baru yang terpisah dari kode Eksperimen 1. Isinya model pencarian dan validasi (`dist/core/model.js`), komponen UI, halaman, dan pengendali state. Advanced Search memiliki pratinjau draft, validasi, dan tombol Batal. Halaman hasil memiliki chip kriteria yang bisa dihapus satu per satu, serta kondisi loading, gagal muat dengan coba lagi, dan hasil kosong.
- Tahap 2–3, commit `e84a013`: 12 unit test, 19 skenario browser untuk T01–T20, pemeriksaan kontras 22 pasangan warna, dan kontrol baseline (12 data identik dan 16.800 kombinasi pencarian memberi hasil yang sama dengan Eksperimen 1). Disertai screenshot pada lebar 320, 390, 768, dan 1440 px, laporan hasil, perbandingan A/B, dan panduan uji responden.

### Diperbaiki

- Harness tes, bukan aplikasi: skenario keyboard T16 sempat gagal karena perpindahan hash mempertahankan posisi fokus, sehingga reload ditambahkan di awal skenario. Posisi awal screenshot juga distandarkan ke atas halaman. Kode aplikasi tidak direvisi setelah commit `b1c178f`.

### Belum dilakukan

- Uji responden U01–U04 masih **Not Tested** karena belum ada responden nyata.
