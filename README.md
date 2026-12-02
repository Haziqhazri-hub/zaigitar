# Zai Gitar - website statik

Website satu halaman (HTML, CSS dan sedikit JS). Tiada build, tiada framework.

```
public/
  index.html        halaman utama
  css/style.css
  js/main.js        ayat mesej WhatsApp daripada borang
  assets/           logo, klip proses, poster, imej pratonton, favicon
```

## Cuba di komputer

```
cd public
python3 -m http.server 8000
```

Buka http://localhost:8000

## Deploy percuma (GitHub + Cloudflare Pages)

1. Buat repo baru di GitHub, kemudian di folder ini:
   ```
   git init
   git add .
   git commit -m "Zai Gitar website"
   git branch -M main
   git remote add origin <URL repo anda>
   git push -u origin main
   ```
2. Di Cloudflare: Workers & Pages > Create > Pages > Connect to Git, pilih repo tadi.
3. Tetapan build: Framework preset **None**, Build command **kosong**, Build output directory **public**.
4. Save and Deploy. Anda akan dapat alamat `xxxx.pages.dev` untuk dikongsi.
5. Domain sendiri boleh ditambah kemudian dalam tab Custom domains (bayaran domain tahunan).

## Sebelum benar-benar live

- [ ] `index.html`: tukar `GANTI-DOMAIN.pages.dev` (og:url dan og:image) kepada alamat sebenar. Tanpa ini, kad pratonton WhatsApp tak keluar gambar.
- [ ] Bahagian `id="info"`: waktu operasi, status giliran dan anggaran masa siap ialah **angka contoh**. Tukar, dan buang nota "contoh".
- [ ] Sahkan isi pakej Basic Setup dan Refret, serta jawapan FAQ (pos, string, jenis gitar), dengan tuan punya.
- [ ] Footer: buang "Mockup cadangan, bukan versi muktamad".
- [ ] `assets/logo.png` dipotong daripada screenshot TikTok (resolusi rendah). Minta fail logo asal.
- [ ] Dapatkan kebenaran tuan punya untuk klip `assets/clip.mp4` dan logo.
- [ ] Nombor WhatsApp: `js/main.js` (WA_NUMBER) dan semua pautan `wa.me/60162112087` dalam `index.html`.
- [ ] Warna aksen: pemboleh ubah `--accent` di `css/style.css` (beberapa ikon SVG masih guna `#5BE37D` secara terus).
