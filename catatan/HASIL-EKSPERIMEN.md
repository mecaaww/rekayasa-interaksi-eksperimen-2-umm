# Hasil Pengujian Teknis Eksperimen 2

Eksperimen 2 (B) mengimplementasikan kebutuhan UX01–UX06 berdasarkan enam dokumen yang disimpan sebelum kode ditulis. Seluruh kriteria teknis T01–T20 lulus. Kriteria U01–U04 belum diuji dengan responden. Pada revisi 1.1, kriteria T21–T23 untuk Dashboard juga lulus.

## 1. Pelaksanaan

| Aspek | Keterangan |
| --- | --- |
| Tanggal | 17 November 2026, WIB |
| Platform | Codex, sebagai kelanjutan chat Eksperimen 1 |
| Dokumen masukan | PRD, UX-SPEC, DESIGN-SYSTEM, INTERACTION-SPEC, ACCEPTANCE-CRITERIA, dan AGENTS |
| Commit dokumen | `aac6293ba1bf326a6bb0367607b6849b6e5c5326` |
| Commit implementasi awal | `b1c178f599e83e72da744e2bd8da6dda98f5bc63` |
| Teknologi | HTML, CSS, dan ES modules tanpa framework |
| Lingkungan pengujian | Node.js v24.22.1 dan Chrome 157.0.8103.51 melalui Playwright |
| Data | 12 karya fiktif yang identik dengan rilis pembanding A versi 1.1 |
| Unit test | 12 dari 12 lulus dengan perintah `node --test tests/model.test.mjs` |
| Pemeriksaan browser | 19 dari 19 skenario lulus tanpa galat JavaScript |
| Kontrol terhadap A | 16.800 kombinasi pencarian menghasilkan ID dan urutan yang sama |
| Warna | 22 dari 22 pasangan warna memenuhi target |
| Ukuran layar | 1440, 768, 390, dan 320 px, masing-masing empat halaman, tanpa gulir horizontal |

Hash keenam dokumen dan bukti bahwa isinya tidak berubah sejak commit awal tersimpan di [input-manifest.json](input-manifest.json). Urutan commit menunjukkan bahwa dokumen dibuat sebelum implementasi. Meskipun begitu, eksperimen ini bukan eksperimen buta karena agen sudah mengetahui hasil A.

## 2. Kriteria Teknis

| Kode | Status | Bukti |
| --- | --- | --- |
| T01 | Pass | Pencarian awal menghasilkan empat karya. |
| T02 | Pass | Pencarian ulang dengan tombol Enter mempertahankan filter. |
| T03 | Pass | Tujuh kolom berlabel, petunjuk selalu terlihat, dan fokus tidak hilang saat mengisi. |
| T04 | Pass | Pratinjau menunjukkan satu hasil, URL tidak berubah sebelum Terapkan pencarian, lalu hasilnya demo-08. |
| T05 | Pass | Batal membuang isian dan kembali ke pencarian semula. |
| T06 | Pass | Kosongkan isian hanya mengubah isian form, dan pratinjau menjadi 12. |
| T07 | Pass | Rentang tahun terbalik dan tahun berisi huruf ditolak, isian lain tetap ada, dan fokus pindah dengan benar. |
| T08 | Pass | Menghapus satu penanda kriteria memperbarui URL serta mempertahankan kata kunci dan fokus. |
| T09 | Pass | Hapus filter mempertahankan kata kunci, sedangkan Reset pencarian mengosongkan semuanya. |
| T10 | Pass | Detail sesuai dengan karya, dan kembali ke hasil mempertahankan kriteria. |
| T11 | Pass | Muat ulang, Back, dan Forward mengikuti kondisi pada URL. |
| T12 | Pass | Hasil kosong tetap menampilkan kriteria dan tombol pemulihan. |
| T13 | Pass | Kegagalan memuat data menampilkan pesan kesalahan, dan Coba lagi mempertahankan pencarian. |
| T14 | Pass | Masukan berupa HTML di-*escape* dan tidak menjadi elemen aktif. |
| T15 | Pass | Empat halaman pada lebar 1440, 768, 390, dan 320 px tanpa gulir horizontal. |
| T16 | Pass | *Skip link*, tombol Enter, garis fokus, label, dan status langsung berfungsi. |
| T17 | Pass | Font DM Sans, label Advanced Search, dan token warna marun konsisten pada empat halaman. |
| T18 | Pass | Kriteria tidak sah dari URL terlihat dan dapat diperbaiki. |
| T19 | Pass | Alamat dan ID yang tidak tersedia menampilkan pesan dan tautan untuk kembali. |
| T20 | Pass | Ke-12 data identik, dan hasil serta urutannya sama pada 16.800 kombinasi pencarian. |

Rincian T01–T19 ada di [hasil-browser.json](bukti/hasil-browser.json), sedangkan T20 ada di [kontrol-baseline.json](bukti/kontrol-baseline.json). Unit test melengkapi pemeriksaan validasi, *escaping*, URL, dan dataset. Pengujian injeksi HTML hanya dilakukan pada lingkungan prototipe sendiri.

