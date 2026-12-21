# ShopeeFood Redesign - Galeri Desain Aplikasi Mobile

[![Demo langsung](https://img.shields.io/badge/demo%20langsung-shopeefood--showcase.vercel.app-F15736)](https://shopeefood-showcase.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-ShopeeFood--Redesign-191412?logo=github)](https://github.com/ichsanzakariya/ShopeeFood-Redesign)

Situs galeri statis untuk desain ulang aplikasi mobile bergaya ShopeeFood dengan 30 layar, diekspor dari Figma dan dibangun sebagai situs yang cepat tanpa dependensi.

🔗 **Demo langsung:** https://shopeefood-showcase.vercel.app

![Pratinjau Galeri Desain ShopeeFood](og.jpg)

## Isi proyek

- **30 layar mobile** dalam **5 alur**, diekspor dari Figma sebagai gambar WebP yang sudah dioptimalkan
- **Kartu alur** untuk Beranda & Jelajah, Restoran & Menu, Keranjang & Alamat, Pesanan & Dukungan, serta Akun & Notifikasi. Masing-masing langsung membuka layar yang sesuai
- **Galeri dengan penyaring** yang dikelompokkan berdasarkan alur
- **Pratinjau layar penuh** dengan tombol panah keyboard (←/→/Esc) dan geser (swipe)
- Bagian **gaya desain**: warna utama, huruf, dan pola yang bisa dipakai ulang
- **Tombol bagikan** untuk menyalin tautan, gambar pratinjau Open Graph / Twitter, dan favicon
- Sepenuhnya responsif, tanpa langkah build, tanpa pelacakan, tanpa dependensi JS eksternal

## Alur

| # | Alur | Layar |
|---|------|-------|
| 01 | Beranda & Jelajah | 14 |
| 02 | Restoran & Menu | 6 |
| 03 | Keranjang & Alamat | 2 |
| 04 | Pesanan, Pelacakan & Bantuan | 6 |
| 05 | Akun & Notifikasi | 2 |

## Struktur proyek

```
index.html          Markup dan bagian-bagian halaman
styles.css          Token desain, tata letak, animasi, aturan responsif
app.js              Filter, lightbox, animasi reveal, tombol bagikan
screens.js          Metadata layar (judul, deskripsi, kategori, dimensi)
assets/screens/     30 layar WebP hasil ekspor
favicon.svg         Ikon aplikasi
og.jpg              Gambar pratinjau sosial 1200×630
```

## Menjalankan secara lokal

Situs ini murni statis; buka `index.html` langsung, atau sajikan foldernya:

```bash
npx serve .
```

## Deploy

Setiap push ke branch `main` otomatis di-deploy ke Vercel melalui integrasi GitHub.

Deploy manual:

```bash
vercel deploy --prod
```

## Sumber desain

File Figma asli: https://www.figma.com/design/D58gpkEeh7KeuXsv95I9D5/TIM-HILAL?node-id=0-1&p=f&t=GvgJ4MZvWJe0tdMk-0

## Penafian

Proyek konsep desain aplikasi independen. ShopeeFood dan Shopee adalah merek dagang milik pemiliknya masing-masing; galeri ini tidak berafiliasi dengan maupun didukung oleh mereka.
