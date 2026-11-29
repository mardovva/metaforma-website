# PT. Metaforma Consultans — Website

Next.js (App Router) · React · TypeScript · Tailwind CSS v4 · Motion · Lucide React

## Menjalankan

```bash
npm install
npm run dev      # pengembangan
npm run build    # build produksi
npm run start    # jalankan hasil build
npm run typecheck
```

## Mengganti konten (tanpa mengubah komponen)

| Yang ingin diubah | File |
| --- | --- |
| Info perusahaan, kontak, menu | `data/site.ts` |
| Slide hero (teks, gambar, posisi crop) | `data/hero.ts` |
| Layanan | `data/services.ts` |
| Keunggulan (Mengapa Memilih Metaforma) | `data/values.ts` |
| **Portofolio** | `data/portfolio.ts` |

### Data portofolio
`data/portfolio.ts` berisi 597 proyek dari dokumen "Pengalaman PT. Metaforma Consultans" (2016–2025), hanya yang aman dipublikasikan: nama pekerjaan sesuai dokumen, lokasi, tahun, kategori (Planning, Design, Engineering, Management, atau Lainnya). Nama pemberi tugas, nomor dan nilai kontrak tidak dimasukkan. Belum ada foto proyek, jadi kartu memakai ikon kategori.

Menambah proyek baru: tambahkan satu objek di array `projects` (urut terbaru lebih dulu). Isi `summary` hanya bila informasinya pasti, dan beri `featured: true` untuk proyek pilihan. Komponen tidak perlu diubah.

## Aset
- Foto hero: `public/images/hero/*.webp` (dioptimasi dari gambar asli).
- Logo resmi: `public/images/logo/` (tidak diubah).
- Elemen diagonal merah–biru dibuat dengan CSS (`components/ui/diagonal-accent.tsx`), bukan bagian dari foto.

## Konfigurasi
Salin `.env.example` menjadi `.env.local` dan sesuaikan `NEXT_PUBLIC_SITE_URL` dengan domain final (dipakai untuk Open Graph, sitemap, robots).
