# UX Specification

| Keterangan | Isi |
| --- | --- |
| Produk | Perbaikan Pencarian UMM Institutional Repository |
| Versi | 1.1 (6 Desember 2026) |
| Eksperimen | Eksperimen 2 (PRD + UX Skill) |
| Dokumen acuan | PRD.md |
| Dokumen terkait | DESIGN-SYSTEM.md, INTERACTION-SPEC.md, ACCEPTANCE-CRITERIA.md |
| Catatan | Penulisan dirapikan pada 18 Desember 2026 tanpa mengubah isi ketentuan |

## 1. Tujuan Dokumen

Dokumen ini menjabarkan kebutuhan pencarian repository UMM pada PRD menjadi rancangan pengalaman pengguna. Isinya mencakup dasar pengguna, struktur informasi, isi setiap halaman, alur utama, tampilan responsif, dan aksesibilitas. Revisi 1.1 menambahkan halaman Dashboard untuk kebutuhan UX07. Sesuai arahan pengguna, fitur pencarian dengan kriteria tambahan memakai label Advanced Search dan seluruh teks memakai font DM Sans.

## 2. Dasar Pengguna

Tabel berikut menghubungkan hambatan responden pada PRD dengan kebutuhan dan rancangan yang dipilih.

| Hambatan dari PRD | Kebutuhan | Rancangan |
| --- | --- | --- |
| R1 harus kembali ke halaman sebelumnya untuk mencari ulang | UX01 | Kolom Kata kunci dan tombol Cari tetap tersedia di halaman hasil |
| R2 kesulitan memahami kolom Advanced Search | UX03, UX04 | Setiap kolom memiliki label, penjelasan, contoh, dan status opsional. Kolom dikelompokkan dan dilengkapi pratinjau hasil |
| R3 kesulitan memulai pencarian dan memilih tindakan berikutnya | UX02, UX05, UX06 | Pencarian utama dibuat menonjol, kriteria aktif selalu terlihat, dan tindakan untuk membuka detail serta mengubah pencarian dibuat jelas |

Rancangan di atas merupakan penjabaran dari PRD dan tidak menambah temuan wawancara baru. Sasarannya adalah pengguna dapat menyelesaikan tugas tanpa bantuan. Tercapai atau tidaknya sasaran ini harus dibuktikan melalui pengujian dengan responden.

## 3. Struktur Informasi

| Halaman | Alamat | Kegunaan |
| --- | --- | --- |
| Beranda | `#/` | Memulai pencarian dan menjelajahi koleksi |
| Dashboard | `#/dashboard` | Melihat ringkasan koleksi, membuka hasil per jenis karya, dan membuka dokumentasi eksperimen |
| Hasil | `#/hasil` | Mencari ulang, melihat kriteria aktif, mengubah atau menghapus kriteria, dan membuka karya |
| Advanced Search | `#/advanced` | Menyusun kriteria, lalu menerapkan atau membatalkannya |
| Detail karya | `#/karya/:id` | Membaca metadata dan abstrak, lalu kembali ke hasil yang sama |

Navigasi utama berisi menu Beranda, Dashboard, Koleksi, dan Advanced Search. Menu yang sedang aktif diberi penanda berupa teks dan garis, serta atribut `aria-current`. Kriteria yang sudah diterapkan disimpan di URL. Tautan Advanced Search, baik dari halaman hasil maupun dari navigasi, tetap membawa kriteria yang sedang aktif.

## 4. Spesifikasi Halaman

### 4.1 Beranda

Judul halaman menjelaskan bahwa halaman ini dipakai untuk mencari referensi. Form pencarian memiliki label Kata kunci, petunjuk yang selalu terlihat beserta contoh, tombol Cari, dan akses ke Advanced Search. Contoh kata kunci diberi judul Coba kata kunci, bukan disebut sebagai kata kunci yang sedang populer. Kartu kategori menjalankan pencarian pada program studi yang dipilih. Keterangan bahwa koleksi berisi data contoh ditampilkan dengan jelas.

### 4.2 Dashboard

Halaman ini menampilkan judul Dashboard dan keterangan bahwa halaman merupakan bagian dari Eksperimen 2. Setelah judul, tersedia akses ke semua koleksi dan ke Advanced Search. Bagian ringkasan menampilkan jumlah karya contoh, jumlah program studi, dan rentang tahun. Bagian Koleksi per jenis menampilkan jumlah karya dan tautan ke hasil untuk setiap jenis karya.

Bagian Dokumen masukan menjelaskan peran keenam dokumen dan menautkannya ke GitHub agar dapat dibaca. Tautan Change log dan Hasil pengujian ditempatkan setelah keenam dokumen tersebut. Pada ponsel, panel koleksi dan panel dokumen disusun dari atas ke bawah. Nama berkas yang panjang boleh berpindah baris.

### 4.3 Hasil Pencarian

