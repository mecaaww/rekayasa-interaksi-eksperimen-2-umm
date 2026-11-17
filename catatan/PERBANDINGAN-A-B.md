# Perbandingan Teramati Eksperimen A dan B

Tanggal: 17 November 2026. Pembanding adalah **A versi 1.1**, setelah revisi Advanced Search dan DM Sans. Catatan lama A yang menyebut “Eksperimen 2 belum dibuat” adalah kondisi saat A dirilis; baseline tersebut sengaja tidak ditulis ulang.

## Kontrol perbandingan

| Aspek | A / Eksperimen 1 | B / Eksperimen 2 |
| --- | --- | --- |
| Produk | Pencarian repository UMM, UX01–UX06 | Enam kebutuhan yang sama |
| Input spesifikasi | PRD.md | PRD dan lima dokumen pendamping |
| Platform | Codex | Codex, chat yang sama |
| Teknologi | HTML/CSS/JavaScript tanpa framework | HTML/CSS/ES modules tanpa framework |
| Label dan font | Advanced Search, DM Sans | Sama |
| Data | 12 karya fiktif | Identik setiap field |
| Pencarian | Token AND, tahun inklusif, tahun terbaru | Hasil dan urutan sama pada 16.800 kombinasi |
| Sumber versi | Tag eksperimen-1-v1.1 | Tag eksperimen-2-v1 |

Commit baseline A: 27d247a2b3099768dba73faafc17fe138db71163. Bukti kontrol B: [kontrol-baseline.json](bukti/kontrol-baseline.json).

## Perbedaan implementasi yang dapat diamati

| Aspek | A | B |
| --- | --- | --- |
| Form Advanced Search | Label, petunjuk dan penerapan kriteria | Form dikelompokkan, dengan pratinjau jumlah dan kriteria draft |
| Kriteria aktif | Ringkasan kriteria dan tindakan ubah/reset | Ringkasan dengan penghapusan kriteria satu per satu |
| Status pencarian | Hasil, kondisi kosong dan validasi tahun | Membedakan loading, gagal muat/retry, isian tidak valid, dan hasil kosong |
| Aturan tampilan | Diputuskan saat implementasi PRD | Token dan komponen ditentukan dalam DESIGN-SYSTEM sebelum kode |
| Aturan interaksi | Diterjemahkan dari kebutuhan PRD | Draft, Batal, hapus, URL dan fokus dirinci sebelum kode |
| Verifikasi tersimpan | 10 tes logika, 13 pemeriksaan browser pada laporan A | 12 tes logika, 19 skenario browser, kontrol data/hasil dan 22 pasangan warna |
| Uji responden | Belum dilakukan | Belum dilakukan |

Jumlah tes berbeda karena spesifikasi dan cakupan pemeriksaan berbeda. Angka tersebut bukan skor kualitas yang dapat dibandingkan langsung. Perbedaan interaksi B memperinci UX03–UX06 dan tidak menambahkan akun, unggah atau mesin pencari baru.

## Batas penafsiran

Pengerjaan B berlangsung setelah A dalam chat yang sama. Agen memiliki konteks dan pengalaman implementasi A. Penyusunan spesifikasi dan implementasi B juga dilakukan oleh agen yang sama. Karena itu tidak bisa mengisolasi pengaruh jumlah dokumen dari efek belajar, keputusan implementasi atau tambahan perhatian pada pengujian.

Durasi aktif kedua eksperimen tidak diukur dengan batas yang sepenuhnya setara. Terdapat jeda sebelum kelanjutan pengemasan B; timestamp kalender tidak boleh dianggap seluruhnya sebagai waktu kerja aktif. Jangan menyatakan B lebih cepat, lebih mudah digunakan, atau lebih baik berdasarkan hasil teknis ini.

Untuk menilai UX, jalankan empat tugas yang sama dengan perangkat/data yang sama dan variasikan urutan A/B antarresponden. Catat keberhasilan, waktu, kesalahan dan bantuan. Lembar persiapan tersedia di [PANDUAN-UJI-RESPONDEN.md](PANDUAN-UJI-RESPONDEN.md).

