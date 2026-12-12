# Changelog

Semua perubahan penting pada Eksperimen 2 (PRD + UX Skill) dicatat di sini, dari yang terbaru. Format mengikuti [Keep a Changelog](https://keepachangelog.com/id-ID/1.1.0/). Catatan lengkap setiap tahap ada di [catatan/PROMPT-DAN-ITERASI.md](catatan/PROMPT-DAN-ITERASI.md), dan hasil pengujian di [catatan/HASIL-EKSPERIMEN.md](catatan/HASIL-EKSPERIMEN.md).

## [Dokumentasi progres] – 2026-12-12

Tidak ada perubahan pada kode aplikasi maupun enam dokumen input. Versi aplikasi tetap 1.0.0.

Pembaruan dokumentasi dan deployment ini dikerjakan dengan Claude (Claude Code), sehingga commit-nya mencantumkan Claude sebagai co-author. Aplikasi dan enam dokumen input versi 1.0 dibuat dengan Codex pada 17 November 2026, sesuai [catatan iterasi](catatan/PROMPT-DAN-ITERASI.md). Hasil eksperimen tidak berubah.

### Ditambahkan

- `CHANGELOG.md` ini, disusun dari riwayat commit dan catatan iterasi.
- Bagian **UX Skill** di README yang mengelompokkan empat spesifikasi UX (UX-SPEC, DESIGN-SYSTEM, INTERACTION-SPEC, ACCEPTANCE-CRITERIA) beserta AGENTS.md.
- Deployment publik melalui GitHub Pages di https://mecaaww.github.io/rekayasa-interaksi-eksperimen-2-umm/. Branch `gh-pages` berisi salinan isi `dist/` versi 1.0. Hosting awal bersifat privat sehingga hanya bisa dibuka dengan akun pemilik.

### Diubah

- `README.md` kini memuat PRD lengkap dan tabel tautan progres (repo, PRD, changelog, UX Skill, AGENTS.md, source code, deployment). `PRD.md` tetap disimpan tanpa perubahan sebagai input asli eksperimen.

### Diperbaiki

- README sebelumnya menyebut repository GitHub ini privat, padahal repository ini publik. Keterangannya sudah diperbaiki.

## [1.0] – 2026-11-17 · tag `eksperimen-2-v1`

### Ditambahkan

- Tahap 0, commit `aac6293`: enam dokumen input (PRD, UX-SPEC, DESIGN-SYSTEM, INTERACTION-SPEC, ACCEPTANCE-CRITERIA, AGENTS) ditetapkan sebelum kode aplikasi ditulis. Strukturnya mengikuti contoh dosen, sedangkan isinya khusus repository UMM. Dataset 12 karya disalin identik dari Eksperimen 1 versi 1.1.
- Tahap 1, commit `b1c178f`: implementasi baru yang terpisah dari kode Eksperimen 1. Isinya model pencarian dan validasi (`dist/core/model.js`), komponen UI, halaman, dan pengendali state. Advanced Search memiliki pratinjau draft, validasi, dan tombol Batal. Halaman hasil memiliki chip kriteria yang bisa dihapus satu per satu, serta kondisi loading, gagal muat dengan coba lagi, dan hasil kosong.
- Tahap 2–3, commit `e84a013`: 12 unit test, 19 skenario browser untuk T01–T20, pemeriksaan kontras 22 pasangan warna, dan kontrol baseline (12 data identik dan 16.800 kombinasi pencarian memberi hasil yang sama dengan Eksperimen 1). Disertai screenshot pada lebar 320, 390, 768, dan 1440 px, laporan hasil, perbandingan A/B, dan panduan uji responden.

### Diperbaiki

- Harness tes, bukan aplikasi: skenario keyboard T16 sempat gagal karena perpindahan hash mempertahankan posisi fokus, sehingga reload ditambahkan di awal skenario. Posisi awal screenshot juga distandarkan ke atas halaman. Kode aplikasi tidak direvisi setelah commit `b1c178f`.

### Belum dilakukan

- Uji responden U01–U04 masih **Not Tested** karena belum ada responden nyata.