Isi halaman disusun dengan urutan breadcrumb, form pencarian ulang, judul dan jumlah hasil, kriteria aktif, daftar karya, lalu petunjuk langkah berikutnya. Pencarian ulang hanya mengubah kata kunci. Filter lain tetap aktif, dan hal ini dijelaskan di dekat form.

Setiap kriteria aktif ditampilkan sebagai penanda (*chip*) yang berisi label, nilai lengkap, dan tombol hapus dengan nama yang dapat dibaca oleh pembaca layar. Tombol Hapus filter menghapus semua kriteria tambahan dan mempertahankan kata kunci. Tombol Reset pencarian menghapus semuanya. Sistem tidak boleh menyatakan filter sudah terhapus jika hasilnya belum ikut berubah.

Kartu karya menampilkan jenis karya, tahun, program studi, judul, penulis, kata kunci, dan tombol Lihat detail. Kata yang cocok pada judul boleh ditandai, asalkan tidak mengubah cara pencocokan maupun urutan hasil. Urutan hasil tetap sama dengan Eksperimen 1, yaitu tahun terbaru terlebih dahulu, lalu judul dari A sampai Z.

Jika tidak ada hasil, halaman tetap menampilkan kata kunci dan kriteria aktif, menyarankan pengguna memeriksa ejaan atau mengurangi filter, dan menyediakan tombol Ubah kriteria, Hapus filter (jika ada filter), serta Lihat semua koleksi. Sistem tidak mengoreksi kata kunci atau memperluas hasil secara diam-diam.

### 4.4 Advanced Search

Form dibagi menjadi dua kelompok, yaitu Apa yang dicari dan Batasi koleksi. Ketujuh kolomnya sama dengan Eksperimen 1, yaitu kata kunci, judul, penulis, tahun awal, tahun akhir, program studi, dan jenis karya. Semua kolom bersifat opsional. Petunjuk pengisian selalu terlihat dan tidak hanya ditulis sebagai *placeholder*.

Panel ringkasan menampilkan kriteria yang sedang diisi beserta jumlah hasil yang akan muncul jika kriteria tersebut diterapkan. Label Pratinjau membedakan panel ini dari pencarian yang sudah diterapkan. Form tidak menjalankan pencarian secara otomatis saat pengguna mengetik. Tombol Terapkan pencarian menerapkan isian, tombol Kosongkan isian hanya membersihkan isian, dan tombol Batal kembali ke hasil dengan kriteria semula.

### 4.5 Detail Karya

Halaman detail menampilkan judul, penulis, abstrak, kata kunci, dan panel metadata. Tombol Kembali ke hasil membawa pengguna ke hasil dengan kriteria yang sama, dan tombol Back pada browser juga berfungsi. Halaman ini tidak menampilkan tombol unduh palsu, melainkan menjelaskan bahwa berkas asli tidak tersedia pada koleksi contoh.

## 5. Alur Utama

1. Beranda: pengguna mengisi kata kunci dan memilih Cari, lalu hasil muncul.
2. Hasil: pengguna mengganti kata kunci dan memilih Cari, lalu hasil baru muncul dengan filter yang tetap aktif.
3. Hasil ke Advanced Search: pengguna mengisi kriteria, melihat pratinjau, lalu memilih Terapkan pencarian. Hasil muncul sesuai isian.
4. Advanced Search: pengguna memilih Batal, lalu kembali ke hasil dengan kriteria sebelumnya.
5. Hasil: pengguna menghapus satu penanda kriteria, lalu jumlah hasil, kriteria aktif, dan daftar karya diperbarui bersamaan.
6. Hasil ke detail: pengguna memilih Lihat detail, lalu Kembali ke hasil. Kriteria sebelumnya masih tersedia.

## 6. Tampilan Responsif

| Ukuran layar | Ketentuan |
| --- | --- |
| Desktop | Form dan panel pendamping disusun dalam dua kolom |
| Tablet | Jarak antarelemen menyempit, tetapi setiap kolom tetap terbaca |
| Ponsel | Tampilan satu kolom, semua kolom form selebar layar, panel pratinjau ditempatkan setelah form, dan tombol utama mudah ditemukan |

Tinggi minimum setiap target tindakan adalah 44 px. Tidak boleh ada gulir horizontal pada lebar layar 320 px, 390 px, 768 px, maupun 1440 px.

## 7. Aksesibilitas

Form memakai label bawaan HTML, dan pesan kesalahan ditempatkan di dekat kolom yang salah. Fokus selalu terlihat, heading disusun berurutan, dan halaman memiliki *landmark*, *skip link*, serta pengumuman jumlah hasil. Jika form dikirim dengan isian yang salah, fokus berpindah ke kolom salah yang pertama. Saat berpindah halaman, fokus berpindah ke konten utama. Posisi kursor saat mengetik tetap dipertahankan ketika pratinjau diperbarui.
