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
