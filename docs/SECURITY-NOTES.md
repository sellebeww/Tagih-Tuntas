# Catatan keamanan dependensi

Pemeriksaan terakhir: 23 Desember 2026, dengan `npm audit --omit=dev` dan `npm audit`.

## Sisa kerentanan

Tidak ada. Kedua perintah melaporkan 0 kerentanan.

## Yang diperbaiki

| Paket | Sebelum | Sesudah | Jenis | Advisory |
| --- | --- | --- | --- | --- |
| `next` | 16.4.2 | 16.5.3 | Produksi | [GHSA-mfr8-8qww-v76h](https://github.com/advisories/GHSA-mfr8-8qww-v76h), [GHSA-vc7v-qv4w-wrv8](https://github.com/advisories/GHSA-vc7v-qv4w-wrv8), [GHSA-7qx7-33qx-rqx2](https://github.com/advisories/GHSA-7qx7-33qx-rqx2), [GHSA-f3mh-rxg3-f5g2](https://github.com/advisories/GHSA-f3mh-rxg3-f5g2), [GHSA-pc58-hwjq-p385](https://github.com/advisories/GHSA-pc58-hwjq-p385), [GHSA-rhh4-g77r-r9qj](https://github.com/advisories/GHSA-rhh4-g77r-r9qj), [GHSA-vvgp-ww4w-46vf](https://github.com/advisories/GHSA-vvgp-ww4w-46vf) |
| `semver` (lewat `sharp`) | 7.8.5 | 7.8.6 | Produksi | [GHSA-rfgr-cjwv-66j6](https://github.com/advisories/GHSA-rfgr-cjwv-66j6) |
| `vite` (lewat `vitest`) | 8.3.4 | 8.4.5 | Pengembangan | [GHSA-p4f5-76q4-ffq7](https://github.com/advisories/GHSA-p4f5-76q4-ffq7) |

`next build` menolak versi Next.js yang diketahui rentan (`SecurityFatalError`). Bila itu terjadi lagi, naikkan `next` ke rilis yang sudah diperbaiki lalu jalankan ulang pemeriksaan di atas.
