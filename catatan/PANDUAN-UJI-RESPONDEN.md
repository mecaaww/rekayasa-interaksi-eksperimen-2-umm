# Panduan Uji Usability dengan Responden

Dokumen ini menjelaskan cara uji usability untuk membandingkan Eksperimen 1 (Versi A, PRD Only) dan Eksperimen 2 (Versi B, PRD + UX Skill). Pengujian dilaksanakan pada 19 Desember 2026 untuk Worksheet 13. Hasilnya diringkas di [README](../README.md#6-perbandingan-prd-only-dan-prd--ux-skill) dan dianalisis di laporan Worksheet 13.

## 1. Metode

| Aspek | Ketentuan |
| --- | --- |
| Jenis pengujian | Uji usability tanpa moderator (*unmoderated*) melalui UXtweak |
| Responden | R1, R2, dan R3, yaitu mahasiswa yang diwawancarai pada WS 5, dengan kode responden anonim |
| Rancangan | Setiap responden mengerjakan tiga langkah yang sama pada kedua versi |
| Urutan versi | Versi A, lalu Versi B. Urutannya sama untuk semua responden karena kedua versi digabung dalam satu tugas UXtweak |
| Versi yang diuji | Versi A: https://mecaaww.github.io/rekayasa-interaksi-eksperimen-1-umm/ (versi 1.2). Versi B: https://mecaaww.github.io/rekayasa-interaksi-eksperimen-2-umm/ (versi 1.1) |
| Data | Rekaman layar, urutan halaman, klik, dan waktu. Suara dan wajah tidak direkam |

## 2. Langkah Tugas

| Langkah | Kriteria | Instruksi kepada responden | Dinyatakan berhasil jika |
| --- | --- | --- | --- |
| 1 | U01 | Cari karya tentang usability. Setelah hasilnya muncul, cari karya tentang machine learning. | Hasil kedua kata kunci terbuka, yaitu 4 karya untuk usability dan 1 karya untuk machine learning |
| 2 | U02 | Kembali ke beranda, lalu temukan artikel karya mahasiswa bernama Nadia yang terbit tahun 2024 dari Program Studi Informatika. | Responden membuka "Perancangan Antarmuka Pencarian Repository Berbasis Kebutuhan Pengguna" |
| 3a | U03 | Buka halaman hasil yang disediakan. Lihat kriteria yang sedang dipakai, lalu hapus batas program studi tanpa mengubah kriteria lain. | Hanya program studi yang terhapus |
| 3b | U04 | Buka informasi lengkap karya yang tampil, lalu kembali ke daftar hasil. | Detail karya terbuka, lalu responden kembali ke hasil dengan kriteria yang sama |

Instruksi tidak menyebutkan tombol yang harus dipilih. Yang dinilai adalah tercapainya tujuan, bukan jalur tertentu.

## 3. Penilaian

1. Setiap langkah diberi status Berhasil (B), Berhasil dengan kesulitan (BK), Gagal (G), atau Tidak dikerjakan (TK) berdasarkan rekaman.
2. Waktu dihitung sejak halaman awal langkah dibuka sampai kriteria tercapai, termasuk waktu membaca teks tugas.
3. Status otomatis UXtweak (Success atau Failure) tidak dipakai, karena hanya melihat alamat halaman saat tombol Done ditekan.
4. Masalah usability diberi tingkat keparahan Nielsen (0–4), lalu dipetakan menjadi prioritas P1 sampai P3.

Responden hanya tiga orang, sehingga angka dibaca secara deskriptif dan tidak diuji secara statistik.

## 4. Catatan Pelaksanaan

Panel tugas UXtweak hanya tampil di tab tempat studi dimulai, sedangkan halaman langkah 3 dan Versi B terbuka di tab baru. Responden harus berpindah tab untuk membaca instruksi, dan sebagian langkah terlewat. Pada pengujian berikutnya, setiap langkah sebaiknya dibuat sebagai tugas terpisah dan urutan versi dibuat bergantian.

## 5. Perubahan dari Rancangan Awal

Rancangan awal pada 17 November 2026 (commit `e84a013`) memakai fasilitator dan empat tugas. Rancangan pada 18 Desember 2026 memakai Google Form. Keduanya tidak dilaksanakan. Pengujian akhirnya memakai UXtweak agar perilaku responden dapat dilihat langsung dari rekaman, bukan dari jawaban responden.
