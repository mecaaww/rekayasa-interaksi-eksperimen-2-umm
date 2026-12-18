# Instruksi Pengembangan Eksperimen 2

| Keterangan | Isi |
| --- | --- |
| Produk | Perbaikan Pencarian UMM Institutional Repository |
| Versi | 1.1 (6 Desember 2026) |
| Eksperimen | Eksperimen 2 (PRD + UX Skill) |
| Pembaca | AI coding agent yang membangun atau merevisi aplikasi |
| Catatan | Penulisan dirapikan pada 18 Desember 2026 tanpa mengubah isi instruksi |

## 1. Konteks

Tugas agen adalah membangun prototipe pencarian UMM Institutional Repository untuk Eksperimen 2, yang memakai enam dokumen masukan. Contoh dari dosen membahas aplikasi kalender, sehingga isinya tidak dipakai sebagai kebutuhan aplikasi ini. Instruksi dari pengguna selalu diutamakan. Label Advanced Search dan font DM Sans wajib dipertahankan.

## 2. Dokumen yang Dibaca sebelum Menulis Kode

Sebelum implementasi atau revisi, agen membaca PRD.md, UX-SPEC.md, DESIGN-SYSTEM.md, INTERACTION-SPEC.md, dan ACCEPTANCE-CRITERIA.md. Kebutuhan produk berasal dari PRD, sedangkan dokumen lain merinci pengalaman pengguna dan cara verifikasinya. Jika ada pertentangan penting yang tidak dapat diselesaikan dari instruksi pengguna, agen menjelaskannya. Keputusan teknis yang sederhana boleh diambil sendiri, asalkan dicatat.

## 3. Langkah Kerja

1. Tetapkan dan commit keenam dokumen sebelum menulis kode aplikasi. Untuk revisi, catat keputusan pada spesifikasi yang terkait sebelum mengubah kode.
2. Gunakan HTML, CSS, dan ES modules tanpa framework, sama seperti lingkungan Eksperimen 1. Pisahkan data, fungsi pencarian, komponen tampilan, halaman, dan pengendali interaksi.
3. Bangun aplikasi dari spesifikasi di folder dan repository baru. Data contoh boleh disalin persis untuk kontrol eksperimen, tetapi kode aplikasi Eksperimen 1 tidak boleh disalin lalu disebut sebagai implementasi tersendiri.
4. Gunakan token desain dan komponen form serta kartu yang konsisten. Pisahkan isian yang belum diterapkan dari kriteria yang sudah diterapkan, dan jadikan URL sebagai sumber kriteria pada halaman hasil.
5. Pastikan semua tombol berfungsi. Jangan membuat fitur unduh, login, atau integrasi UMM yang palsu. Tandai data contoh dengan jelas.
6. Validasi isian dan URL, lakukan *escape* pada HTML, sediakan tombol Coba lagi saat data gagal dimuat, dan pertahankan kriteria pencarian. Jangan menyimpan kredensial di kode sumber.
7. Uji kriteria teknis yang berlaku dengan bukti, termasuk screenshot pada desktop, tablet, dan ponsel. Kriteria U01–U04 tetap berstatus Not Tested sampai ada pengujian dengan responden nyata. Laporkan hanya hasil yang benar-benar teramati.
8. Catat perubahan dan kegagalan dengan jujur. Simpan commit, tag, dan laporan hasil. Folder, aplikasi, dan tag Eksperimen 1 tidak boleh diubah.

## 4. Batas Cakupan

Perbaikan berfokus pada pencarian repository dan Dashboard sesuai PRD. Data tetap berupa 12 karya fiktif yang identik dengan rilis pembanding.

## 5. Hasil Akhir

Agen menyerahkan aplikasi terpisah, enam dokumen Markdown, kode sumber, bukti pengujian teknis, catatan iterasi, dan paket arsip. Repository GitHub dapat dibaca publik sesuai arahan pengguna. Pengguna melakukan push dari Antigravity, sedangkan akses ke aplikasi yang di-hosting mengikuti pengaturan situs. Status uji responden dicatat dalam laporan.
