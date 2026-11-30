import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Website statis: semua halaman dibuat saat build ke folder `out/`, lalu disajikan
  // oleh hosting statis (Cloudflare Pages). Tidak butuh server Node.js.
  output: "export",
  images: {
    // Tanpa server, Next.js tidak bisa mengoptimalkan gambar saat runtime.
    // Gambar di /public sudah dikompres (WebP) sebelum dimasukkan ke project.
    unoptimized: true,
  },
};

export default nextConfig;
