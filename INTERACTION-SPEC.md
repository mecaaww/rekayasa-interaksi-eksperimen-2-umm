# Interaction Specification

## Pencarian UMM Institutional Repository

Versi 1.1 · Eksperimen 2

Referensi: PRD.md, UX-SPEC.md, DESIGN-SYSTEM.md.

## State dan pencocokan

State diterapkan disimpan dalam URL: `q`, `title`, `author`, `yearFrom`, `yearTo`, `program`, `type`. Parameter lain diabaikan. Trim spasi tepi; normalisasi huruf dan spasi untuk pencocokan. Semua kata dalam satu isian harus ditemukan. Gabungkan kriteria dengan AND. Tahun awal/akhir inklusif. Urutan tahun terbaru, lalu judul A–Z. Gunakan dataset 12 karya yang identik dengan baseline. Tidak ada fuzzy search, ranking baru, atau koreksi otomatis karena algoritma repository di luar cakupan PRD.

Draft Advanced Search berbeda dari state diterapkan. Membuka form mengisi draft dari URL. Pratinjau menghitung draft secara lokal tanpa mengubah URL, hasil sebelumnya, atau fokus.

## Tabel tindakan

| Tindakan | Perilaku |
| --- | --- |
| Cari atau Enter | Ganti q; pertahankan enam kriteria lain; pindah ke hasil |
| Advanced Search | Buka form berisi kriteria aktif dari halaman saat ini |
| Terapkan pencarian | Validasi; jika valid masukkan seluruh draft ke URL dan tampilkan hasil |
| Kosongkan isian | Kosongkan draft dan pratinjau; URL/kriteria semula tetap |
| Batal | Kembali ke hasil memakai kriteria semula; draft tidak diterapkan |
| Hapus chip | Hapus kriteria yang dipilih, perbarui URL, daftar dan jumlah |
| Hapus filter | Hapus seluruh kriteria selain q |
| Reset pencarian / Lihat semua koleksi | Kosongkan semua kriteria |
| Lihat detail | Sertakan kriteria pada URL detail |
| Kembali ke hasil | Pulihkan hasil dengan kriteria yang sama |
| Browser Back/Forward/reload | Render state dari URL; jangan menampilkan state lama |

Submit pada URL sama tetap memperbarui hasil dan pengumuman. Semua teks dari isian/URL di-escape sebelum dimasukkan ke HTML. Highlight judul tidak boleh menyisipkan HTML dari pengguna.

## Form dan validasi

Ketujuh kolom opsional. Semua kosong menampilkan semua koleksi. Tahun harus tepat empat angka bila diisi; tahun akhir tidak boleh sebelum tahun awal. Program dan jenis karya hanya menerima opsi tersedia; URL dengan nilai asing menghasilkan validasi yang bisa diperbaiki, bukan otomatis diabaikan.

Tampilkan hint permanen serta error inline dengan aria-describedby dan aria-invalid. Validasi saat submit; setelah error muncul, memperbaiki kolom memperbarui error. Jangan memunculkan error agresif ketika pengguna baru mulai mengetik. Pratinjau dengan draft tidak valid menampilkan “Periksa isian” dan tidak mengklaim jumlah hasil sah.

Input lain tetap tersimpan saat validasi gagal. Fokus kolom salah pertama saat submit. Error summary menggunakan role alert. Hindari rerender seluruh form ketika mengetik; hanya perbarui area pratinjau dan error yang diperlukan.

## Loading dan kegagalan

Dataset dibaca dari `data.json` lokal melalui fetch. Selama memuat, tampilkan teks “Memuat koleksi…” dengan status dan aria-busy. Tidak ada penundaan buatan. Setelah berhasil, tampilkan jumlah yang benar. Jika fetch gagal atau format data tidak sesuai, tampilkan “Koleksi belum dapat dimuat” dan **Coba lagi**. Pertahankan URL agar retry memulihkan pencarian yang sama. Jangan mengubah kegagalan menjadi “0 hasil”.

## Hasil kosong

Tampilkan “Belum ada hasil yang sesuai”, konteks saat ini, saran periksa ejaan/perluas kata kunci, dan tindakan pemulihan. Hapus filter hanya tampil bila ada filter. Tidak perlu mengubah algoritma pencarian untuk menyelesaikan typo pengguna.

## Navigasi dan aksesibilitas

Setiap halaman memiliki satu H1 dan fokus konten utama setelah perubahan rute. Pengumuman aria-live memberi jumlah hasil atau nama halaman. Aksi hapus chip memulihkan fokus ke kriteria berikutnya atau judul hasil agar keyboard tidak kehilangan posisi. Seluruh fungsi dapat dipakai dengan Tab dan Enter; tombol native mendukung Space.

Header menu aktif mengikuti halaman. Kolom pencarian tetap berlabel Kata kunci. URL internal tidak memakai tab baru. Halaman/rute atau ID karya yang tidak ada menampilkan pesan dan tautan pulang, bukan halaman kosong.

## Dashboard

Menu Dashboard membuka `#/dashboard`, menandai menu aktif, dan memakai aturan fokus halaman yang sama. Hitung ringkasan dari dataset yang telah dimuat. Saat koleksi kosong, jumlah bernilai nol dan rentang tahun menampilkan “Belum ada”. State memuat dan gagal memuat mengikuti aturan yang sama dengan halaman lain.

Tautan jenis karya membuka `#/hasil` dengan satu kriteria `type` yang dipilih. Akses ke semua koleksi dan Advanced Search memulai pencarian dengan kriteria kosong. Kembali dan refresh membaca rute dari URL. Tautan keenam dokumen, Change log, dan hasil pengujian mengarah ke file versi berjalan di repo GitHub Eksperimen 2.
