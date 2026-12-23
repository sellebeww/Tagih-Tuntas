<div align="center">

<img src="public/logo.png" alt="Tagih Tuntas" width="220">

### Temukan hambatan invoice, arahkan ke pihak yang tepat, pantau sampai lunas.

<p>Ruang kerja untuk vendor B2B Indonesia mengelola hambatan piutang tanpa memegang dana.</p>

<p><img src="https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white&labelColor=3a3f47" alt="Next.js 16"> <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white&labelColor=3a3f47" alt="React 19"> <img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white&labelColor=3a3f47" alt="TypeScript 5"> <img src="https://img.shields.io/badge/Tailwind-4-38BDF8?logo=tailwindcss&logoColor=white&labelColor=3a3f47" alt="Tailwind 4"> <img src="https://img.shields.io/badge/mode-demo%20%28data%20fiktif%29-d4a017?labelColor=3a3f47" alt="mode demo (data fiktif)"> <img src="https://img.shields.io/badge/license-All%20rights%20reserved-1e3a8a?labelColor=3a3f47" alt="license All rights reserved"></p>

<p><a href="https://tagih-tuntas.vercel.app"><b>Lihat halaman profil &rarr;</b></a><br><sub>Ruang kerja <code>/aplikasi</code> di alamat ini memerlukan kata sandi dari pemilik. Tanpa kata sandi, jalankan secara lokal.</sub></p>
</div>

Tidak memegang dana, tidak memberi pembiayaan, tidak mengirim pesan otomatis, dan tidak terintegrasi dengan bank, akuntansi, atau e-Faktur. Semua data seed fiktif.

## Status fitur

**Berfungsi**: logikanya berjalan dan hasilnya tersimpan. **Manual**: aplikasi hanya mencatat isian pengguna, tanpa memeriksa kebenarannya ke luar. **Simulasi**: memakai data fiktif, angka asumsi, atau hanya menampilkan pratinjau.

| Fitur | Status | Batasnya | Kode |
| --- | --- | --- | --- |
| Dasbor, pencarian, filter, umur piutang | Berfungsi, data simulasi | Dihitung dari data seed dan invoice yang Anda buat, pada tanggal demo tetap | [aplikasi/page.tsx](src/app/aplikasi/page.tsx), [seed.ts](src/core/seed.ts) |
| Draft invoice baru | Berfungsi | Hanya untuk vendor dan pelanggan dari seed; keduanya belum bisa ditambah | [store.ts](src/server/store.ts) (`createInvoice`) |
| Unggah dokumen | **Simulasi** | Hanya nama berkas dan metadata yang diketik; tidak ada berkas yang diunggah atau dibaca | [validation.ts](src/core/validation.ts) (`documentMetadata`) |
| Cek kelengkapan dan gerbang kirim | Berfungsi | Memeriksa metadata tadi. "Faktur pajak" hanya nama jenis dokumen, tidak dicek ke e-Faktur | [engine.ts](src/core/engine.ts) (`completeness`), [store.ts](src/server/store.ts) (`send`) |
| Tandai dikirim | Manual | Mengubah status saja; invoice tidak dikirim ke pembeli | [store.ts](src/server/store.ts) (`send`) |
| Profil syarat bayar dan kontak | Berfungsi | Nilai awal adalah asumsi seed; kontak tidak dihubungi | [validation.ts](src/core/validation.ts) (`validateProfile`) |
| Estimasi siklus bayar | Berfungsi | Kalender sederhana, bukan janji pembeli | [engine.ts](src/core/engine.ts) (`cycle`) |
| Diagnosis dan penanggung jawab | Berfungsi | Aturan tetap, bukan AI. Rasio lambat bayar pelanggan berasal dari seed, bukan dihitung dari riwayat | [engine.ts](src/core/engine.ts) (`diagnose`, `route`) |
| Prioritas antrean | Berfungsi, bobot asumsi | Peluang selesai 0,8 / 0,3 / 0,2 adalah asumsi | [aplikasi/page.tsx](src/app/aplikasi/page.tsx) (`score`), [config.ts](src/core/config.ts) |
| Pengingat dan eskalasi | **Simulasi** | Teks untuk disalin dan catatan aktivitas; tidak ada pesan terkirim. Pencatatannya nonaktif pada data bawaan (lihat Aturan inti nomor 5) | [engine.ts](src/core/engine.ts) (`message`, `cadence`) |
| Tautan pembeli | Berfungsi | Vendor menyalin dan mengirim tautan sendiri; identitas pembeli tidak diverifikasi | [store.ts](src/server/store.ts) (`buyerView`, `buyerSubmit`), [beli/[token]/page.tsx](src/app/beli/%5Btoken%5D/page.tsx) |
| Jadwal bayar, pelunasan, persetujuan, sengketa | Manual | Tidak dicocokkan dengan bank atau sistem pembeli | [store.ts](src/server/store.ts) (`schedule`, `paid`, `approve`, `resolveDispute`) |
| Audit, impor, dan ekspor CSV | Berfungsi | Penyebab dipilih manual; hasil impor masuk ke data audit, bukan daftar invoice | [csv.ts](src/core/csv.ts), [engine.ts](src/core/engine.ts) (`audit`) |
| Evaluasi perbandingan proses | **Simulasi** | Persentase pengurangan dan biaya staf adalah asumsi | [engine.ts](src/core/engine.ts) (`comparison`), [config.ts](src/core/config.ts) |
| Skenario uji S1 sampai S8 | **Simulasi** | Contoh aturan pada data seed | [aplikasi/page.tsx](src/app/aplikasi/page.tsx) (`Scenarios`) |
| Login satu kata sandi dan penyimpanan hosting | Berfungsi bila dikonfigurasi | Vercel Blob dan login diuji manual di situs produksi (23 Desember 2026). Redis hanya diuji dengan tiruan. Alur login di browser belum masuk tes otomatis | [http.ts](src/server/http.ts), [store.ts](src/server/store.ts) (`withDB`), [api/login](src/app/api/login/route.ts) |

