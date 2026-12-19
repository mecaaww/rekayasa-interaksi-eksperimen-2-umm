# Acceptance Criteria

| Keterangan | Isi |
| --- | --- |
| Produk | Perbaikan Pencarian UMM Institutional Repository |
| Versi | 1.1 (6 Desember 2026) |
| Eksperimen | Eksperimen 2 (PRD + UX Skill) |
| Dokumen acuan | PRD.md, UX-SPEC.md, DESIGN-SYSTEM.md, INTERACTION-SPEC.md |
| Catatan | Penulisan dirapikan pada 18 Desember 2026 tanpa mengubah isi kriteria |

## 1. Ketentuan Umum

Kriteria dalam dokumen ini ditetapkan sebelum implementasi. Status pelaksanaannya dicatat terpisah di [catatan/HASIL-EKSPERIMEN.md](catatan/HASIL-EKSPERIMEN.md). Sebuah kriteria hanya dinyatakan lulus (Pass) jika ada buktinya. Kriteria uji responden tidak boleh dinyatakan lulus hanya berdasarkan pengujian teknis.

## 2. Kriteria Teknis

Kriteria T01–T20 memeriksa alur pencarian, sedangkan T21–T23 memeriksa Dashboard yang ditambahkan pada revisi 1.1. Tata letak diperiksa dengan pengujian browser dan pengamatan visual. Pencocokan dan validasi diperiksa dengan unit test.

| Kode | Kebutuhan PRD | Kondisi dan tindakan | Hasil yang diharapkan |
| --- | --- | --- | --- |
| T01 | UX02 | Dari beranda, isi `usability`, lalu pilih Cari | Empat karya yang cocok muncul dan kata kunci ditampilkan |
| T02 | UX01 | Pada hasil dengan filter Informatika, ganti kata kunci menjadi `machine learning`, lalu tekan Enter | Satu hasil muncul dan filter Informatika tetap aktif |
| T03 | UX03 | Buka Advanced Search dan isi salah satu kolom | Tujuh label, petunjuk, contoh, dan status Opsional tetap terlihat selama mengisi |
| T04 | UX04 | Dengan kata kunci kosong, isi Nadia, tahun 2024–2024, Informatika, dan Artikel | Pratinjau menunjukkan satu hasil tanpa mengubah URL. Setelah Terapkan pencarian, hasilnya adalah demo-08 |
| T05 | UX04 | Ubah isian, lalu pilih Batal | Hasil dan kriteria semula tidak berubah |
| T06 | UX04 | Pilih Kosongkan isian pada form | Semua isian kosong dan pratinjau menunjukkan 12 karya, tanpa mengubah kriteria aktif |
| T07 | UX03 | Isi tahun 2025–2023 atau tahun berisi huruf | Pengiriman ditolak, pesan kesalahan muncul di dekat kolom, fokus pindah ke kolom yang salah, dan isian lain tetap ada |
| T08 | UX05 | Hapus penanda Program studi pada halaman hasil | Program studi hilang dari URL dan kriteria aktif, kata kunci tetap ada, dan hasil diperbarui |
| T09 | UX05 | Pilih Hapus filter, lalu Reset pencarian | Hapus filter mempertahankan kata kunci, sedangkan Reset pencarian menampilkan 12 karya |
| T10 | UX06 | Buka detail karya, lalu kembali | Metadata dan abstrak sesuai dengan karya, dan kriteria kembali utuh |
| T11 | UX01, UX05 | Muat ulang halaman hasil, lalu tekan Back dan Forward | Kondisi dan jumlah hasil sesuai URL, tidak tertukar dengan isian yang belum diterapkan |
| T12 | UX06 | Cari kata kunci yang tidak cocok dengan karya mana pun | Pesan hasil kosong serta tombol Ubah kriteria dan Lihat semua koleksi terlihat |
| T13 | UX02 | Buat pemuatan data gagal, lalu pilih Coba lagi hingga berhasil | Kegagalan tidak ditampilkan sebagai 0 hasil, dan Coba lagi memulihkan pencarian semula |
| T14 | UX05 | Cari teks yang berisi kode HTML berbahaya | Teks tampil apa adanya tanpa ada markup atau script yang tersisip |
| T15 | UX02–UX06 | Buka pada desktop 1440 px, tablet 768 px, serta ponsel 390 px dan 320 px | Tidak ada gulir horizontal, dan form, kartu, serta tombol tetap terbaca |
| T16 | Semua | Gunakan aplikasi dengan keyboard | Semua kontrol dapat dijangkau, fokus terlihat, serta label dan status langsung tersedia |
| T17 | Semua | Periksa empat halaman utama | Font DM Sans, label Advanced Search, serta token warna dan ukuran utama sesuai ketentuan |
| T18 | UX04 | Buka URL dengan tahun atau pilihan yang tidak sah | Kesalahan dapat diperbaiki melalui form, dan aplikasi tidak menampilkan hasil seolah-olah valid |
| T19 | UX06 | Buka ID karya atau halaman yang tidak tersedia | Pesan tidak ditemukan dan tautan untuk kembali berfungsi |
| T20 | UX01–UX06 | Bandingkan data dan logika pencarian dengan Eksperimen 1 | Ke-12 data identik, serta normalisasi, syarat AND, rentang tahun inklusif, dan urutan hasil tidak berubah |
| T21 | UX07 | Pilih Dashboard dari navigasi, lalu muat ulang URL | Dashboard muncul, menu aktif, dan enam dokumen masukan sesuai dengan repository Eksperimen 2 |
| T22 | UX07 | Periksa ringkasan, lalu pilih satu jenis karya | Jumlah karya, program studi, dan rentang tahun sesuai data, serta hasil memakai jenis karya yang dipilih |
| T23 | UX07 | Periksa Dashboard dengan keyboard pada desktop dan layar 320 px | Fokus terlihat, tautan dapat dipakai, dan halaman tidak melebihi lebar layar |

