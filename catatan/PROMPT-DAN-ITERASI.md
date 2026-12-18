# Prompt dan Tahapan Pengerjaan Eksperimen 2

Dokumen ini mencatat permintaan pengguna, prompt yang dipakai, dan tahapan pengerjaan Eksperimen 2. Kutipan permintaan pengguna ditulis apa adanya.

## 1. Permintaan Pengguna

"OK, sekarang lanjut eksperimen 2."

Arahan dari percakapan sebelumnya tetap berlaku, yaitu topik repository UMM, label Advanced Search, font DM Sans, dan versi A tetap tersedia.

## 2. Prompt Operasional

Bangun aplikasi repository UMM berdasarkan PRD.md, UX-SPEC.md, DESIGN-SYSTEM.md, INTERACTION-SPEC.md, ACCEPTANCE-CRITERIA.md, dan AGENTS.md. Terapkan spesifikasi, uji kriteria teknis, serta catat perubahan dan batas hasil.

## 3. Rencana Implementasi

1. Memakai HTML, token CSS, dan ES modules tanpa memasang framework.
2. Memisahkan modul pencocokan dan validasi dari komponen tampilan dan halaman.
3. Menulis antarmuka baru dari spesifikasi. Hanya dataset yang disamakan dengan A.
4. Memperjelas pemisahan isian sementara dan kriteria yang dipakai, penanda kriteria aktif, pemulihan hasil kosong, kondisi memuat dan gagal, akses keyboard, serta kontras warna.
5. Memakai uji otomatis dan screenshot untuk verifikasi teknis tanpa mengisi hasil responden.

## 4. Tahap 0: Dokumentasi dan Kontrol

Lima contoh dokumentasi lengkap dari dosen dibaca sebagai acuan struktur. Isi contoh tersebut, yaitu aplikasi kalender, tidak dipakai sebagai kebutuhan produk. Lima dokumen pendamping kemudian dibuat khusus untuk repository UMM. Enam kebutuhan PRD dan data contoh dari Eksperimen 1 versi 1.1 dipertahankan. Font dan penamaan mengikuti permintaan pengguna, bukan font Inter dan istilah pada contoh kalender.

Platform yang dipakai tetap Codex. Pengerjaan dilakukan berurutan dalam chat yang sama sehingga agen sudah mengetahui versi A. Oleh karena itu, hasil ini merupakan perbandingan implementasi tugas, bukan eksperimen buta atau bukti sebab-akibat pengaruh dokumentasi.

## 5. Tahap 1: Implementasi

Enam dokumen disimpan pada commit `aac6293ba1bf326a6bb0367607b6849b6e5c5326`, sedangkan implementasi awal berada pada commit `b1c178f599e83e72da744e2bd8da6dda98f5bc63`. Antarmuka baru terdiri atas model data dan pencarian, komponen tampilan, halaman, serta pengendali kondisi aplikasi. Dataset A disalin sebagai data JSON, sedangkan kode aplikasi A tidak disalin. Advanced Search memiliki pratinjau, validasi, dan tombol Batal. Halaman hasil memiliki penanda kriteria yang dapat dihapus satu per satu. Label Advanced Search dan font DM Sans tetap dipakai.

## 6. Tahap 2: Pemeriksaan dan Perbaikan Skrip Tes

Dua belas unit test lulus. Pemeriksaan browser pertama berhenti pada pemeriksaan fokus T16 karena perpindahan halaman mempertahankan posisi fokus sebelumnya. Skrip tes kemudian memuat ulang halaman pada awal skenario keyboard agar kondisinya sama dengan kunjungan baru. Setelah itu, seluruh 19 skenario lulus. Perubahan ini merupakan satu koreksi pada skrip tes, bukan perbaikan fungsi aplikasi.

Posisi awal screenshot juga distandarkan ke bagian paling atas halaman setelah ditemukan kesalahan tangkapan pada elemen yang menempel di layar saat halaman digulir. Pemeriksaan browser diulang dan kembali lulus. Screenshot yang ditinjau mencakup desktop, tablet, ponsel, dan kondisi kesalahan. Tidak ada revisi kode aplikasi setelah commit implementasi awal pada cakupan ini.

## 7. Tahap 3: Kelanjutan dan Kontrol

Pengguna memberi arahan "lnjut". Pemeriksaan kontrol setelah itu membuktikan bahwa 12 data identik dan 16.800 kombinasi pencarian menghasilkan urutan yang sama dengan A. Sebanyak 22 pasangan warna memenuhi target. Laporan dan rencana uji responden disusun tanpa mengisi hasil responden, sehingga U01–U04 tetap berstatus Not Tested.

Repository terpisah untuk B dibuat dan saat itu masih bersifat privat. Enam spesifikasi, kode, tes, bukti, dan laporan disiapkan untuk tag `eksperimen-2-v1`, arsip lokal, dan aplikasi privat melalui Sites. Folder, commit, dan tag A tidak diubah.

## 8. Tahap 4: Dashboard (6 Desember 2026)

Pengguna meminta menu Dashboard pada kedua eksperimen, dengan tampilan dokumen yang sesuai dengan metode masing-masing. Dokumen masukan ditinjau, lalu revisinya disimpan pada commit `4266aec` sebelum kode Dashboard dibuat. Dashboard Eksperimen 2 menampilkan keenam dokumen masukan beserta fungsi singkatnya.

Dashboard menampilkan jumlah karya, jumlah program studi, rentang tahun, dan sebaran jenis karya. Tautan jenis karya memakai filter yang sudah tersedia. Pemeriksaan browser sempat membaca daftar lama sebelum perpindahan halaman selesai. Tes kemudian diperbaiki agar menunggu daftar baru, lalu seluruh skenario lulus.

Pemeriksaan kesamaan membaca commit A versi 1.1 langsung dari Git agar hasilnya tetap dapat diulang meskipun branch utama A terus berkembang. Tag `eksperimen-2-v1` menyimpan rilis pembanding. Bukti revisi Dashboard tersimpan di [bukti/dashboard](bukti/dashboard).
