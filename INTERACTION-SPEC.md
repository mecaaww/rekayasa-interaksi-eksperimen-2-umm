# Interaction Specification

| Keterangan | Isi |
| --- | --- |
| Produk | Perbaikan Pencarian UMM Institutional Repository |
| Versi | 1.1 (6 Desember 2026) |
| Eksperimen | Eksperimen 2 (PRD + UX Skill) |
| Dokumen acuan | PRD.md, UX-SPEC.md, DESIGN-SYSTEM.md |
| Catatan | Penulisan dirapikan pada 18 Desember 2026 tanpa mengubah isi ketentuan |

## 1. Penyimpanan Kriteria dan Aturan Pencocokan

Kriteria yang sudah diterapkan disimpan di URL dengan tujuh parameter, yaitu `q`, `title`, `author`, `yearFrom`, `yearTo`, `program`, dan `type`. Parameter lain diabaikan. Pencocokan dilakukan dengan aturan berikut.

1. Spasi di awal dan akhir isian dihapus, lalu huruf dan spasi dinormalisasi.
2. Semua kata dalam satu isian harus ditemukan.
3. Semua kriteria digabung dengan syarat "dan" (AND).
4. Tahun awal dan tahun akhir ikut dihitung (inklusif).
5. Hasil diurutkan dari tahun terbaru, lalu judul dari A sampai Z.
6. Data yang dipakai adalah 12 karya yang identik dengan Eksperimen 1.

Aplikasi tidak memakai pencarian mirip (*fuzzy search*), peringkat baru, atau koreksi otomatis, karena algoritma repository berada di luar cakupan PRD.

Isian Advanced Search yang belum diterapkan (*draft*) dipisahkan dari kriteria yang sudah diterapkan. Saat form dibuka, isiannya diambil dari URL. Pratinjau menghitung hasil dari isian tersebut secara lokal tanpa mengubah URL, hasil sebelumnya, maupun posisi fokus.

## 2. Perilaku Setiap Tindakan

| Tindakan | Perilaku |
| --- | --- |
| Cari atau tombol Enter | Mengganti `q`, mempertahankan enam kriteria lain, lalu membuka halaman hasil |
| Advanced Search | Membuka form yang sudah berisi kriteria aktif dari halaman saat ini |
| Terapkan pencarian | Memvalidasi isian. Jika valid, seluruh isian dimasukkan ke URL dan hasil ditampilkan |
| Kosongkan isian | Mengosongkan isian dan pratinjau. URL dan kriteria semula tidak berubah |
| Batal | Kembali ke hasil dengan kriteria semula tanpa menerapkan isian |
| Hapus pada penanda kriteria | Menghapus kriteria yang dipilih, lalu memperbarui URL, daftar karya, dan jumlah hasil |
| Hapus filter | Menghapus semua kriteria selain `q` |
| Reset pencarian atau Lihat semua koleksi | Mengosongkan semua kriteria |
| Lihat detail | Membuka detail karya dengan kriteria yang ikut disimpan di URL |
| Kembali ke hasil | Menampilkan kembali hasil dengan kriteria yang sama |
| Back, Forward, atau memuat ulang browser | Menampilkan halaman sesuai URL, bukan kondisi lama |

Mengirim pencarian dengan URL yang sama tetap memperbarui hasil dan pengumuman jumlah hasil. Semua teks yang berasal dari isian atau URL di-*escape* sebelum dimasukkan ke HTML. Penanda kata yang cocok pada judul tidak boleh menyisipkan HTML dari pengguna.

## 3. Form dan Validasi

Ketujuh kolom bersifat opsional. Jika semua kolom kosong, aplikasi menampilkan seluruh koleksi. Aturan validasinya adalah sebagai berikut.

1. Tahun harus terdiri atas tepat empat angka jika diisi.
2. Tahun akhir tidak boleh lebih kecil daripada tahun awal.
3. Program studi dan jenis karya hanya menerima pilihan yang tersedia. Nilai asing dari URL ditampilkan sebagai kesalahan yang dapat diperbaiki, bukan diabaikan secara diam-diam.