## 3. Kriteria Uji Responden

Status awal U01–U04 adalah Not Tested. Hasil uji pada 19 Desember 2026 dicatat di [HASIL-EKSPERIMEN.md](catatan/HASIL-EKSPERIMEN.md#3-kriteria-uji-responden). Kriteria ini wajib dipenuhi untuk menyimpulkan keberhasilan UX, tetapi tidak menjadi syarat teknis untuk menerbitkan prototipe agar dapat diuji.

| Kode | Skenario | Data yang dikumpulkan |
| --- | --- | --- |
| U01 | Cari `usability`, lalu cari `machine learning` dari halaman hasil tanpa kembali ke beranda | Berhasil atau gagal, waktu, salah klik, dan bantuan yang diberikan |
| U02 | Cari artikel karya Nadia tahun 2024 dari Program Studi Informatika dengan Advanced Search | Pemahaman terhadap kolom, keberhasilan memakai filter, dan bantuan yang diberikan |
| U03 | Sebutkan kriteria yang sedang aktif, lalu hapus salah satu filter | Ketepatan jawaban dan pemahaman terhadap perubahan hasil |
| U04 | Buka detail karya, lalu kembali ke hasil | Keberhasilan tindakan dan kriteria yang tetap tersimpan |

Tugas, perangkat, dan data yang dipakai harus sama dengan Eksperimen 1. Jika memungkinkan, urutan versi A dan B divariasikan antarresponden untuk mengurangi efek belajar. Versi B tidak boleh dinyatakan lebih baik hanya karena memiliki lebih banyak fitur atau tampilan yang berbeda.

## 4. Pelaporan Hasil

Setiap kode kriteria dilaporkan dengan status Pass, Fail, Blocked, atau Not Tested beserta buktinya. Kelulusan teknis dilaporkan terpisah dari hasil uji responden. Laporan juga mencatat revisi kode, durasi pengerjaan beserta batas pengukurannya, kondisi browser, perbedaan dokumen masukan, dan keterbatasan rancangan eksperimen.
