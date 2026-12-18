# Product Requirements Document

| Keterangan | Isi |
| --- | --- |
| Produk | Perbaikan Pencarian UMM Institutional Repository |
| Versi | Kebutuhan produk 1.2, dokumentasi Eksperimen 2 versi 1.1 |
| Eksperimen | Eksperimen 2 (PRD + UX Skill) |
| Tanggal revisi | 6 Desember 2026 |
| Catatan | Penulisan dirapikan pada 18 Desember 2026 tanpa mengubah isi kebutuhan |

## 1. Tujuan dan Pengguna

Mahasiswa menggunakan UMM Institutional Repository untuk mencari referensi tugas akhir. Perbaikan ini bertujuan agar mahasiswa dapat memulai pencarian dengan mudah, mengganti kata kunci langsung dari halaman hasil, dan mempersempit hasil melalui Advanced Search yang mudah dipahami.

Riset pada WS 5 sampai WS 7 menemukan tiga hambatan. R1 harus kembali ke halaman sebelumnya untuk mencari ulang. R2 kesulitan memahami beberapa kolom Advanced Search. R3 kesulitan menemukan cara memulai pencarian dan menentukan tindakan setelah hasil muncul.

## 2. Dasar Penyusunan

PRD ini disusun dari WS 3 (User dan Stakeholder), WS 5 (User Interview versi revisi), WS 6 (Empathy Map dan Persona), WS 7 (User Journey), serta pemetaan kebutuhan dan User Stories pada WS 8.

## 3. Cakupan dan Prioritas

Cakupan perbaikan meliputi halaman awal, halaman hasil, dan formulir Advanced Search. Akses ke detail karya disertakan untuk mendukung tindakan dari halaman hasil. Perubahan akun, unggah karya, dan algoritma pencarian berada di luar cakupan.

Pencarian ulang dari halaman hasil (UX01) menjadi fokus pertama karena hambatan ini dialami oleh R1 dan R3. UX02, UX03, UX04, dan UX06 mendukung alur utama, sedangkan UX05 merupakan kebutuhan pendukung. UX07 ditambahkan pada revisi 1.2.

| Kode | Kebutuhan | Prioritas |
| --- | --- | --- |
| UX01 | Pencarian ulang dari halaman hasil | P1, fokus pertama |
| UX02 | Akses pencarian awal | P1, tinggi |
| UX03 | Petunjuk isian Advanced Search | P1, tinggi |
| UX04 | Penyesuaian kriteria pencarian | P1, tinggi |
| UX05 | Konteks hasil pencarian | P2, sedang |
| UX06 | Tindakan setelah hasil muncul | P1, tinggi |
| UX07 | Dashboard | P2, sedang |

## 4. Alur yang Diusulkan

1. Pencarian awal: pengguna membuka halaman awal, memasukkan kata kunci, memilih Cari, lalu meninjau hasil.
2. Pencarian ulang: dari halaman hasil, pengguna mengganti kata kunci, memilih Cari, lalu meninjau hasil terbaru.
3. Advanced Search: dari halaman hasil, pengguna membuka Advanced Search, mengisi kriteria, menerapkannya, meninjau hasil, lalu mengubah kriteria bila perlu.

## 5. Kebutuhan Produk

### UX01 Pencarian Ulang dari Halaman Hasil

| Aspek | Keterangan |
| --- | --- |
| Prioritas | P1, fokus pertama |
| Kebutuhan pengguna | Pengguna membutuhkan cara mengganti kata kunci tanpa kembali ke halaman sebelumnya agar pencarian ulang lebih praktis. |
| Fungsi yang diusulkan | Sistem menyediakan kolom kata kunci dan tombol Cari pada halaman hasil untuk menjalankan pencarian ulang. |
| Kriteria penerimaan | Pengguna dapat mencari dengan kata kunci baru dari halaman hasil tanpa kembali ke halaman awal atau meminta arahan fasilitator. |

### UX02 Akses Pencarian Awal

| Aspek | Keterangan |
| --- | --- |
| Prioritas | P1, tinggi |
| Kebutuhan pengguna | Pengguna membutuhkan kejelasan tempat memulai pencarian agar dapat bertindak tanpa menebak fungsi elemen halaman. |
| Fungsi yang diusulkan | Sistem menampilkan akses pencarian utama dengan label Kata kunci dan Cari yang konsisten. |
| Kriteria penerimaan | Pengguna dapat mengenali tempat memasukkan kata kunci dan memulai pencarian tanpa membuka menu yang tidak terkait atau meminta arahan. |

### UX03 Petunjuk Isian Advanced Search

| Aspek | Keterangan |
| --- | --- |
| Prioritas | P1, tinggi |
| Kebutuhan pengguna | Pengguna membutuhkan pemahaman tentang fungsi dan cara mengisi setiap kolom agar dapat memasukkan kriteria dengan yakin. |
| Fungsi yang diusulkan | Sistem menyediakan label, penjelasan, contoh, dan status wajib atau opsional pada setiap kolom Advanced Search. |
| Kriteria penerimaan | Pengguna dapat menjelaskan fungsi kolom dan mengisinya sesuai petunjuk tanpa arahan. Petunjuk tetap terbaca saat pengguna mengetik. |

