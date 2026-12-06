# Hasil Eksperimen 2

Eksperimen B mengimplementasikan kebutuhan UX01–UX06 berdasarkan enam dokumen yang disimpan sebelum kode. **T01–T20 lulus secara teknis**. **U01–U04 belum diuji dengan responden**.

## Pelaksanaan dan kondisi

| Aspek | Keterangan |
| --- | --- |
| Tanggal | 17 November 2026, WIB |
| Platform | Codex; kelanjutan chat Eksperimen 1 |
| Input | PRD, UX-SPEC, DESIGN-SYSTEM, INTERACTION-SPEC, ACCEPTANCE-CRITERIA, AGENTS |
| Commit dokumen | aac6293ba1bf326a6bb0367607b6849b6e5c5326 |
| Commit implementasi awal | b1c178f599e83e72da744e2bd8da6dda98f5bc63 |
| Teknologi | HTML, CSS, ES modules; tanpa framework |
| Runtime pengujian | Node.js v24.22.1; Chrome 157.0.8103.51 melalui Playwright |
| Data | 12 karya fiktif identik dengan baseline A versi 1.1 |
| Unit test | 12/12 Pass; perintah node --test tests/model.test.mjs, exit 0 |
| Browser | 19/19 skenario Pass; tidak ada JavaScript pageerror |
| Kontrol baseline | 16.800 kombinasi menghasilkan ID dan urutan sama |
| Warna | 22/22 pasangan memenuhi target yang ditetapkan |
| Ukuran layar | 1440, 768, 390, 320px; empat halaman per ukuran tanpa overflow horizontal |

Hash enam dokumen dan bukti bahwa isinya tidak berubah sejak commit awal ada pada [input-manifest.json](input-manifest.json). Urutan commit menunjukkan dokumen dibuat sebelum implementasi. Ini bukan bukti eksperimen buta; agen telah mengetahui A.

## Kriteria teknis

| ID | Status | Bukti |
| --- | --- | --- |
| T01 | Pass | Pencarian awal menghasilkan empat karya. |
| T02 | Pass | Pencarian ulang memakai Enter dan mempertahankan filter. |
| T03 | Pass | Tujuh kolom berlabel, petunjuk permanen, dan fokus tidak hilang saat mengisi. |
| T04 | Pass | Pratinjau 1, URL tetap sampai Terapkan, lalu hasil demo-08. |
| T05 | Pass | Batal membuang draft dan kembali ke pencarian semula. |
| T06 | Pass | Kosongkan isian hanya mengubah draft, pratinjau menjadi 12. |
| T07 | Pass | Rentang terbalik/nonangka ditolak; isian lain dan fokus benar. |
| T08 | Pass | Hapus satu chip memperbarui URL dan menjaga kata kunci serta fokus. |
| T09 | Pass | Hapus filter mempertahankan q; Reset mengosongkan semuanya. |
| T10 | Pass | Detail cocok dan kembali mempertahankan kriteria. |
| T11 | Pass | Reload, Back, dan Forward mengikuti state URL. |
| T12 | Pass | Hasil kosong tetap menunjukkan konteks dan tindakan pemulihan. |
| T13 | Pass | Fetch gagal menampilkan error; retry mempertahankan pencarian. |
| T14 | Pass | Masukan HTML di-escape dan tidak menjadi elemen aktif. |
| T15 | Pass | Empat halaman pada 1440, 768, 390, dan 320px tanpa overflow. |
| T16 | Pass | Skip link, keyboard Enter, outline fokus, label dan live status berfungsi. |
| T17 | Pass | DM Sans, label Advanced Search, dan token marun konsisten pada empat halaman. |
| T18 | Pass | Kriteria URL tidak sah terlihat dan bisa diperbaiki. |
| T19 | Pass | Rute dan ID tidak tersedia memiliki pesan dan jalan kembali. |
| T20 | Pass | 12 data identik; hasil dan urutan sama pada 16.800 kombinasi pencarian. |

T01–T19 dirinci pada [hasil-browser.json](bukti/hasil-browser.json), T20 pada [kontrol-baseline.json](bukti/kontrol-baseline.json). Unit test melengkapi validasi, escaping, URL dan dataset. Pengujian injeksi HTML dilakukan pada lingkungan prototipe sendiri.

