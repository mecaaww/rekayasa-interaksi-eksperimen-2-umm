# Product Requirements Document

Perbaikan Pencarian UMM Institutional Repository

**Versi:** kebutuhan produk 1.2, dokumentasi B 1.1

**Eksperimen:** 2 / B, dokumentasi lengkap

**Tanggal revisi:** 6 Desember 2026

## Tujuan dan pengguna

Mahasiswa menggunakan UMM Institutional Repository untuk mencari referensi tugas akhir. Perbaikan ini bertujuan agar mereka dapat memulai pencarian dengan mudah, mengganti kata kunci langsung dari halaman hasil, serta mempersempit hasil melalui Advanced Search yang mudah dipahami.

Dalam riset WS 5–7, R1 harus kembali ke halaman sebelumnya untuk mencari ulang. R2 kesulitan memahami beberapa kolom Advanced Search. R3 kesulitan menemukan cara memulai pencarian dan menentukan tindakan setelah hasil muncul.

## Cakupan dan prioritas

Cakupan meliputi halaman awal, halaman hasil, dan formulir Advanced Search. Akses ke detail karya mendukung tindakan dari halaman hasil. Perubahan akun, unggah karya, dan algoritma pencarian berada di luar cakupan perbaikan ini.

Pencarian ulang dari halaman hasil (UX01) menjadi fokus pertama karena hambatan ini muncul pada R1 dan R3. UX02, UX03, UX04, dan UX06 mendukung alur utama. Konteks hasil (UX05) merupakan kebutuhan pendukung.

## Alur yang diusulkan

Pencarian awal. Halaman awal → masukkan kata kunci → pilih Cari → tinjau hasil.

Pencarian ulang. Halaman hasil → ganti kata kunci → pilih Cari → tinjau hasil terbaru.

Advanced Search. Halaman hasil → buka Advanced Search → isi kriteria → terapkan → tinjau hasil → ubah kriteria bila perlu.

## Dasar penyusunan

WS 3 User dan Stakeholder, WS 5 User Interview versi revisi, WS 6 Empathy Map dan Persona, WS 7 User Journey, serta pemetaan kebutuhan dan User Stories di WS 8.

## Kebutuhan produk

### UX01 Pencarian ulang dari halaman hasil

**Prioritas.** P1 Fokus pertama

**Kebutuhan pengguna.** Pengguna membutuhkan cara mengganti kata kunci tanpa kembali ke halaman sebelumnya agar pencarian ulang lebih praktis.

**Fungsi yang diusulkan.** Sistem menyediakan kolom kata kunci dan tindakan Cari pada halaman hasil untuk menjalankan pencarian ulang.

**Kriteria penerimaan.** Pengguna dapat mencari dengan kata kunci baru dari halaman hasil tanpa kembali ke halaman awal atau meminta arahan fasilitator.

### UX02 Akses pencarian awal

**Prioritas.** P1 Tinggi

**Kebutuhan pengguna.** Pengguna membutuhkan kejelasan tempat memulai pencarian agar dapat bertindak tanpa menebak fungsi elemen halaman.

**Fungsi yang diusulkan.** Sistem menampilkan akses pencarian utama dengan label Kata kunci dan Cari yang konsisten.

**Kriteria penerimaan.** Pengguna dapat mengenali tempat memasukkan kata kunci dan memulai pencarian tanpa membuka menu yang tidak terkait atau meminta arahan.

### UX03 Petunjuk isian Advanced Search

**Prioritas.** P1 Tinggi

**Kebutuhan pengguna.** Pengguna membutuhkan pemahaman fungsi dan cara mengisi kolom agar dapat memasukkan kriteria dengan yakin.

**Fungsi yang diusulkan.** Sistem menyediakan label, penjelasan, contoh, dan status wajib atau opsional pada tiap kolom Advanced Search.

**Kriteria penerimaan.** Pengguna dapat menjelaskan fungsi kolom dan mengisinya sesuai petunjuk tanpa arahan. Petunjuk tetap terbaca saat pengguna mengetik.

## Kebutuhan produk lanjutan

### UX04 Penyesuaian kriteria pencarian

**Prioritas.** P1 Tinggi