Petunjuk pengisian selalu terlihat, dan pesan kesalahan ditampilkan di bawah kolom dengan atribut `aria-describedby` dan `aria-invalid`. Validasi dijalankan saat form dikirim. Setelah pesan kesalahan muncul, pesan tersebut diperbarui ketika pengguna memperbaiki isian. Pesan kesalahan tidak muncul ketika pengguna baru mulai mengetik. Jika isian tidak valid, pratinjau menampilkan teks "Periksa isian" dan tidak menampilkan jumlah hasil.

Isian lain tetap tersimpan ketika validasi gagal, dan fokus berpindah ke kolom salah yang pertama. Ringkasan kesalahan memakai `role="alert"`. Form tidak digambar ulang seluruhnya saat pengguna mengetik. Bagian yang diperbarui hanya pratinjau dan pesan kesalahan yang diperlukan.

## 4. Memuat Data dan Kegagalan

Data koleksi dibaca dari berkas lokal `data.json` melalui `fetch`. Selama data dimuat, aplikasi menampilkan teks "Memuat koleksi…" dengan status dan atribut `aria-busy`, tanpa penundaan buatan. Setelah berhasil, jumlah hasil ditampilkan dengan benar.

Jika data gagal dimuat atau formatnya tidak sesuai, aplikasi menampilkan pesan "Koleksi belum dapat dimuat" dan tombol Coba lagi. URL tetap dipertahankan agar tombol Coba lagi memulihkan pencarian yang sama. Kegagalan memuat tidak boleh ditampilkan sebagai "0 hasil".

## 5. Hasil Kosong

Jika tidak ada karya yang cocok, aplikasi menampilkan pesan "Belum ada hasil yang sesuai", kata kunci dan kriteria yang sedang dipakai, saran untuk memeriksa ejaan atau memperluas kata kunci, serta tombol untuk memulihkan pencarian. Tombol Hapus filter hanya muncul jika ada filter yang aktif. Algoritma pencarian tidak diubah untuk menangani salah ketik.

## 6. Navigasi dan Aksesibilitas

Setiap halaman memiliki satu H1, dan fokus berpindah ke konten utama setelah halaman berganti. Pengumuman `aria-live` menyampaikan jumlah hasil atau nama halaman. Setelah sebuah penanda kriteria dihapus, fokus berpindah ke kriteria berikutnya atau ke judul hasil agar pengguna keyboard tidak kehilangan posisi. Seluruh fungsi dapat dipakai dengan tombol Tab dan Enter, dan tombol bawaan HTML juga dapat ditekan dengan Spasi.

Menu aktif pada header mengikuti halaman yang sedang dibuka. Kolom pencarian tetap berlabel Kata kunci. Tautan di dalam aplikasi tidak dibuka di tab baru. Alamat halaman atau ID karya yang tidak tersedia menampilkan pesan dan tautan untuk kembali, bukan halaman kosong.

## 7. Perilaku Dashboard

Menu Dashboard membuka `#/dashboard`, menandai menu tersebut sebagai aktif, dan memakai aturan fokus yang sama dengan halaman lain. Ringkasan dihitung dari data yang sudah dimuat. Jika koleksi kosong, semua jumlah bernilai nol dan rentang tahun menampilkan teks "Belum ada". Kondisi memuat dan gagal memuat mengikuti aturan yang sama dengan halaman lain.

Tautan jenis karya membuka `#/hasil` dengan satu kriteria `type` sesuai pilihan. Akses ke semua koleksi dan ke Advanced Search dimulai dengan kriteria kosong. Tombol Back dan muat ulang membaca halaman dari URL. Tautan keenam dokumen, Change log, dan Hasil pengujian mengarah ke berkas versi terbaru di repository GitHub Eksperimen 2.