Satu-satunya layanan luar yang dipanggil kode di `src/` adalah penyimpanan hosting (Vercel Blob atau Redis REST), dan hanya bila variabelnya diisi.

## Tampilan

Semua gambar memakai data seed fiktif.

| | |
| --- | --- |
| **Dasbor piutang**: di mana invoice tersangkut dan siapa penanggung jawabnya.<br>![Dasbor](docs/screenshots/1-dasbor.png) | **Antrean kerja**: hambatan diurutkan berdasarkan nilai, umur, dan peluang selesai (asumsi).<br>![Antrean](docs/screenshots/2-antrean.png) |
| **Detail invoice**: metadata dokumen dicocokkan dengan syarat pelanggan.<br>![Detail invoice](docs/screenshots/3-detail-invoice.png) | **Gerbang pengiriman**: status "dikirim" ditolak sampai metadata dokumen cocok.<br>![Gerbang pengiriman](docs/screenshots/9-gerbang-kirim.png) |
| **Profil syarat bayar**: termin, cut-off, dan tanggal bayar menentukan estimasi siklus.<br>![Pelanggan](docs/screenshots/6-pelanggan.png) | **Audit invoice lama**: impor CSV historis dan lihat penyebab keterlambatan.<br>![Audit](docs/screenshots/7-audit.png) |
| **Evaluasi (simulasi)**: bandingkan proses sekarang dengan cek kelengkapan dan perutean memakai angka asumsi.<br>![Evaluasi](docs/screenshots/8-evaluasi.png) | **Profil perusahaan** (`/`): halaman perkenalan.<br>![Profil perusahaan](docs/screenshots/5-profil-perusahaan.png) |

**Tampilan pembeli** (`/beli/[token]`) dan **ponsel**:

<img src="docs/screenshots/4-tampilan-pembeli.png" alt="Tampilan pembeli" width="220"> <img src="docs/screenshots/10-mobile.png" alt="Tampilan mobile" width="220">

## Menjalankan

Prasyarat: Node.js 22.12+ dan npm.

```sh
npm install && npm start
```

Buka http://127.0.0.1:3000 (profil perusahaan) atau http://127.0.0.1:3000/aplikasi (aplikasi). Server terikat loopback. Data dibuat otomatis di `data/db.json` (diabaikan Git). Menu **Skenario uji → Reset seluruh data demo** mengembalikan data awal.

