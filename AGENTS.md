# Instruksi Pengembangan Eksperimen 2

## Konteks

Bangun prototipe pencarian UMM Institutional Repository. Ini Eksperimen B dengan enam dokumen, bukan aplikasi kalender pada contoh dosen. Instruksi pengguna selalu diutamakan. Pertahankan label Advanced Search dan DM Sans.

## Dokumen sebelum kode

Baca PRD.md, UX-SPEC.md, DESIGN-SYSTEM.md, INTERACTION-SPEC.md, dan ACCEPTANCE-CRITERIA.md sebelum implementasi atau revisi. Kebutuhan produk berasal dari PRD; spesifikasi lain merinci pengalaman dan verifikasi. Konflik penting yang belum dapat diselesaikan dari instruksi pengguna harus dijelaskan. Keputusan teknis sederhana boleh diambil dan dicatat.

## Cara bekerja

1. Tetapkan dan commit enam dokumen sebelum kode aplikasi.
2. Gunakan HTML, CSS, dan ES modules tanpa framework, seperti lingkungan baseline. Pisahkan data, fungsi pencarian, komponen UI, halaman, dan pengendali interaksi.
3. Implementasikan dari spesifikasi dalam folder/repository baru. Data contoh boleh disalin persis untuk kontrol eksperimen; jangan menyalin aplikasi baseline lalu menyebutnya implementasi independen.
4. Gunakan token desain, komponen form/kartu yang konsisten, state draft dan diterapkan terpisah, URL sebagai sumber konteks hasil.
5. Semua tombol berfungsi; jangan membuat unduh, autentikasi, atau integrasi UMM palsu. Tandai data contoh dengan jelas.
6. Validasi isian dan URL, escape HTML, tangani gagal muat dengan retry, pertahankan kriteria. Jangan menaruh kredensial dalam source.
7. Uji T01–T20 dengan bukti serta screenshot desktop/tablet/ponsel. U01–U04 tetap Not Tested sampai ada responden nyata. Jangan mengarang metrik UX atau hasil wawancara.
8. Catat perubahan dan kegagalan secara jujur. Simpan commit, tag, dan laporan hasil. Pertahankan folder, aplikasi, dan tag Eksperimen 1.

## Batas cakupan

Tidak menambahkan akun, unggah, unduh karya asli, fuzzy search, ranking, rekomendasi AI, bookmark, atau fitur kalender. Interaksi UX boleh merinci enam kebutuhan PRD tanpa mengubah sasaran produk. Data tetap 12 karya fiktif identik dengan baseline.

## Penyelesaian

Sediakan aplikasi terpisah, enam dokumen Markdown, kode sumber, bukti teknis, catatan iterasi, dan paket arsip. Publikasikan privat serta simpan GitHub privat sesuai alur tugas sebelumnya. Jelaskan bahwa akses server UMM dan uji responden berada di luar hasil teknis saat ini.
