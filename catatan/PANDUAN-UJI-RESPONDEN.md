# Rencana Uji Usability dengan Responden

Dokumen ini berisi rencana uji usability untuk membandingkan Eksperimen 1 (Versi A, PRD Only) dan Eksperimen 2 (Versi B, PRD + UX Skill). Pengujian dilaksanakan pada Worksheet 13. Dokumen ini hanya memuat rencana. Hasil pengujian dilaporkan pada laporan Worksheet 13 dan ditambahkan ke README setelah data responden terkumpul.

## 1. Metode

| Aspek | Ketentuan |
| --- | --- |
| Jenis pengujian | Uji usability mandiri (*unmoderated*) melalui Google Form |
| Responden | R1, R2, dan R3, yaitu mahasiswa yang diwawancarai pada WS 5, dengan kode responden anonim |
| Rancangan | Setiap responden mencoba kedua versi dengan tiga tugas yang sama |
| Urutan versi | R1 dan R3 mencoba Versi A lalu Versi B, sedangkan R2 mencoba Versi B lalu Versi A, untuk mengurangi efek belajar |
| Versi yang diuji | Versi A: https://mecaaww.github.io/rekayasa-interaksi-eksperimen-1-umm/ (versi 1.2). Versi B: https://mecaaww.github.io/rekayasa-interaksi-eksperimen-2-umm/ (versi 1.1) |
| Perangkat | Laptop atau komputer milik responden |
| Durasi | Sekitar 20 menit |

Form dibuka dengan persetujuan responden dan penjelasan bahwa koleksi berisi data contoh. Instruksi tugas ditulis netral dan tidak menyebutkan tombol yang harus dipilih.

## 2. Tugas

Tugas, kunci jawaban, dan tautan awal yang sama dipakai untuk kedua versi.

| Tugas | Kriteria | Kondisi awal | Instruksi kepada responden | Dinyatakan berhasil jika |
| --- | --- | --- | --- | --- |
| T1 | U01 | Beranda | Carilah karya ilmiah tentang usability. Setelah hasilnya muncul, carilah karya tentang machine learning. | Jumlah karya untuk machine learning dijawab dengan benar, yaitu 1 karya |
| T2 | U02 | Beranda | Temukan artikel karya mahasiswa bernama Nadia yang terbit tahun 2024 dari Program Studi Informatika. | Judul yang ditulis adalah "Perancangan Antarmuka Pencarian Repository Berbasis Kebutuhan Pengguna" |
| T3 | U03 dan U04 | Halaman hasil dengan kriteria penulis Nadia, tahun 2024 sampai 2024, Program Studi Informatika, dan jenis karya Artikel | (a) Perhatikan kriteria yang sedang dipakai. (b) Tampilkan karya dari semua program studi dengan kriteria lain tetap sama. (c) Buka informasi lengkap karya yang tampil, lalu kembali ke daftar hasil. | Kriteria awal dan kriteria tersisa disebutkan dengan benar, penulis karya disebutkan dengan benar, dan responden menyatakan kriteria masih sama setelah kembali |

Pada T3, responden tidak diarahkan untuk memakai penanda kriteria karena Versi A tidak memiliki kontrol yang sama. Yang dinilai adalah tercapainya tujuan pengguna, bukan jalur khusus pada Versi B.

## 3. Data yang Dikumpulkan

1. Data responden: program studi, semester, tahap tugas akhir, pengalaman memakai repository dan Advanced Search, sumber referensi, perangkat, dan browser.
2. Setiap tugas: jawaban verifikasi, tingkat keberhasilan menurut responden, perkiraan waktu dalam kategori, jalur yang dipakai, tingkat kemudahan tugas (*Single Ease Question*, skala 1–7), dan hal yang membingungkan.
3. Setiap versi: sepuluh pernyataan System Usability Scale (SUS) versi bahasa Indonesia dengan skala 1–5, serta bagian yang paling membingungkan dan paling membantu.
4. Bagian akhir: perbandingan enam aspek antara kedua versi, versi yang dipilih, alasan pemilihan, dan saran.

## 4. Analisis

1. Keberhasilan tugas dibagi menjadi tiga kategori. Berhasil (B) jika jawaban verifikasi benar dan responden menyatakan berhasil dengan mudah. Berhasil dengan kesulitan (BK) jika jawaban benar tetapi responden sempat bingung. Gagal (G) jika jawaban salah atau responden menyatakan tidak berhasil.
2. Skor SUS dihitung menjadi skala 0–100, lalu ditafsirkan dengan rentang penerimaan Bangor dkk. (2008).
3. Nilai SEQ, perkiraan waktu, dan jalur yang dipakai dibandingkan per tugas antara kedua versi.
4. Masalah usability diberi tingkat keparahan Nielsen (0–4), lalu dipetakan menjadi prioritas perbaikan P1 sampai P3.

Karena jumlah responden hanya tiga, seluruh angka dibaca secara deskriptif dan tidak diuji secara statistik. Waktu pengerjaan merupakan perkiraan dari responden, bukan hasil pengukuran. Salah klik dan bantuan tidak dapat diamati secara langsung pada pengujian mandiri, sehingga keduanya digantikan oleh pertanyaan tentang jalur yang dipakai dan hal yang membingungkan. Status U01–U04 tetap Not Tested sampai data responden benar-benar tersedia.

## 5. Perubahan dari Rancangan Awal

Rancangan awal yang disusun pada 17 November 2026 (commit `e84a013`) memakai pengujian dengan fasilitator, empat tugas, dan pengukuran waktu dalam detik. Pada Worksheet 13, pengujian diubah menjadi pengujian mandiri melalui Google Form agar dapat diisi responden dari tempat masing-masing. Tugas U03 dan U04 digabung menjadi T3 agar durasi pengisian sekitar 20 menit. Versi yang diuji adalah versi terbaru yang dapat dibuka melalui website, yaitu Versi A 1.2 dan Versi B 1.1. Fungsi pencariannya sama dengan rilis pembanding, ditambah menu Dashboard.