Inspeksi visual dilakukan pada beranda/hasil/form desktop, form tablet, hasil dan detail ponsel, form 320px, serta pesan validasi dan gagal muat. Teks, label, wrapping, tombol dan hierarki terbaca pada screenshot yang ditinjau. Semua 16 kombinasi halaman/ukuran memiliki screenshot di folder bukti. Screenshot merupakan bukti teknis tampilan, bukan penilaian estetika oleh responden.

[Kontras warna](bukti/kontras.json) memeriksa token teks utama, teks pendukung, marun, kesalahan, highlight, batas input dan fokus pada latar yang dipakai. Pemeriksaan ini tidak mencakup audit aksesibilitas menyeluruh atau pengalaman pembaca layar.

## Kriteria pengguna

| ID | Status | Alasan |
| --- | --- | --- |
| U01 | Not Tested | Belum mengamati pencarian ulang oleh responden |
| U02 | Not Tested | Belum mengamati pemahaman dan pengisian Advanced Search |
| U03 | Not Tested | Belum mengamati pemahaman kriteria aktif |
| U04 | Not Tested | Belum mengamati tindakan detail dan kembali tanpa arahan |

Gunakan [panduan uji](PANDUAN-UJI-RESPONDEN.md) untuk pengumpulan data berikutnya. Tidak ada skor UX, waktu responden, hasil wawancara atau klaim peningkatan kemudahan yang diisi secara sintetis.

## Temuan dan iterasi

1. Aplikasi dibuat dalam satu tahap implementasi dari spesifikasi. Sesudah commit implementasi awal, tidak ditemukan kegagalan fungsi aplikasi pada cakupan tes yang dijalankan.
2. Putaran browser pertama berhenti pada T16 karena skenario keyboard dimulai sesudah navigasi hash yang masih mempertahankan fokus sebelumnya. Harness diubah untuk reload sebagai kunjungan baru sebelum menguji Tab pertama. Ini revisi setup tes, bukan perubahan perilaku aplikasi. Bukti historis ada pada [browser-failure-initial.json](bukti/browser-failure-initial.json).
3. Screenshot full-page setelah validasi pernah menangkap posisi elemen fixed/sticky ketika halaman sedang tergulir. Pengambilan screenshot distandarkan dari posisi atas, lalu suite dijalankan ulang. Hasil akhir tetap 19/19 Pass.
4. Dua pemeriksaan tambahan memverifikasi kesetaraan data/hasil A–B dan kontras token. Keduanya lulus tanpa perubahan aplikasi.

## Waktu dan batas kesimpulan

Lihat [waktu-pengerjaan.json](waktu-pengerjaan.json). Dari snapshot dokumen ke browser pertama yang lulus sekitar 11 menit 31 detik. Riset dan penyusunan dokumen sebelum snapshot tidak termasuk. Setelah itu ada jeda sebelum kelanjutan verifikasi/pengemasan. Durasi kerja aktif keseluruhan tidak dapat dihitung secara andal; jangan memakai selisih timestamp sebagai klaim B lebih cepat.

Hasil teknis menunjukkan implementasi dapat dijalankan dan perilaku yang ditetapkan dapat direproduksi. Belum ada koneksi ke layanan UMM, berkas karya asli, pengujian beban, audit keamanan penuh atau uji responden. Perbandingan dengan A dijelaskan pada [PERBANDINGAN-A-B.md](PERBANDINGAN-A-B.md).

## Pemeriksaan Dashboard versi 1.1

Pada 6 Desember 2026, 12 tes logika dan 22 pemeriksaan browser lulus. T21 memverifikasi menu Dashboard, muat ulang, dan enam tautan dokumen. T22 memverifikasi 12 karya dari 6 program studi, rentang 2022–2025, dan 3 hasil untuk jenis Artikel. T23 memeriksa fokus keyboard dan tampilan pada 1440, 768, 390, serta 320 px. Pemeriksaan T20 kembali menemukan hasil dan urutan yang sama pada 16.800 kombinasi dengan rilis pembanding A.

[Hasil browser](bukti/dashboard/hasil-browser.json) · [Kontrol baseline](bukti/dashboard/kontrol-baseline.json) · [Dashboard desktop](bukti/dashboard/dashboard-desktop.png) · [Dashboard ponsel 320 px](bukti/dashboard/dashboard-320.png)
