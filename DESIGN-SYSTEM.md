# Design System

## Pencarian UMM Institutional Repository

Versi 1.1 · Eksperimen 2

Arah visual: portal akademik yang tenang, mudah dipindai, dan menonjolkan pencarian. Gunakan marun dan netral hangat agar identitas tetap sejalan dengan Eksperimen 1. Ketentuan pengguna **DM Sans** mengungguli font Inter pada contoh dosen.

## Token warna

| CSS token | Nilai | Pemakaian |
| --- | --- | --- |
| `--brand` | `#8e2434` | Tombol utama, tautan, navigasi aktif |
| `--brand-hover` | `#731a28` | Hover tombol utama |
| `--brand-soft` | `#f9eef0` | Chip dan latar aksen |
| `--canvas` | `#f6f5f1` | Latar halaman |
| `--surface` | `#ffffff` | Form dan kartu |
| `--ink` | `#252b2b` | Teks utama |
| `--muted` | `#58615d` | Teks pendukung |
| `--line` | `#d7dbd4` | Batas area noninteraktif |
| `--control-line` | `#7d877f` | Batas input |
| `--danger` | `#a32235` | Pesan kesalahan |
| `--focus` | `#9b4d12` | Outline fokus |

Semua status memiliki teks, tidak hanya warna. Rasio kontras teks biasa ditargetkan minimal 4.5:1; verifikasi pasangan warna yang dipakai. Highlight pencarian menggunakan teks gelap di latar krem, tetap terbaca ketika dicetak.

## Tipografi

Satu keluarga font: `DM Sans, Arial, sans-serif`. Tidak ada font serif. Google Fonts boleh digunakan dengan fallback lokal.

| Peran | Desktop | Ponsel | Bobot | Line height |
| --- | --- | --- | --- | --- |
| Judul beranda | 48px | 34px | 600 | 1.15 |
| H1 halaman | 32px | 28px | 600 | 1.3 |
| H2 bagian | 22px | 20px | 600 | 1.35 |
| Judul karya | 18px | 18px | 600 | 1.5 |
| Isi dan input | 16px | 16px | 400 | 1.6 |
| Label dan metadata | 14px | 14px | 400–600 | 1.5 |
| Caption | 12px | 12px | 400 | 1.5 |

## Spasi dan layout

Skala spasi CSS: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64px. Lebar konten maksimum 1184px. Padding luar 32px desktop, 24px tablet, 16px ponsel. Breakpoint ponsel <640px; tablet 640–1023px; desktop ≥1024px. Form dua kolom hanya bila masing-masing kolom tetap terbaca. Pada ponsel seluruh kolom menggunakan satu kolom.

Radius: kontrol 8px, panel 12px, chip 8px. Bayangan ringan hanya pada panel besar. Border dan whitespace menjadi pemisah utama.

## Komponen dan state

- **Button**: minimal tinggi 44px, teks 14–16px, bobot 600, padding horizontal 16px. Primary marun, secondary putih dengan border, ghost teks marun. Hover, focus, disabled, dan busy terdefinisi.
- **Input/select**: tinggi minimal 48px, teks 16px, border `--control-line`, label 14px. Hint 14px selalu terlihat. Invalid menambah border danger serta pesan teks, bukan warna saja.
- **Chip kriteria**: label + nilai yang bisa wrap, tombol hapus minimal 44px dengan nama “Hapus [label]”. Nilai panjang tidak boleh menutupi tombol.
- **Kartu karya**: padding 24px desktop/20px ponsel, judul berupa tautan, metadata terpisah dari tindakan. Semua kartu memakai komponen yang sama.
- **Panel pratinjau**: judul Pratinjau hasil, jumlah hasil, kriteria draft, teks belum diterapkan. Tidak menyerupai notifikasi keberhasilan.
- **Pesan**: panel inline untuk hasil kosong dan kegagalan; error tetap tampil sampai diperbaiki. Tidak menutup formulir.
- **Ikon**: SVG garis satu gaya, ukuran 20px, stroke 1.7. Ikon dekoratif `aria-hidden`; tindakan tetap memiliki teks atau nama aksesibel.

## Aturan aksesibilitas visual

Outline fokus 3px dengan offset 3px. Pengguna keyboard dapat mengenali fokus. Animasi hanya transisi 120ms dan dinonaktifkan melalui prefers-reduced-motion. Elemen sticky tidak menutupi fokus; nonaktifkan sticky pencarian di ponsel. Teks dan tombol harus tetap terbaca saat zoom/layar sempit.

## Dashboard

Header Dashboard menggunakan latar `--canvas` dan H1 halaman. Ringkasan memakai kartu putih dengan label 14px dan nilai 28px atau lebih besar. Gunakan panel berbatas untuk daftar jenis karya dan kartu dokumen. Judul kartu dokumen memakai teks 14px ke atas, uraian singkat 14px, serta border dan radius yang sama antar kartu.

Tautan internal dan eksternal memiliki target minimal 44px dan fokus yang terlihat. Susun kartu dokumen dua kolom bila ruang cukup, lalu satu kolom di ponsel. Nama file boleh dipatahkan jika melebihi lebar kartu.