**Kebutuhan pengguna.** Pengguna membutuhkan arah untuk mempersempit dan menyesuaikan pencarian agar hasil sesuai kebutuhan referensi.

**Fungsi yang diusulkan.** Sistem menyediakan akses Advanced Search, petunjuk, tindakan Terapkan pencarian, dan Ubah kriteria.

**Kriteria penerimaan.** Dari halaman hasil, pengguna dapat menemukan Advanced Search, menerapkan kriteria sesuai skenario, lalu mengubahnya tanpa arahan.

### UX05 Konteks hasil pencarian

**Prioritas.** P2 Sedang

**Kebutuhan pengguna.** Pengguna membutuhkan konteks pencarian yang jelas untuk memahami hasil dan menentukan penyesuaian.

**Fungsi yang diusulkan.** Sistem menampilkan kata kunci atau kriteria aktif pada hasil dan memperbaruinya setelah pencarian berubah.

**Kriteria penerimaan.** Pengguna dapat menyebutkan kata kunci atau kriteria aktif secara benar setelah pencarian awal dan setelah perubahan pencarian.

### UX06 Tindakan setelah hasil muncul

**Prioritas.** P1 Tinggi

**Kebutuhan pengguna.** Pengguna membutuhkan kejelasan pilihan langkah setelah hasil muncul agar dapat melanjutkan sesuai tujuan.

**Fungsi yang diusulkan.** Sistem menyediakan label tindakan melihat detail, mencari ulang, dan Advanced Search pada halaman hasil.

**Kriteria penerimaan.** Pengguna dapat memilih tindakan yang sesuai skenario pada halaman hasil tanpa mencoba menu yang tidak terkait atau meminta arahan.

### UX07 Dashboard

**Prioritas.** P2, ditambahkan atas permintaan pengguna setelah rilis awal.

**Kebutuhan pengguna.** Pengguna ingin melihat ringkasan koleksi dan membuka dokumentasi eksperimen dari satu halaman.

**Fungsi yang diusulkan.** Menu **Dashboard** membuka halaman dengan jumlah karya contoh, jumlah program studi, rentang tahun, dan jumlah karya per jenis. Jenis karya dapat dipilih untuk membuka hasil dengan filter yang sesuai. Sediakan akses ke Koleksi, Advanced Search, dan keenam dokumen masukan Eksperimen 2 versi berjalan di GitHub. Tautan Change log dan Hasil pengujian berada di area riwayat pengerjaan.

**Kriteria penerimaan.** Ringkasan sesuai dengan data contoh, navigasi dan tautan dokumen dapat dipakai dengan keyboard, serta tampilan terbaca pada lebar 320 px. Bagian dokumen masukan menampilkan enam dokumen.

## Ketentuan label dan font

Bagian pencarian dengan kriteria tambahan menggunakan label **Advanced Search** pada navigasi, tautan, tombol akses, breadcrumb, dan judul bagiannya. Label ini menggantikan Pencarian lanjutan. Tindakan **Cari**, **Terapkan pencarian**, **Ubah kriteria**, dan **Lihat detail** tetap memakai istilah tersebut.

Seluruh teks antarmuka menggunakan **DM Sans**, termasuk judul beranda, judul bagian, judul hasil, judul detail karya, label, isi, dan tombol. Font ini sama dengan font judul karya pada daftar hasil yang dijadikan contoh oleh pengguna. Font cadangan adalah Arial dan sans-serif. Tidak menggunakan Times New Roman atau font serif lainnya. Ukuran dan bobot teks boleh berbeda untuk menjaga hierarki dan keterbacaan pada desktop serta ponsel.

## Batas implementasi eksperimen

Hasil berupa prototipe web dengan beranda, Dashboard, hasil pencarian, Advanced Search, dan detail karya. Koleksi menggunakan data contoh yang diberi penanda.

Rilis pembanding pada tag `eksperimen-2-v1` memakai kebutuhan UX01–UX06 yang sama dengan Eksperimen 1 versi 1.1. UX07 berlaku mulai revisi ini. Kebutuhan di Eksperimen 2 diperinci oleh UX-SPEC.md, DESIGN-SYSTEM.md, INTERACTION-SPEC.md, ACCEPTANCE-CRITERIA.md, dan AGENTS.md.
