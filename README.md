# Tata surya 3D

Aplikasi web tata surya interaktif dengan [Three.js](https://threejs.org). Bisa dipasang di HP dan komputer, dan tetap jalan tanpa internet.

## Menjalankan

```bash
npm install
npm start
```

Lalu buka http://localhost:8000. `index.html` juga bisa dibuka langsung, tetapi tanpa fitur pasang dan offline.

## Menerbitkan

Semua berkasnya statis dan tidak perlu proses build. Unggah isi folder ini ke hosting statis mana pun yang memakai HTTPS, misalnya GitHub Pages (Settings > Pages > Deploy from a branch > `main`, `/ (root)`).

## Isi

- `index.html`: tampilan, tekstur, dan animasi
- `manifest.webmanifest`, `icons/`: nama dan ikon aplikasi
- `sw.js`: penyimpanan untuk mode offline
- `vendor/`: Three.js yang sudah dibundel, font Jost (SIL OFL), dan data daratan Bumi (Natural Earth, domain publik)
- `scripts/`: pembuat `vendor/three.js` dan `vendor/land.js`. Jalankan `npm run vendor` setelah mengganti versi Three.js.
