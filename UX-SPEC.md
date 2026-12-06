# UX Specification

## Pencarian UMM Institutional Repository

Versi 1.1 · Eksperimen 2 · 6 Desember 2026

Dokumen ini merinci pengalaman untuk kebutuhan pencarian repository UMM pada PRD. Revisi 1.1 menambahkan Dashboard untuk UX07. Label fitur adalah **Advanced Search** dan font adalah **DM Sans** sesuai arahan pengguna.

## Tujuan dan dasar pengguna

| Konteks dari PRD | Kebutuhan | Respons desain |
| --- | --- | --- |
| R1 perlu kembali untuk mencari ulang | UX01 | Form Kata kunci dan Cari tetap tersedia pada hasil |
| R2 kesulitan memahami kolom lanjutan | UX03–UX04 | Label, penjelasan, contoh, status opsional, pengelompokan kolom, dan pratinjau hasil |
| R3 kesulitan memulai dan memilih tindakan berikutnya | UX02, UX05–UX06 | Pencarian utama menonjol; kriteria aktif terlihat; tindakan detail dan penyesuaian jelas |

Ini penjabaran desain dari PRD, bukan temuan wawancara baru. Sasaran: pengguna menyelesaikan tugas tanpa bantuan; pencapaian sasaran harus diuji dengan responden.

## Struktur informasi

- Beranda `#/`: mulai pencarian dan jelajahi koleksi.
- Dashboard `#/dashboard`: lihat ringkasan, buka hasil per jenis karya, atau akses dokumentasi eksperimen.
- Hasil `#/hasil`: cari ulang, lihat konteks, ubah/hapus kriteria, buka karya.
- Advanced Search `#/advanced`: susun kriteria lalu terapkan atau batalkan.
- Detail `#/karya/:id`: baca metadata dan abstrak, kembali ke hasil yang sama.

Navigasi utama menampilkan Beranda, Koleksi, Advanced Search. Menu aktif mempunyai penanda teks/garis dan `aria-current`. URL menyimpan kriteria yang telah diterapkan. Tautan Advanced Search dari halaman hasil maupun navigasi mempertahankan kriteria aktif.

## Spesifikasi halaman

### Beranda

Judul menjelaskan tujuan pencarian referensi. Form berlabel Kata kunci, petunjuk permanen dengan contoh, tombol Cari, serta akses Advanced Search. Tautan contoh kata kunci diberi judul **Coba kata kunci**, bukan klaim tren. Kartu kategori mencari pada program studi yang dipilih. Penanda data contoh tampil jelas.

### Dashboard

Tampilkan judul Dashboard dan konteks Eksperimen 2. Setelah judul, sediakan akses ke semua koleksi dan Advanced Search. Ringkasan menampilkan jumlah karya contoh, jumlah program studi, serta rentang tahun. Bagian Koleksi per jenis menampilkan jumlah dan tautan hasil masing-masing jenis.

Kelompok Dokumen masukan menjelaskan peran keenam dokumen dan memberi tautan GitHub yang bisa dibaca. Tempatkan Change log dan Hasil pengujian setelah keenam dokumen. Di ponsel, susun panel koleksi lalu panel dokumen secara vertikal. Nama file panjang dapat pindah baris.

### Hasil

Urutan: breadcrumb, form pencarian ulang, judul dan jumlah hasil, kriteria aktif, daftar karya, petunjuk langkah berikutnya. Pencarian ulang mengubah kata kunci saja; filter lainnya tetap aktif dan dijelaskan di dekat form.

Setiap kriteria ditampilkan sebagai chip berlabel, nilai lengkap, dan tombol hapus dengan nama aksesibel. **Hapus filter** menghapus kriteria tambahan serta mempertahankan kata kunci. **Reset pencarian** menghapus semuanya. Jangan menyebut filter sudah terhapus bila hasil belum ikut berubah.

Kartu karya menampilkan jenis, tahun, program studi, judul, penulis, kata kunci, dan Lihat detail. Kata yang cocok pada judul boleh ditandai tanpa mengubah pencocokan atau urutan hasil. Urutan tetap tahun terbaru lalu judul A–Z seperti baseline.

Jika hasil kosong, tampilkan kata kunci dan kriteria aktif, sarankan memeriksa ejaan atau mengurangi filter, berikan Ubah kriteria, Hapus filter jika relevan, dan Lihat semua koleksi. Jangan diam-diam mengoreksi kata kunci atau memperluas hasil.

### Advanced Search

Form memiliki dua kelompok: **Apa yang dicari** dan **Batasi koleksi**. Tujuh kolom tetap sama dengan baseline: kata kunci, judul, penulis, tahun awal, tahun akhir, program studi, jenis karya. Semuanya opsional. Petunjuk selalu terlihat, bukan hanya placeholder.

Panel ringkasan menampilkan kriteria draft dan jumlah hasil yang akan tersedia bila diterapkan. Label **Pratinjau** membedakannya dari pencarian yang sudah diterapkan. Form tidak mencari otomatis saat pengguna mengetik. Terapkan pencarian menerapkan draft, Kosongkan isian hanya membersihkan draft, Batal kembali ke hasil dengan kriteria semula.

### Detail

Judul, penulis, abstrak, kata kunci, dan panel metadata. Kembali ke hasil membawa kriteria yang sama; browser Back juga bekerja. Jangan menampilkan tombol unduh fiktif. Jelaskan bahwa berkas asli tidak tersedia pada koleksi contoh.

## Alur utama

1. Beranda → isi kata kunci → Cari → hasil.
2. Hasil → ganti kata kunci → Cari → hasil baru dengan filter tetap.
3. Hasil → Advanced Search → isi draft → lihat pratinjau → Terapkan pencarian → hasil sesuai draft.
4. Advanced Search → Batal → hasil dengan kriteria sebelumnya.
5. Hasil → hapus satu chip → jumlah, konteks, dan daftar diperbarui bersama.
6. Hasil → Lihat detail → Kembali ke hasil → konteks sebelumnya tersedia.

## Responsif dan aksesibilitas

Desktop: form dan panel pendamping dua kolom. Tablet: jarak menyempit; kolom tetap terbaca. Ponsel: satu kolom, semua kolom form lebar penuh, panel pratinjau setelah form, tombol utama mudah ditemukan. Tinggi target aksi minimum 44px. Tidak ada gulir horizontal pada 320px, 390px, 768px, atau 1440px.

Gunakan label native, pesan kesalahan dekat kolom, fokus terlihat, heading berurutan, landmark, skip link, dan pengumuman jumlah hasil. Saat submit salah, fokus ke kolom salah pertama. Saat berpindah halaman, fokus ke konten utama. Pertahankan posisi mengetik saat pratinjau diperbarui.
