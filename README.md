# Retro Portfolio

Portofolio pribadi bergaya retro/pixel, dibangun dengan Next.js 14 App Router.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Bahasa:** TypeScript
- **Styling:** Tailwind CSS + `tailwindcss-animate`
- **Animasi:** Framer Motion
- **Form:** React Hook Form + Zod
- **Chart:** Recharts (dipakai di section coding stats)
- **UI primitives:** Radix UI + `class-variance-authority`
- **Tema:** `next-themes` (dark/light toggle)

## Struktur Proyek

```
app/
  api/wakatime/     -> API route server-side buat fetch WakaTime stats
  blog/[slug]/      -> Halaman detail blog post
  layout.tsx        -> Root layout, font, theme provider
  page.tsx          -> Landing page (Hero, About, Projects, Blog, Contact)
components/
  ui/               -> Reusable UI primitives (button, card, badge, dll)
  *.tsx             -> Section-section utama di landing page
content/blog/       -> Konten blog (.mdx)
hooks/               -> Custom hooks (scroll reveal)
lib/
  data.ts           -> Semua data statis: profil, project, blog post
  wakatime.ts       -> Client fetcher ke /api/wakatime
  utils.ts          -> Helper (cn, formatDate, validateEmail)
public/             -> Gambar, gif, favicon
```

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable            | Wajib? | Keterangan                                                        |
|---------------------|--------|---------------------------------------------------------------------|
| `WAKATIME_API_KEY`  | Opsional | API key WakaTime untuk section "Coding Stats". Kalau tidak diisi, section itu akan menampilkan pesan error saja (fitur lain tetap jalan normal). |

Buat file `.env.local` di root project:

```
WAKATIME_API_KEY=your_key_here
```

Untuk deploy di Vercel, tambahkan variable yang sama di **Project Settings → Environment Variables**. Karena key ini dipakai lewat API route server-side (`app/api/wakatime/route.ts`), jangan diberi prefix `NEXT_PUBLIC_`.

## Mengubah Konten

Semua data pribadi (nama, tagline, deskripsi, daftar project, blog post, social links) ada di satu tempat: **`lib/data.ts`**. Edit file itu untuk update konten tanpa perlu menyentuh komponen lain.

## Build untuk Produksi

```bash
npm run build
npm run start
```

## Deploy

Project ini siap deploy langsung ke [Vercel](https://vercel.com) — cukup import repo, isi env variable `WAKATIME_API_KEY` (jika dipakai), lalu deploy.