Pengamatan visual dilakukan pada beranda, hasil, dan form di desktop, form di tablet, hasil dan detail di ponsel, form pada lebar 320 px, serta pesan validasi dan kegagalan memuat. Teks, label, perpindahan baris, tombol, dan hierarki terbaca pada screenshot yang ditinjau. Ke-16 kombinasi halaman dan ukuran layar memiliki screenshot di folder bukti. Screenshot ini merupakan bukti teknis tampilan, bukan penilaian estetika oleh responden.

Pemeriksaan [kontras warna](bukti/kontras.json) mencakup token teks utama, teks pendukung, marun, kesalahan, penanda kata, batas kolom isian, dan fokus pada latar yang dipakai. Pemeriksaan ini bukan audit aksesibilitas menyeluruh dan tidak mencakup pengalaman pengguna pembaca layar.

## 3. Kriteria Uji Responden

| Kode | Status | Hasil pengamatan pada Versi B |
| --- | --- | --- |
| U01 | 2 dari 3 Pass | R1 dan R2 mencari machine learning dari halaman hasil. R3 mengganti kata kunci dari halaman hasil, tetapi tidak mencari machine learning |
| U02 | Not Tested | Semua responden menemukan artikelnya, tetapi melalui kata kunci dan program studi, bukan Advanced Search |
| U03 | Not Tested | R1 membuka halaman langkah 3 tanpa mengubah kriteria. R2 dan R3 tidak membukanya |
| U04 | Not Tested | Langkah ini tidak dikerjakan. Pada langkah lain, R2 dan R3 kembali dari detail ke hasil dengan kriteria yang tetap tersimpan |

Pengujian dengan tiga responden dilaksanakan pada 19 Desember 2026 sesuai [panduan uji](PANDUAN-UJI-RESPONDEN.md). Analisis lengkapnya ada di laporan Worksheet 13.

## 4. Temuan selama Pengerjaan

1. Aplikasi dibuat dalam satu tahap implementasi berdasarkan spesifikasi. Setelah commit implementasi awal, tidak ditemukan kegagalan fungsi aplikasi pada cakupan tes yang dijalankan.
2. Putaran pemeriksaan browser pertama berhenti pada T16. Skenario keyboard dimulai setelah perpindahan halaman yang masih mempertahankan fokus sebelumnya. Skrip tes diubah agar memuat ulang halaman sebagai kunjungan baru sebelum menguji tombol Tab pertama. Perubahan ini hanya pada pengaturan tes, bukan pada perilaku aplikasi. Bukti awalnya tersimpan di [browser-failure-initial.json](bukti/browser-failure-initial.json).
3. Screenshot satu halaman penuh setelah validasi pernah menangkap posisi elemen yang menempel di layar ketika halaman sedang digulir. Pengambilan screenshot kemudian distandarkan dari posisi paling atas, lalu seluruh tes dijalankan ulang. Hasil akhirnya tetap 19 dari 19 lulus.
4. Dua pemeriksaan tambahan, yaitu kesamaan data dan hasil antara A dan B serta kontras token warna, lulus tanpa perubahan aplikasi.

## 5. Waktu Pengerjaan dan Batas Kesimpulan

Catatan waktu tersimpan di [waktu-pengerjaan.json](waktu-pengerjaan.json). Waktu dari penyimpanan dokumen sampai pemeriksaan browser pertama yang lulus adalah sekitar 11 menit 31 detik. Waktu riset dan penyusunan dokumen sebelumnya tidak termasuk. Setelah itu ada jeda sebelum verifikasi dan pengemasan dilanjutkan, sehingga durasi kerja aktif secara keseluruhan tidak dapat dihitung dengan andal. Selisih waktu commit tidak dapat dipakai untuk menyatakan bahwa B lebih cepat.

Hasil teknis menunjukkan bahwa implementasi dapat dijalankan dan perilaku yang ditetapkan dapat diulang. Pengujian ini belum mencakup koneksi ke layanan UMM, berkas karya asli, uji beban, maupun audit keamanan menyeluruh. Perbandingan dengan A dijelaskan di [PERBANDINGAN-A-B.md](PERBANDINGAN-A-B.md).

## 6. Pemeriksaan Dashboard Versi 1.1

Pada 6 Desember 2026, 12 tes logika dan 22 pemeriksaan browser lulus. T21 memeriksa menu Dashboard, muat ulang halaman, dan tautan keenam dokumen. T22 memeriksa ringkasan 12 karya dari 6 program studi dengan rentang tahun 2022–2025, serta 3 hasil untuk jenis Artikel. T23 memeriksa fokus keyboard dan tampilan pada lebar 1440, 768, 390, dan 320 px. Pemeriksaan T20 kembali menemukan hasil dan urutan yang sama dengan rilis pembanding A pada 16.800 kombinasi.

Bukti pemeriksaan Dashboard:

- [Hasil pemeriksaan browser](bukti/dashboard/hasil-browser.json)
- [Kontrol terhadap A](bukti/dashboard/kontrol-baseline.json)
- [Dashboard pada desktop](bukti/dashboard/dashboard-desktop.png)
- [Dashboard pada ponsel 320 px](bukti/dashboard/dashboard-320.png)
