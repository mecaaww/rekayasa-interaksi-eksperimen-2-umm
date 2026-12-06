# Acceptance Criteria

## Pencarian UMM Institutional Repository

Versi 1.1 · Eksperimen 2

Kriteria berikut ditetapkan sebelum implementasi. Status pelaksanaan disimpan terpisah pada catatan/HASIL-EKSPERIMEN.md. Pass memerlukan bukti; kriteria uji responden tidak boleh diluluskan melalui pengujian teknis saja.

## Kriteria teknis

Kriteria T01–T20 memeriksa alur pencarian. T21–T23 memeriksa Dashboard pada revisi ini. Gunakan pengujian browser dan inspeksi visual untuk tata letak serta unit test untuk pencocokan dan validasi.

| ID | PRD | Given / When | Then |
| --- | --- | --- | --- |
| T01 | UX02 | Beranda, masukkan usability lalu Cari | Empat karya cocok muncul; kata kunci tampil |
| T02 | UX01 | Hasil dengan filter Informatika, ganti kata kunci menjadi machine learning lalu Enter | Satu hasil, filter Informatika tetap |
| T03 | UX03 | Buka Advanced Search dan isi salah satu kolom | Tujuh label, petunjuk, contoh, dan status Opsional terlihat selama mengisi |
| T04 | UX04 | Isi Nadia, 2024–2024, Informatika, Artikel dengan q kosong | Pratinjau satu hasil; belum mengubah URL; Terapkan menghasilkan demo-08 |
| T05 | UX04 | Ubah draft lalu Batal | Hasil dan kriteria semula tetap |
| T06 | UX04 | Kosongkan isian pada form | Semua draft kosong, pratinjau 12; belum mengubah kriteria aktif |
| T07 | UX03 | Masukkan tahun 2025–2023 atau tahun nonangka | Submit ditolak; error inline, fokus kolom salah, isian lain tetap |
| T08 | UX05 | Hapus chip Program studi pada hasil | Program hilang dari URL/konteks; q tetap; hasil diperbarui |
| T09 | UX05 | Pilih Hapus filter lalu Reset pencarian | Yang pertama mempertahankan q; yang kedua menampilkan 12 karya |
| T10 | UX06 | Buka detail lalu kembali | Metadata/abstrak sesuai karya; kriteria kembali utuh |
| T11 | UX01, UX05 | Refresh hasil; browser Back dan Forward | State dan jumlah sesuai URL, tidak tertukar dengan draft |
| T12 | UX06 | Kata kunci tidak cocok | Pesan kosong dan tindakan Ubah kriteria/Lihat semua koleksi terlihat |
| T13 | UX02 | Fetch data gagal, kemudian Coba lagi berhasil | Error bukan 0 hasil; retry memulihkan pencarian semula |
| T14 | UX05 | Cari string HTML berbahaya | Tampil sebagai teks; tidak ada markup/script tersisip |
| T15 | UX02–UX06 | Desktop 1440px, tablet 768px, ponsel 390px/320px | Tidak overflow horizontal; form/kartu/tombol terbaca |
| T16 | Semua | Navigasi dengan keyboard dan fokus | Kontrol terjangkau; fokus terlihat; label dan live status tersedia |
| T17 | Semua | Periksa empat halaman | DM Sans; label Advanced Search; token warna dan ukuran utama sesuai |
| T18 | UX04 | URL berisi tahun atau nilai select tidak sah | Error dapat diperbaiki melalui form; tidak mengklaim hasil valid |
| T19 | UX06 | Buka ID atau halaman yang tidak tersedia | Pesan tidak ditemukan dan jalan kembali berfungsi |
| T20 | UX01–UX06 | Bandingkan dataset dan logika baseline | 12 data identik; normalisasi, AND, rentang inklusif dan urutan tidak berubah |
| T21 | UX07 | Pilih Dashboard dari navigasi dan muat ulang URL | Dashboard muncul, menu aktif, dan enam dokumen masukan cocok dengan repo Eksperimen 2 |
| T22 | UX07 | Periksa ringkasan dan pilih satu jenis karya | Jumlah, program, dan rentang sesuai data. Hasil memakai jenis karya yang dipilih |
| T23 | UX07 | Periksa Dashboard dengan keyboard di desktop dan di layar 320px | Fokus terlihat, tautan dapat dipakai, dan halaman tidak melampaui lebar layar |

## Kriteria uji responden

Status awal U01–U04: **Not Tested**. Ini wajib untuk menyimpulkan keberhasilan UX, tetapi bukan syarat teknis menerbitkan prototipe agar dapat diuji.

| ID | Skenario | Catatan yang harus dikumpulkan |
| --- | --- | --- |
| U01 | Cari usability, lalu machine learning dari halaman hasil tanpa kembali ke beranda | Sukses/gagal, waktu, salah klik, bantuan |
| U02 | Cari artikel Nadia tahun 2024 dari Informatika dengan Advanced Search | Pemahaman kolom, keberhasilan filter, bantuan |
| U03 | Sebutkan kriteria aktif lalu hapus salah satu filter | Jawaban benar/salah dan perubahan hasil yang dipahami |
| U04 | Buka detail karya lalu kembali ke hasil | Keberhasilan tindakan berikutnya dan konteks yang dipertahankan |

Gunakan tugas, perangkat, dan data yang sama pada Eksperimen 1. Variasikan urutan A/B antarresponden untuk mengurangi efek belajar bila memungkinkan. Jangan menyatakan versi B lebih baik hanya berdasarkan jumlah fitur atau tampilan.

## Pelaporan rilis

Laporkan setiap ID sebagai Pass, Fail, Blocked, atau Not Tested beserta bukti. Pisahkan kelulusan teknis dari hasil responden. Catat revisi kode, durasi dengan batas pengukuran, kondisi browser, perbedaan input dokumen, serta batasan desain eksperimen.
