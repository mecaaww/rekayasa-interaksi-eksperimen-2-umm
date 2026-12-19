# Perbandingan Eksperimen 1 dan Eksperimen 2

Dokumen ini merinci perbandingan antara Eksperimen 1 (A, PRD Only) dan Eksperimen 2 (B, PRD + UX Skill). Perbandingan pertama dibuat pada 17 November 2026 dengan pembanding A versi 1.1, yaitu setelah revisi label Advanced Search dan font DM Sans. Pada 6 Desember 2026, kedua eksperimen mendapat tambahan menu Dashboard. Catatan lama A yang menyebut "Eksperimen 2 belum dibuat" adalah kondisi saat A dirilis dan sengaja tidak ditulis ulang.

## 1. Kesamaan Kondisi

| Aspek | Eksperimen 1 (A) | Eksperimen 2 (B) |
| --- | --- | --- |
| Produk | Pencarian repository UMM dengan kebutuhan UX01–UX06, ditambah UX07 sejak 6 Desember 2026 | Kebutuhan yang sama |
| Dokumen masukan | PRD.md | PRD.md dan lima dokumen UX Skill |
| Platform | Codex | Codex, pada chat yang sama |
| Teknologi | HTML, CSS, dan JavaScript tanpa framework | HTML, CSS, dan ES modules tanpa framework |
| Label dan font | Advanced Search dan DM Sans | Sama |
| Data | 12 karya fiktif | Identik pada setiap kolom |
| Aturan pencarian | Semua kata harus cocok (AND), rentang tahun inklusif, dan urutan tahun terbaru | Hasil dan urutan sama pada 16.800 kombinasi pencarian |
| Rilis pembanding | Tag `eksperimen-1-v1.1` | Tag `eksperimen-2-v1` |

Commit pembanding A adalah `27d247a2b3099768dba73faafc17fe138db71163`. Bukti kontrol B tersimpan di [bukti/kontrol-baseline.json](bukti/kontrol-baseline.json).

## 2. Perbedaan Hasil Implementasi

| Aspek | Eksperimen 1 (A) | Eksperimen 2 (B) |
| --- | --- | --- |
| Form Advanced Search | Label, petunjuk, dan penerapan kriteria | Kolom dikelompokkan dan dilengkapi pratinjau jumlah hasil serta kriteria yang belum diterapkan |
| Kriteria aktif | Ringkasan kriteria dengan tombol ubah dan reset | Penanda kriteria yang dapat dihapus satu per satu |
| Kondisi pencarian | Hasil, hasil kosong, dan validasi tahun | Kondisi memuat, gagal memuat dengan tombol Coba lagi, isian tidak valid, dan hasil kosong dibedakan |
| Aturan tampilan | Ditentukan saat implementasi PRD | Token warna dan komponen ditetapkan di DESIGN-SYSTEM.md sebelum kode ditulis |
| Aturan interaksi | Diterjemahkan dari kebutuhan PRD | Isian sementara, tombol Batal, penghapusan kriteria, URL, dan fokus dirinci sebelum kode ditulis |
| Dashboard | Ringkasan koleksi dan satu dokumen masukan | Ringkasan koleksi dan enam dokumen masukan |
| Verifikasi teknis (versi 1.0 dan 1.1 pada A, versi 1.0 pada B) | 10 tes logika dan 13 pemeriksaan browser | 12 tes logika, 19 skenario browser, kontrol data dan hasil, serta 22 pasangan warna |
| Verifikasi teknis setelah Dashboard | 10 tes logika dan 16 pemeriksaan browser | 12 tes logika dan 22 pemeriksaan browser |
| Uji responden | Dilaksanakan pada Worksheet 13 | Dilaksanakan pada Worksheet 13 |

Jumlah tes berbeda karena spesifikasi dan cakupan pemeriksaannya berbeda, sehingga angka tersebut bukan skor kualitas yang dapat dibandingkan secara langsung. Perbedaan interaksi pada B merinci UX03–UX06 dan tidak menambahkan akun, unggah karya, atau mesin pencari baru.

## 3. Batas Penafsiran

Eksperimen 2 dikerjakan setelah Eksperimen 1 dalam chat yang sama. Agen sudah memiliki konteks dan pengalaman dari implementasi A. Penyusunan spesifikasi dan implementasi B juga dilakukan oleh agen yang sama. Karena itu, pengaruh jumlah dokumen tidak dapat dipisahkan dari efek belajar, keputusan implementasi, maupun perhatian tambahan pada pengujian.

Durasi kerja aktif kedua eksperimen juga tidak diukur dengan batas yang sepenuhnya setara. Ada jeda sebelum pengemasan B dilanjutkan, sehingga selisih waktu commit tidak dapat dianggap sebagai waktu kerja aktif. Berdasarkan hasil teknis ini saja, B tidak dapat dinyatakan lebih cepat, lebih mudah digunakan, atau lebih baik.

## 4. Pengujian dengan Responden

Kedua versi diuji oleh tiga responden pada 19 Desember 2026 dengan tugas dan data yang sama. Semua responden mengerjakan Versi A lebih dulu, sehingga waktu pada Versi B dapat dipengaruhi oleh pengalaman dari Versi A. Cara pengujian dijelaskan di [PANDUAN-UJI-RESPONDEN.md](PANDUAN-UJI-RESPONDEN.md), dan hasilnya diringkas di [README](../README.md#6-perbandingan-prd-only-dan-prd--ux-skill).
