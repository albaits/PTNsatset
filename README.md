# PTN Satset

Website untuk melihat target nilai dan peluang masuk PTN 2027 lewat SNBP, SNBT, atau gap year. Gratis dan tanpa akun.

## Isi

- `index.html`: tampilan dan rumus perhitungan
- `data.js`: data prodi, kampus, dan daftar logo
- `sekolah.js`: Top 1000 Sekolah berdasarkan UTBK 2022 (LTMPT), dimuat saat bagian Sekolah dibuka
- `sekolah-lain.js`: 42 ribu SMA, SMK, MA, dan sederajat di luar Top 1.000 (Data Referensi Kemendikdasmen, Desember 2026), dimuat saat sekolah dicari
- Kuota eligible SNBP 2027 di kedua berkas itu dari snpmb.id/snbp/kuota-sekolah, diambil 30 Desember 2026. Ambil ulang setelah masa sanggah 15 Januari 2027
- `qris.png`: QRIS ITS SATSET untuk pop-up donasi. Kosongkan `const QRIS` di `index.html` untuk mematikannya
- `kalibrasi.py`: uji rumus target UTBK ke 57 prodi dan rerata 50 prodi Unesa
- `cek-snbp.js`: uji rumus persentase SNBP (`node cek-snbp.js`)
- `cek-jadwal.js`: uji pita pengumuman otomatis (`node cek-jadwal.js`)
- `musik.js`: daftar lagu tambahan di pemutar musik, cara menambahnya ada di dalam file
- `logo/`: logo 81 kampus

Tidak perlu instalasi. Buka `index.html` di browser untuk mencobanya.

## Sumber data

- Jadwal dan aturan 2027: paparan SNPMB 2027
- Kursi SNBT 2026 dan peminat 2025 per prodi: Pintarly, mengutip SNPMB
- Data 6 kampus tambahan (UNS, UPNVJ, UNJ, UPI, Unnes, Unesa) dan keketatan SNBP 2025 per prodi: Kampus Impian, mengutip SNPMB
- Kursi SNBP 2026 dan keketatan 2025 per PTN: Halokampus, mengutip SNPMB
- Politeknik Negeri Pontianak (34 prodi, termasuk D3): Analitica, Sainsin, dan Biayakuliah
- 62 kampus lainnya (2.887 prodi, kursi 2026 dan peminat SNBT/SNBP): Analitica
- Kursi SNBP 2026 per prodi untuk semua kampus: Analitica
- IAIN Pontianak: laman SPAN-PTKIN 2027
- Keketatan SNBP 2025–2026 untuk 12 prodi: Katadata, mengutip SNPMB
- Keketatan per prodi: SIMAK UI (2026), Unair (2025), Undip (kursi 2026, pendaftar 2025)
- Mapel pendukung: ITS Admisi, PMB ITB, dan Kepmendikdasmen 102/M/2025
- Skor UTBK peserta diterima: rerata SNPMB 2024 (Kompas) dan survei @TakanashiKim 2026 (Gradient Academy)

Target nilai dan status peluang adalah perkiraan dari rumus PTN Satset, bukan nilai minimal resmi, dan tidak menjamin kelulusan.

Ada data yang salah? Laporkan ke Telegram [@itssatset](https://t.me/itssatset).

## Logo

Logo adalah milik masing-masing kampus dan hanya dipakai sebagai penanda. PTN Satset tidak berafiliasi dengan SNPMB atau kampus mana pun.
