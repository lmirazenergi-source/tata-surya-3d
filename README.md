# Tata surya 3D

Model tata surya interaktif dengan [Three.js](https://threejs.org).

Buka `index.html` langsung di browser, tanpa server.

- `index.html`: seluruh halaman (tampilan, tekstur, animasi)
- `vendor/`: Three.js yang sudah dibundel dan data daratan Bumi (Natural Earth, domain publik)
- `scripts/`: pembuat isi `vendor/`

Setelah mengganti versi Three.js, buat ulang `vendor/`:

```bash
npm install
npm run vendor
```
