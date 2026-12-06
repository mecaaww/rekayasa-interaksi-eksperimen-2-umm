# Instruksi Pengembangan Eksperimen 2

## Konteks

Bangun prototipe pencarian UMM Institutional Repository. Ini Eksperimen B dengan enam dokumen, bukan aplikasi kalender pada contoh dosen. Instruksi pengguna selalu diutamakan. Pertahankan label Advanced Search dan DM Sans.

## Dokumen sebelum kode

Baca PRD.md, UX-SPEC.md, DESIGN-SYSTEM.md, INTERACTION-SPEC.md, dan ACCEPTANCE-CRITERIA.md sebelum implementasi atau revisi. Kebutuhan produk berasal dari PRD; spesifikasi lain merinci pengalaman dan verifikasi. Konflik penting yang belum dapat diselesaikan dari instruksi pengguna harus dijelaskan. Keputusan teknis sederhana boleh diambil dan dicatat.

## Cara bekerja

1. Tetapkan dan commit enam dokumen sebelum kode aplikasi. Untuk revisi, catat keputusan pada spesifikasi yang terkait sebelum mengubah kode.
2. Gunakan HTML, CSS, dan ES modules tanpa framework, seperti lingkungan baseline. Pisahkan data, fungsi pencarian, komponen UI, halaman, dan pengendali interaksi.
3. Implementasikan dari spesifikasi dalam folder/repository baru. Data contoh boleh disalin persis untuk kontrol eksperimen; jangan menyalin aplikasi baseline lalu menyebutnya implementasi independen.
4. Gunakan token desain, komponen form/kartu yang konsisten, state draft dan diterapkan terpisah, URL sebagai sumber konteks hasil.
5. Semua tombol berfungsi; jangan membuat unduh, autentikasi, atau integrasi UMM palsu. Tandai data contoh dengan jelas.
6. Validasi isian dan URL, escape HTML, tangani gagal muat dengan retry, pertahankan kriteria. Jangan menaruh kredensial dalam source.
7. Uji kriteria teknis yang berlaku dengan bukti serta screenshot desktop/tablet/ponsel. U01–U04 tetap Not Tested sampai ada responden nyata. Gunakan hasil yang benar-benar teramati.
8. Catat perubahan dan kegagalan secara jujur. Simpan commit, tag, dan laporan hasil. Pertahankan folder, aplikasi, dan tag Eksperimen 1.

## Batas cakupan

Perbaikan berfokus pada pencarian repository dan Dashboard sesuai PRD. Data tetap 12 karya fiktif identik dengan rilis pembanding.

## Penyelesaian

Sediakan aplikasi terpisah, enam dokumen Markdown, kode sumber, bukti teknis, catatan iterasi, dan paket arsip. Repo GitHub dapat dibaca publik sesuai arahan pengguna. Pengguna melakukan push dari Antigravity, dan akses aplikasi hosting mengikuti pengaturan site. Catat status uji responden pada laporan.
