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

### Mengganti data portofolio dummy dengan proyek asli
1. Simpan foto proyek di `public/images/portfolio/`.
2. Edit/tambah objek pada array `projects` di `data/portfolio.ts`.
3. Hapus `isDummy: true` pada proyek asli. Label "Data Contoh" dan catatan placeholder akan hilang otomatis.

Seluruh entri saat ini adalah **data contoh** dan bukan proyek nyata Metaforma.

## Aset
- Foto hero: `public/images/hero/*.webp` (dioptimasi dari gambar asli).
- Logo resmi: `public/images/logo/` (tidak diubah).
- Elemen diagonal merah–biru dibuat dengan CSS (`components/ui/diagonal-accent.tsx`), bukan bagian dari foto.

## Konfigurasi
Salin `.env.example` menjadi `.env.local` dan sesuaikan `NEXT_PUBLIC_SITE_URL` dengan domain final (dipakai untuk Open Graph, sitemap, robots).