Variabel lingkungan opsional: `TAGIH_DATA_FILE` mengganti lokasi berkas data. Pemakaian lokal tidak memerlukan rahasia; deploy memakai dua rahasia, `APP_PASSWORD` dan token penyimpanan (`BLOB_READ_WRITE_TOKEN` atau `KV_REST_API_TOKEN`), yang tidak boleh di-commit.

## Deploy ke Vercel

1. Impor repo di Vercel, lalu buat penyimpanan **Vercel Blob** dengan akses **private** dan hubungkan ke proyek (mengisi `BLOB_READ_WRITE_TOKEN`). Alternatifnya **Upstash Redis** lewat Marketplace (mengisi `KV_REST_API_URL` dan `KV_REST_API_TOKEN`); bila keduanya ada, Redis yang dipakai.
2. Tambahkan variabel `APP_PASSWORD` (kata sandi untuk membuka `/aplikasi`). Pakai nilai acak yang panjang karena percobaan masuk tidak dibatasi.
3. Deploy. Seluruh data tersimpan sebagai satu dokumen JSON dan dibuat otomatis pada akses pertama.

Tanpa `APP_PASSWORD`, API tetap hanya menerima localhost (aman secara bawaan). Dengan `APP_PASSWORD`, tautan pembeli (`/beli/[token]`) tetap bisa dibuka tanpa login dan dilindungi token sekali pakai. Lihat [.env.example](.env.example).

| Perintah | Fungsi |
| --- | --- |
| `npm test` | Tes inti dan integrasi penyimpanan (Vitest) |
| `npm run typecheck` | Pemeriksaan TypeScript |
| `npm run build` / `npm run serve` | Build produksi / jalankan hasil build |
| `npm run test:e2e` | Tes browser (Playwright); jalankan setelah build, perlu Google Chrome |
| `npm run format` / `format:check` | Prettier |

## Struktur

- `src/core`: logika murni tanpa UI/database: `model`, `config` (semua parameter asumsi), `seed`, `engine` (kelengkapan, siklus, diagnosis, status, audit, evaluasi), `csv`, `validation`.
- `src/server`: `store` (JSON lokal, Vercel Blob, atau Redis; mutasi, token pembeli) dan `http` (guard permintaan, sesi login).
- `src/app`: `/` profil perusahaan, `/aplikasi` aplikasi vendor, `/beli/[token]` tampilan pembeli, `api/data`, `api/buyer`, dan `api/login`.
- `tests`, `e2e`: tes unit/integrasi dan tes browser. `examples/audit.csv`: contoh impor.
- `docs/audit`: laporan audit, model ancaman, dan keputusan. Ringkasan temuan di [AUDIT.md](AUDIT.md).

## Aturan inti

Aturan 1 sampai 5 ada di [engine.ts](src/core/engine.ts), aturan 6 di [store.ts](src/server/store.ts), aturan 7 di [csv.ts](src/core/csv.ts). Parameter asumsinya ada di [config.ts](src/core/config.ts).

