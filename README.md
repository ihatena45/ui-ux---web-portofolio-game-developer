# Toge Productions Indie Game Hub

Prototipe tugas UI/UX Dimas Akbar Asshidqi-RJ25B. Site ini berbasis "fan-made", merupakan proyek mahasiswa dan tidak dikelola resmi oleh Toge Productions.

[Demo di Vercel](https://webportofolioihatena45fanmadetogepr.vercel.app/)

## Menjalankan secara lokal

Buka `index.html` di browser atau jalankan `python -m http.server 8080` dari direktori ini lalu buka http://localhost:8080/. Tidak diperlukan instalasi dependensi, framework, atau proses build.

## Struktur

- `index.html` memuat kerangka, navbar dan footer.
- `styles.css` mengatur tampilan desktop beracuan 1280 × 720 dan tata letak layar sempit.
- `content.js` menyimpan data game, artikel dan riwayat studio.
- `app.js` menangani perpindahan halaman, galeri, filter, polling dan interaksi demo.
- `assets/` berisi gambar, ikon dan font dari proyek desain.

## Demo

Halaman awal adalah Games. Tautan langsung tersedia melalui `#kriegsfront`, `#coffee-talk`, `#space`, `#infectonator`, `#devlog`, `#studio`, `#login`, dan `#register`.

Login dan registrasi memakai data contoh. Polling dan feedback hanya disimulasikan di browser dan tidak disimpan. Play Demo membuka halaman Steam untuk masing-masing game. Ketersediaan demo mengikuti halaman Steam.

## Deployment

Publikasikan direktori ini sebagai situs statis. Kosongkan build command dan gunakan `.` sebagai publish directory bila terhubung ke Git.

Hak atas merek, gambar permainan, dan font tetap pada pemilik masing-masing. Pastikan izin penggunaan aset sebelum mendistribusikannya kembali.
