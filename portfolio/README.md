# Portofolio

Dibangun dengan **Next.js 14** (App Router) + **Tailwind CSS**. Desain minimalis,
terang, dengan foto profil bereffect "4D" (tilt/parallax mengikuti mouse).

## 1. Jalankan di komputer

```bash
npm install
npm run dev
```

Buka http://localhost:3000

## 2. Ganti isi dengan data kamu

- **Foto**: taruh file `photo.jpg` (rasio potret, ±800x1000px) di folder `public/`,
  menggantikan file `PUT_YOUR_PHOTO_HERE.txt`.
- **Teks & nama**: edit `app/page.tsx` — cari "Nama Kamu", daftar `projects`, dan `stack`.
- **Email & sosial media**: edit bagian Kontak di `app/page.tsx`.
- **Warna**: ubah di `tailwind.config.js` bagian `colors` kalau mau tema lain.

## 3. Upload ke GitHub

```bash
git init
git add .
git commit -m "Portofolio pertama"
git branch -M main
git remote add origin https://github.com/USERNAME/portfolio.git
git push -u origin main
```

## 4. Deploy ke Vercel

1. Buka https://vercel.com dan login pakai akun GitHub.
2. Klik **Add New → Project**.
3. Pilih repo `portfolio` yang baru kamu push.
4. Biarkan semua pengaturan default (Vercel otomatis mendeteksi Next.js).
5. Klik **Deploy** — tunggu ±1 menit, situs kamu langsung live.

Setiap kali kamu `git push` lagi, Vercel otomatis re-deploy.