### UX04 Penyesuaian Kriteria Pencarian

| Aspek | Keterangan |
| --- | --- |
| Prioritas | P1, tinggi |
| Kebutuhan pengguna | Pengguna membutuhkan arahan untuk mempersempit dan menyesuaikan pencarian agar hasil sesuai dengan kebutuhan referensi. |
| Fungsi yang diusulkan | Sistem menyediakan akses ke Advanced Search, petunjuk pengisian, tombol Terapkan pencarian, dan tombol Ubah kriteria. |
| Kriteria penerimaan | Dari halaman hasil, pengguna dapat menemukan Advanced Search, menerapkan kriteria sesuai skenario, lalu mengubahnya tanpa arahan. |

### UX05 Konteks Hasil Pencarian

| Aspek | Keterangan |
| --- | --- |
| Prioritas | P2, sedang |
| Kebutuhan pengguna | Pengguna membutuhkan konteks pencarian yang jelas untuk memahami hasil dan menentukan penyesuaian. |
| Fungsi yang diusulkan | Sistem menampilkan kata kunci atau kriteria yang sedang aktif pada halaman hasil dan memperbaruinya setelah pencarian berubah. |
| Kriteria penerimaan | Pengguna dapat menyebutkan kata kunci atau kriteria aktif dengan benar, baik setelah pencarian awal maupun setelah pencarian diubah. |

### UX06 Tindakan setelah Hasil Muncul

| Aspek | Keterangan |
| --- | --- |
| Prioritas | P1, tinggi |
| Kebutuhan pengguna | Pengguna membutuhkan kejelasan pilihan langkah setelah hasil muncul agar dapat melanjutkan sesuai tujuan. |
| Fungsi yang diusulkan | Sistem menyediakan label tindakan untuk melihat detail, mencari ulang, dan membuka Advanced Search pada halaman hasil. |
| Kriteria penerimaan | Pengguna dapat memilih tindakan yang sesuai skenario pada halaman hasil tanpa mencoba menu yang tidak terkait atau meminta arahan. |

### UX07 Dashboard

| Aspek | Keterangan |
| --- | --- |
| Prioritas | P2, ditambahkan atas permintaan pengguna setelah rilis awal |
| Kebutuhan pengguna | Pengguna ingin melihat ringkasan koleksi dan membuka dokumentasi eksperimen dari satu halaman. |
| Fungsi yang diusulkan | Menu Dashboard membuka halaman yang menampilkan jumlah karya contoh, jumlah program studi, rentang tahun, dan jumlah karya per jenis. Setiap jenis karya dapat dipilih untuk membuka hasil dengan filter yang sesuai. Halaman ini juga menyediakan akses ke Koleksi, Advanced Search, dan keenam dokumen masukan Eksperimen 2 versi terbaru di GitHub. Tautan Change log dan Hasil pengujian ditempatkan pada bagian riwayat pengerjaan. |
| Kriteria penerimaan | Ringkasan sesuai dengan data contoh, navigasi dan tautan dokumen dapat dipakai dengan keyboard, dan tampilan tetap terbaca pada lebar layar 320 px. Bagian dokumen masukan menampilkan enam dokumen. |

## 6. Ketentuan Label dan Font

Bagian pencarian dengan kriteria tambahan memakai label Advanced Search pada navigasi, tautan, tombol akses, breadcrumb, dan judul bagian. Label ini menggantikan label Pencarian lanjutan. Tombol Cari, Terapkan pencarian, Ubah kriteria, dan Lihat detail tetap memakai nama tersebut.

Seluruh teks antarmuka memakai font DM Sans, termasuk judul beranda, judul bagian, judul hasil, judul detail karya, label, isi, dan tombol. Font ini sama dengan font judul karya pada daftar hasil yang dijadikan contoh oleh pengguna. Font cadangannya adalah Arial dan sans-serif. Times New Roman dan font serif lainnya tidak digunakan. Ukuran dan ketebalan teks boleh berbeda untuk menjaga hierarki dan keterbacaan di desktop maupun ponsel.

## 7. Batas Implementasi

Hasil yang diharapkan berupa prototipe web dengan halaman beranda, Dashboard, hasil pencarian, Advanced Search, dan detail karya. Koleksi memakai data contoh yang diberi penanda.

Rilis pembanding pada tag `eksperimen-2-v1` memakai kebutuhan UX01–UX06 yang sama dengan Eksperimen 1 versi 1.1. Kebutuhan UX07 berlaku mulai revisi ini. Pada Eksperimen 2, kebutuhan dalam PRD ini dirinci lebih lanjut oleh UX-SPEC.md, DESIGN-SYSTEM.md, INTERACTION-SPEC.md, ACCEPTANCE-CRITERIA.md, dan AGENTS.md.
