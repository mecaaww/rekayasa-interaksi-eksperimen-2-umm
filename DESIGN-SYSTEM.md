# Design System

| Keterangan | Isi |
| --- | --- |
| Produk | Perbaikan Pencarian UMM Institutional Repository |
| Versi | 1.1 (6 Desember 2026) |
| Eksperimen | Eksperimen 2 (PRD + UX Skill) |
| Dokumen acuan | PRD.md, UX-SPEC.md |
| Catatan | Penulisan dirapikan pada 18 Desember 2026 tanpa mengubah isi ketentuan |

## 1. Arah Visual

Tampilan dirancang seperti portal akademik yang tenang, mudah dipindai, dan menonjolkan pencarian. Warna utama adalah marun dengan warna netral yang hangat agar identitasnya tetap sejalan dengan Eksperimen 1. Ketentuan pengguna untuk memakai font DM Sans menggantikan font Inter yang dipakai pada contoh dari dosen.

## 2. Token Warna

| Token CSS | Nilai | Pemakaian |
| --- | --- | --- |
| `--brand` | `#8e2434` | Tombol utama, tautan, dan menu aktif |
| `--brand-hover` | `#731a28` | Tombol utama saat disorot |
| `--brand-soft` | `#f9eef0` | Penanda kriteria dan latar aksen |
| `--canvas` | `#f6f5f1` | Latar halaman |
| `--surface` | `#ffffff` | Form dan kartu |
| `--ink` | `#252b2b` | Teks utama |
| `--muted` | `#58615d` | Teks pendukung |
| `--line` | `#d7dbd4` | Batas area yang tidak dapat diklik |
| `--control-line` | `#7d877f` | Batas kolom isian |
| `--danger` | `#a32235` | Pesan kesalahan |
| `--focus` | `#9b4d12` | Garis fokus |

Setiap status ditunjukkan dengan teks, tidak hanya dengan warna. Rasio kontras teks biasa minimal 4,5:1, dan setiap pasangan warna yang dipakai harus diperiksa. Penanda kata yang cocok memakai teks gelap di atas latar krem agar tetap terbaca saat dicetak.

## 3. Tipografi

Seluruh teks memakai satu keluarga font, yaitu `DM Sans, Arial, sans-serif`. Font serif tidak dipakai. Font boleh dimuat dari Google Fonts dengan cadangan font lokal.

| Peran | Desktop | Ponsel | Ketebalan | Tinggi baris |
| --- | --- | --- | --- | --- |
| Judul beranda | 48 px | 34 px | 600 | 1,15 |
| Judul halaman (H1) | 32 px | 28 px | 600 | 1,3 |
| Judul bagian (H2) | 22 px | 20 px | 600 | 1,35 |
| Judul karya | 18 px | 18 px | 600 | 1,5 |
| Isi dan kolom isian | 16 px | 16 px | 400 | 1,6 |
| Label dan metadata | 14 px | 14 px | 400–600 | 1,5 |
| Keterangan kecil | 12 px | 12 px | 400 | 1,5 |

## 4. Spasi dan Tata Letak

| Unsur | Ketentuan |
| --- | --- |
| Skala spasi | 4, 8, 12, 16, 20, 24, 32, 40, 48, dan 64 px |
| Lebar konten maksimum | 1184 px |
| Jarak tepi luar | 32 px pada desktop, 24 px pada tablet, dan 16 px pada ponsel |
| Batas ukuran layar | Ponsel di bawah 640 px, tablet 640–1023 px, dan desktop 1024 px ke atas |
| Sudut membulat | 8 px untuk kontrol, 12 px untuk panel, dan 8 px untuk penanda kriteria |

Form dua kolom hanya dipakai jika setiap kolom tetap terbaca. Pada ponsel, semua kolom disusun dalam satu kolom. Bayangan tipis hanya dipakai pada panel besar, sedangkan pemisah utama antarbagian adalah garis batas dan ruang kosong.

## 5. Komponen dan Kondisinya

1. Tombol memiliki tinggi minimal 44 px, ukuran teks 14–16 px, ketebalan 600, dan jarak samping 16 px. Tombol utama berwarna marun, tombol sekunder berwarna putih dengan garis tepi, dan tombol teks berwarna marun tanpa latar. Kondisi saat disorot, difokuskan, dinonaktifkan, dan sedang diproses semuanya ditentukan.
2. Kolom isian dan pilihan memiliki tinggi minimal 48 px, ukuran teks 16 px, garis tepi `--control-line`, dan label 14 px. Petunjuk berukuran 14 px dan selalu terlihat. Isian yang tidak valid ditandai dengan garis tepi berwarna `--danger` dan pesan teks, tidak hanya dengan warna.
3. Penanda kriteria (*chip*) berisi label dan nilai yang boleh berpindah baris, serta tombol hapus minimal 44 px dengan nama "Hapus [label]". Nilai yang panjang tidak boleh menutupi tombol hapus.
4. Kartu karya memiliki jarak dalam 24 px pada desktop dan 20 px pada ponsel. Judul karya berupa tautan, dan metadata dipisahkan dari tombol tindakan. Semua kartu memakai komponen yang sama.
5. Panel pratinjau berisi judul Pratinjau hasil, jumlah hasil, kriteria yang sedang diisi, dan keterangan bahwa kriteria belum diterapkan. Tampilannya tidak menyerupai notifikasi keberhasilan.
6. Pesan untuk hasil kosong dan kegagalan ditampilkan dalam panel di dalam halaman. Pesan kesalahan tetap tampil sampai isian diperbaiki dan tidak menutupi form.
7. Ikon berupa SVG garis dengan satu gaya, berukuran 20 px dengan ketebalan garis 1,7. Ikon hiasan diberi `aria-hidden`, sedangkan tombol tetap memiliki teks atau nama yang dapat dibaca pembaca layar.

## 6. Aksesibilitas Visual

Garis fokus memiliki tebal 3 px dengan jarak 3 px dari elemen sehingga pengguna keyboard dapat melihat posisi fokus. Animasi hanya berupa transisi 120 ms dan dinonaktifkan jika pengguna memilih `prefers-reduced-motion`. Elemen yang menempel di layar (*sticky*) tidak boleh menutupi fokus, sehingga kolom pencarian yang menempel dinonaktifkan pada ponsel. Teks dan tombol harus tetap terbaca saat tampilan diperbesar atau dibuka pada layar sempit.

## 7. Tampilan Dashboard

Bagian atas Dashboard memakai latar `--canvas` dan judul halaman (H1). Ringkasan ditampilkan dalam kartu putih dengan label 14 px dan angka berukuran 28 px atau lebih. Daftar jenis karya dan kartu dokumen ditempatkan dalam panel bergaris tepi. Judul kartu dokumen berukuran minimal 14 px, uraian singkatnya 14 px, dan semua kartu memakai garis tepi serta sudut membulat yang sama.

Tautan di dalam maupun ke luar aplikasi memiliki area klik minimal 44 px dan fokus yang terlihat. Kartu dokumen disusun dua kolom jika ruangnya cukup dan satu kolom pada ponsel. Nama berkas boleh dipenggal jika lebih panjang dari lebar kartu.
