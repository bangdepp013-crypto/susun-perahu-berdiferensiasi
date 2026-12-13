# Susun Langkah: Perahu Origami

Permainan menyusun langkah membuat perahu origami untuk siswa kelas IV SD (materi teks prosedur).
Ada tiga jalur: Biru (4 langkah bergambar), Hijau (6 langkah), dan Jingga (8 langkah + 1 kartu pengecoh).
Fitur: tombol baca suara (bahasa Indonesia, bergantung pada perangkat), bantuan bertahap 1-3, huruf besar, mode gelap otomatis.

Situs statis murni (HTML, CSS, JavaScript), tanpa build dan tanpa dependensi.

## Struktur
- `index.html`  : halaman utama
- `style.css`   : tampilan
- `script.js`   : logika permainan

## Menjalankan di komputer
Buka `index.html` di browser, atau jalankan server lokal: `python3 -m http.server 8000` lalu buka http://localhost:8000

## Deploy
GitHub: buat repositori baru, unggah ketiga berkas, lalu commit.
Vercel: di dashboard Vercel pilih Add New > Project, impor repositori GitHub tersebut. Framework Preset: Other, kolom Build Command dan Output Directory dikosongkan, lalu Deploy.
