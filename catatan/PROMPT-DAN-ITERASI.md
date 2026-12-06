# Prompt dan Iterasi Eksperimen 2

## Permintaan pengguna

“OK, sekarang lanjut eksperimen 2.”

Arahan yang berlaku dari percakapan sebelumnya: topik repository UMM; label Advanced Search; font DM Sans; versi A tetap tersedia.

## Prompt operasional

Bangun aplikasi repository UMM berdasarkan PRD.md, UX-SPEC.md, DESIGN-SYSTEM.md, INTERACTION-SPEC.md, ACCEPTANCE-CRITERIA.md, dan AGENTS.md. Terapkan spesifikasi, uji kriteria teknis, serta catat perubahan dan batas hasil.

## Tahap 0 Dokumentasi dan kontrol

Lima contoh dokumentasi lengkap dosen dibaca sebagai acuan struktur. Isi kalender tidak digunakan sebagai kebutuhan produk. Lima dokumen pendamping dibuat khusus untuk UMM. Enam kebutuhan PRD dan data contoh dari Eksperimen 1 versi 1.1 dipertahankan. Font dan penamaan mengikuti permintaan pengguna, bukan contoh Inter/kalender.

Platform tetap Codex. Pengerjaan dilakukan berurutan dalam chat yang sama; agen mengetahui versi A. Karena itu hasil ini merupakan perbandingan implementasi tugas, bukan eksperimen buta atau bukti kausal pengaruh dokumentasi.

## Rencana implementasi

- HTML, CSS tokens, ES modules; tanpa pemasangan framework.
- Modul pencocokan/validasi terpisah dari komponen dan halaman.
- Tulis antarmuka baru dari spesifikasi; hanya dataset disamakan dengan A.
- Perjelas state draft/dipakai, chip aktif, pemulihan hasil kosong, loading/error, keyboard, dan kontras.
- Gunakan uji otomatis dan screenshot untuk verifikasi teknis; tidak mengisi hasil responden.

## Tahap 1 Implementasi

Enam dokumen disimpan pada commit aac6293ba1bf326a6bb0367607b6849b6e5c5326. Implementasi awal berada pada b1c178f599e83e72da744e2bd8da6dda98f5bc63. Antarmuka baru terdiri atas model data/pencarian, komponen UI, halaman dan pengendali state. Dataset A disalin sebagai data JSON; kode aplikasi A tidak disalin. Advanced Search memiliki pratinjau draft, validasi dan Batal; hasil memiliki chip yang dapat dihapus satu per satu. Label Advanced Search dan DM Sans tetap digunakan.

## Tahap 2 Pemeriksaan dan revisi harness

Dua belas unit test lulus. Browser pertama berhenti di pemeriksaan fokus T16 karena perpindahan hash mempertahankan posisi fokus. Reload ditambahkan pada awal skenario keyboard agar kondisi awal sesuai kunjungan baru. Seluruh 19 skenario kemudian lulus. Ini satu koreksi harness, bukan perbaikan fungsi aplikasi.

Posisi awal screenshot distandarkan ke atas setelah ditemukan artefak tangkapan full-page pada elemen fixed/sticky saat halaman tergulir. Suite browser diulang dan kembali lulus. Inspeksi screenshot meliputi desktop, tablet, ponsel dan kondisi kesalahan. Tidak ada revisi kode aplikasi sesudah commit implementasi awal pada cakupan ini.

## Tahap 3 Kelanjutan dan kontrol

Pengguna memberi arahan “lnjut”. Pemeriksaan kontrol setelah kelanjutan membuktikan 12 data identik dan 16.800 kombinasi pencarian berurutan sama dengan A. Sebanyak 22 pasangan warna memenuhi target. Penyusunan laporan dan panduan responden tidak mengisi hasil responden; U01–U04 tetap Not Tested.

Repository privat terpisah dibuat untuk B. Enam spesifikasi, kode, tes, bukti dan laporan disiapkan untuk tag eksperimen-2-v1, arsip lokal, serta aplikasi privat melalui Sites. Folder, commit dan tag A tidak diubah. Status publikasi akhir disampaikan terpisah setelah layanan hosting mengonfirmasi hasil.

## Tahap 4 Dashboard · 6 Desember 2026

Pengguna meminta Dashboard di kedua eksperimen dan tampilan dokumen sesuai metode masing-masing. Dokumen masukan ditinjau dan revisinya disimpan pada commit `4266aec` sebelum kode Dashboard dibuat. Eksperimen 2 menampilkan keenam dokumen masukan beserta fungsi singkatnya.

Dashboard menampilkan jumlah karya, program studi, rentang tahun, dan distribusi jenis. Tautan jenis karya memakai filter yang sudah tersedia. Pemeriksaan browser sempat membaca daftar lama sebelum perpindahan rute selesai. Tes diperbaiki agar menunggu daftar baru, lalu seluruh skenario lulus.

Pemeriksaan kesetaraan membaca commit A versi 1.1 langsung dari Git agar hasilnya dapat diulang saat cabang utama A berkembang. Tag `eksperimen-2-v1` menyimpan rilis pembanding. Bukti revisi Dashboard ada di [bukti/dashboard](bukti/dashboard).