1. **Kelengkapan**: metadata dokumen dibandingkan dengan profil pelanggan (jenis wajib, ekstensi, ukuran, PO, cap/tanda tangan, verifikasi vendor, pola nomor invoice). Pengiriman ditolak sampai semuanya cocok.
2. **Siklus bayar**: dihitung dari hari tukar faktur, cut-off, tanggal payment run, hari kerja, dan jatuh tempo. Hari libur nasional, cut-off jam, dan beberapa payment run per bulan belum dimodelkan. Estimasi bukan janji pembeli.
3. **Diagnosis**: dokumen kurang/salah format, penerimaan belum dikonfirmasi, sengketa nominal, persetujuan belum ada, terlewat siklus, indikasi likuiditas (hanya bila semua administrasi lengkap, jatuh tempo dan jadwal bayar sudah lewat, dan rasio lambat bayar pelanggan ≥ 50%), atau **tidak diketahui**. Sinyal yang tidak cukup tidak ditebak.
4. **Status hambatan**: `terbuka → menunggu_pihak_lain → selesai | tidak_bisa_diselesaikan`. Status `selesai` hanya diterima bila data invoice sudah memenuhi syaratnya; catatan buktinya teks bebas yang tidak diverifikasi. Status terminal tidak diubah. Penjadwalan pembayaran ditolak selama ada hambatan yang belum selesai.
5. **Kadensi**: pencatatan pengingat hanya pada hari kerja AP dengan jeda 3 hari kalender; eskalasi setelah hambatan berumur 7 hari. Teks pengingat hanya pratinjau; tidak ada pengiriman otomatis. Tanggal demo jatuh pada hari Minggu, sedangkan semua pelanggan seed bekerja Senin sampai Jumat, jadi tombol catat pengingat dan eskalasi nonaktif sampai hari kerja AP di profil pelanggan diubah.
6. **Tautan pembeli**: satu invoice, satu aksi, sekali pakai, kedaluwarsa 72 jam, token acak 256-bit. Aksi ditentukan server dari token. Tautan dicabut saat lunas atau saat tautan baru untuk aksi yang sama dibuat, dan vendor dapat mencabutnya manual.
7. **Audit CSV**: header `pelanggan,nilai,tanggal_terbit,jatuh_tempo,tanggal_bayar,penyebab,menit_staf` (enam kolom pertama wajib, tanggal `YYYY-MM-DD`, nilai Rupiah tanpa pemisah). Impor bersifat semua-atau-tidak dan tidak melakukan deduplikasi.

Tanggal operasi demo tetap **2026-10-18** (`config.demoToday`), terpisah dari masa berlaku token.

## Skenario uji

Pilih vendor **Cetak Cemerlang**, lalu buka **Skenario uji** (S1–S8): dokumen kurang, lewat cut-off, penerimaan belum dikonfirmasi, sengketa nominal, indikasi likuiditas, tidak diketahui, token kedaluwarsa/salah, dan audit vendor dengan dominasi likuiditas (Seragam Prima, 81,7% hari-invoice). S1 sampai S7 memakai fixture terisolasi, dan S8 membuka halaman audit Seragam Prima dari data tersimpan. Tombol **Detail** (S1 sampai S6) membuka invoice tersimpan, sehingga perubahan di sana ikut tersimpan.

## Hasil validasi dan batas klaim

Pada data seed (150 invoice fiktif dari lima vendor), administratif hanya 42% hari-invoice; sisanya sengketa, likuiditas, dan tidak diketahui. Proporsi ini ditentukan oleh cara seed dibuat, bukan temuan pasar. Simulasi evaluasi (pengurangan hari administratif 40%/65% dan menit staf 20%/40%) adalah asumsi sensitivitas, bukan prediksi atau bukti sebab-akibat, dan tidak menyentuh likuiditas atau sengketa. Keputusan: **GO untuk menguji prototipe, belum GO untuk klaim manfaat atau peluncuran komersial.** Parameter di `src/core/config.ts` perlu diganti dengan data audit nyata.

## Batasan

- **Autentikasi hanya satu kata sandi bersama**, tanpa pembatasan percobaan masuk dan tanpa otorisasi per vendor: siapa pun yang masuk dapat membaca semua vendor. Cukup untuk demo, bukan untuk data pelanggan nyata. Tanpa `APP_PASSWORD`, API hanya menerima localhost.
- Data satu dokumen JSON (berkas lokal, Vercel Blob, atau satu kunci Redis). Di Vercel Blob, tulisan yang bentrok diulang di atas data terbaru; di Redis, yang terakhir menang. Tidak ada backup otomatis.
- Metadata dokumen diisi manual: tanpa OCR, tanda tangan digital, pembayaran, atau integrasi eksternal. Kontak hanya metadata kanal.
- Diuji di Chrome desktop dan viewport 390×844; Safari, Firefox, dan perangkat fisik belum diuji.

## Verifikasi

Dijalankan 23 Desember 2026: 47 tes Vitest, 7 alur Playwright (build produksi, database temporer), TypeScript, Prettier, dan build produksi lulus. Detail temuan dan keputusan: [docs/audit](docs/audit).
