# Saeful Iman - Personal Portfolio

Website portfolio pribadi untuk **Saeful Iman** (Mahasiswa Informatika, Universitas Sebelas April, Sumedang, Indonesia) yang dibangun menggunakan **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Lucide React**, dan **Framer Motion**.

## Ringkasan Fitur
- **Data-driven content**: seluruh profil, skills, proyek, dan riwayat terpusat di data/.
- **Dark mode (default) & Light mode** dengan persistensi localStorage dan tanpa flash tema.
- **Halaman CV ATS-friendly (/cv)** siap simpan/cetak ke PDF.
- **Kontak siap pakai**: mendukung Formspree API (opsional) dengan fallback mailto.
- **Kompatibel Vercel Hobby Plan**: static/SSR ringan tanpa ketergantungan backend khusus.

## Menjalankan Secara Lokal
npm install
Copy-Item .env.example .env.local
npm run typecheck
npm run lint
npm run dev

Buka http://localhost:3000.