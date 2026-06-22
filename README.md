# PT. Duta Wisata Transportindo (DWT) — Website Resmi

Website company profile & marketing engine untuk **PT. Duta Wisata
Transportindo (DWT)** — perusahaan jasa transportasi dan wisata yang
mengedepankan keamanan, kenyamanan, dan profesionalisme.

**DWT - Solusi Perjalanan Anda.**
Kompak • Profesional • Aman • Terpercaya

Dibangun dengan **Next.js 15 (App Router)**, **TypeScript**, **Tailwind
CSS**, **Framer Motion**, dan komponen bergaya **shadcn/ui**. Siap
production, SEO-friendly, mobile-first, dan mudah dikembangkan ke
arah CMS/database di kemudian hari.

---

## 1. Teknologi yang Digunakan

| Teknologi      | Keterangan                                  |
| -------------- | -------------------------------------------- |
| Next.js 15     | App Router, SSG/SSR, metadata API, sitemap   |
| TypeScript     | Type-safety penuh di seluruh project         |
| Tailwind CSS   | Utility-first styling, tema warna brand      |
| Framer Motion  | Animasi smooth di semua halaman              |
| shadcn/ui style| Button, Card, Input, Select, Accordion, dll  |
| lucide-react   | Icon set                                     |
| Radix UI       | Primitive accessible untuk komponen interaktif |

---

## 2. Struktur Folder

```
duta-wisata/
├── public/                     # Aset statis (favicon, gambar, manifest)
│   ├── images/                 # Tempat menaruh gambar asli (lihat README di dalamnya)
│   ├── favicon.ico / icon-*    # Favicon multi-ukuran (logo badge DWT)
│   └── og-image.jpg            # Gambar untuk social share
├── src/
│   ├── app/                    # Routing Next.js App Router
│   │   ├── page.tsx            # Halaman Home
│   │   ├── layout.tsx          # Root layout (navbar, footer, metadata)
│   │   ├── layanan/page.tsx    # Halaman Layanan
│   │   ├── paket/page.tsx      # Halaman daftar Paket Wisata
│   │   ├── paket/[slug]/page.tsx  # Halaman Detail Paket (dynamic route)
│   │   ├── galeri/page.tsx     # Halaman Galeri
│   │   ├── kontak/page.tsx     # Halaman Kontak + Form WhatsApp
│   │   ├── tentang/page.tsx    # Halaman Tentang Kami
│   │   ├── sitemap.ts          # Sitemap dinamis (SEO)
│   │   ├── robots.ts           # robots.txt dinamis (SEO)
│   │   └── icon.svg            # Favicon vektor (auto-detect Next.js)
│   ├── components/
│   │   ├── ui/                 # Komponen dasar ala shadcn/ui (Button, Card, dll)
│   │   ├── layout/              # Navbar & Footer
│   │   ├── sections/            # Section besar tiap halaman (Hero, CTA, dll)
│   │   └── shared/               # Komponen yang dipakai lintas halaman (termasuk Logo)
│   ├── data/                    # ⭐ DATA DUMMY — paling mudah diedit/diganti
│   │   ├── services.ts
│   │   ├── packages.ts
│   │   ├── testimonials.ts
│   │   ├── gallery.ts
│   │   └── faqs.ts
│   ├── lib/
│   │   ├── constants.ts         # ⭐ Konfigurasi brand (nama, nomor WA, alamat, dst)
│   │   └── utils.ts
│   └── types/
│       └── index.ts             # Tipe data (siap dipakai untuk CMS/database)
├── tailwind.config.ts            # Tema warna Merah & Biru DWT
├── next.config.ts
└── package.json
```

---

## 3. Cara Instalasi & Menjalankan di Lokal

### Prasyarat
- Node.js versi 18.18 atau lebih baru (disarankan 20 LTS)
- npm (sudah termasuk dalam Node.js)

### Langkah-langkah

```bash
# 1. Ekstrak file ZIP, lalu masuk ke folder project
cd duta-wisata

# 2. Install seluruh dependency
npm install

# 3. Jalankan development server
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

### Build untuk Production

```bash
npm run build
npm run start
```

Atau langsung deploy ke **Vercel** (paling direkomendasikan untuk Next.js):

```bash
npm install -g vercel
vercel
```

---

## 4. Konfigurasi yang Wajib Dicek Sebelum Go-Live

Buka file **`src/lib/constants.ts`** — semua informasi penting brand ada
di sini:

```ts
export const SITE_CONFIG = {
  name: "Duta Wisata",
  legalName: "PT. Duta Wisata Transportindo",
  shortCode: "DWT",
  tagline: "DWT - Solusi Perjalanan Anda",
  whatsappNumber: "6285604586494",     // 0856 0458 6494 — nomor WA utama
  whatsappAltNumber: "6282141551790",  // 0821 4155 1790 — nomor WA kedua
  email: "info@dutawisata.com",
  address: "Dusun Petak RT:011 RW:006, Desa Beged, Kec. Gayam, Bojonegoro, 62156",
  instagram: "https://instagram.com/dutawisatatransportindo",
  facebook: "https://facebook.com/dutawisatatransportindo",
  url: "https://dutawisata.com", // Ganti dengan domain asli saat sudah live
  ...
};
```

> **Dua nomor WhatsApp sudah aktif**: `0856 0458 6494` (utama, dipakai di
> floating button, navbar, dan seluruh CTA) dan `0821 4155 1790`
> (alternatif, ditampilkan di halaman Kontak & Footer). Untuk memakai
> nomor kedua di tombol tertentu, panggil
> `buildWhatsAppLink(pesan, true)`.

---

## 5. Identitas Visual (Logo & Warna)

### Logo
Logo badge DWT (globe biru + siluet bus + huruf "DWT" merah + teks
melengkung "PT. DUTA WISATA TRANSPORTINDO") didefinisikan sebagai
komponen SVG di:

```
src/components/shared/logo.tsx
```

Untuk favicon (ikon tab browser), file yang relevan:

```
src/app/icon.svg          → favicon vektor versi simpel (auto-detect Next.js)
public/favicon.ico        → favicon klasik (fallback browser lama)
public/favicon-16x16.png
public/favicon-32x32.png
public/apple-touch-icon.png   → ikon saat disimpan di homescreen iOS
public/icon-192.png / icon-512.png → ikon PWA / Android
public/og-image.jpg        → gambar saat link website dibagikan di sosial media
```

Jika ingin mengganti dengan file logo resmi asli (misalnya hasil scan
stiker/logo perusahaan), cukup timpa file-file di atas dengan ukuran
yang sama, atau generate ulang menggunakan tools online seperti
[realfavicongenerator.net](https://realfavicongenerator.net).

### Warna Brand
Skema warna mengikuti identitas resmi logo DWT — **Merah, Biru Navy,
Putih**. Didefinisikan di `tailwind.config.ts` dengan nama token `gold`
(merah) dan `navy` (biru tua), supaya seluruh komponen yang sudah
dibangun otomatis konsisten:

```ts
navy: { ... }  // Biru tua DWT — dipakai untuk teks gelap, background gradient
gold: { ... }  // Merah DWT — dipakai untuk aksen, tombol CTA, highlight
```

> Catatan penamaan: token `gold`/`navy` dipertahankan secara teknis
> agar struktur kelas Tailwind di seluruh komponen tidak perlu diubah
> satu per satu — namun **nilai warnanya sudah Merah & Biru** sesuai
> logo resmi, bukan emas/navy seperti namanya.

---

## 6. Cara Mengganti Data (Tanpa Coding Mendalam)

Semua konten "bisa berubah" diletakkan di folder **`src/data/`** dalam
bentuk array TypeScript yang mudah dibaca:

### Mengganti / menambah Paket Wisata
Edit `src/data/packages.ts`. Setiap paket punya struktur:

```ts
{
  id: "pkg-001",
  slug: "wisata-keluarga-bandung-3d2n", // dipakai di URL /paket/slug-ini
  name: "Wisata Keluarga Bandung 3D2N",
  category: "keluarga", // keluarga | alam | kota | religi | rombongan | custom
  duration: "3 Hari 2 Malam",
  location: "Bandung, Jawa Barat",
  coverImage: "url-gambar",
  gallery: ["url-1", "url-2", "url-3"],
  facilities: ["Transportasi bus AC", "..."],
  priceEstimate: "Rp 1.250.000",
  itinerary: [ { day: 1, title: "...", activities: ["...", "..."] } ],
  ...
}
```

Tambahkan object baru ke array `packages` untuk menambah paket baru —
halaman detail (`/paket/[slug]`) akan otomatis terbentuk karena
menggunakan `generateStaticParams`.

### Mengganti Layanan Utama
Edit `src/data/services.ts`.

### Mengganti Testimoni
Edit `src/data/testimonials.ts`.

### Mengganti Galeri
Edit `src/data/gallery.ts`.

### Mengganti FAQ
Edit `src/data/faqs.ts`.

### Mengganti Gambar Placeholder dengan Gambar Asli
Saat ini seluruh gambar menggunakan URL Unsplash (placeholder
berkualitas tinggi, gratis, dan legal dipakai). Untuk mengganti dengan
foto asli milik DWT (foto armada bus, dokumentasi perjalanan, dll):

1. Letakkan file gambar di folder `public/images/`.
2. Ganti nilai field gambar di file data terkait menjadi path lokal,
   contoh: `coverImage: "/images/nama-file.jpg"`.

Tidak perlu mengubah komponen apa pun — semua sudah menggunakan
`next/image` yang mendukung path lokal maupun URL eksternal.

---

## 7. Arsitektur Siap untuk CMS / Database

Project ini sengaja dipisahkan antara **data** (`src/data/`), **tipe**
(`src/types/`), dan **tampilan** (`src/components/`, `src/app/`) agar
mudah dikembangkan lebih lanjut. Tipe data di `src/types/index.ts`
(misalnya `TravelPackage`, `Service`, `Testimonial`) sudah dirancang
selaras dengan struktur tabel database/CMS pada umumnya, sehingga saat
nanti ingin pindah ke:

- **Database** (PostgreSQL/MySQL via Prisma, Supabase, dll), atau
- **Headless CMS** (Sanity, Strapi, Contentful, dll)

Anda hanya perlu mengganti isi file di `src/data/*.ts` dengan fungsi
`fetch`/query ke sumber data baru — struktur halaman (`page.tsx`) dan
komponen tampilan tidak perlu diubah sama sekali, karena keduanya hanya
mengonsumsi data dengan bentuk (interface) yang sama.

---

## 8. Halaman yang Tersedia

| Route                  | Keterangan                                          |
| ----------------------- | --------------------------------------------------- |
| `/`                     | Home — hero, layanan, keunggulan, paket populer, galeri, testimoni, CTA |
| `/layanan`              | Detail 4 kategori layanan (transportasi, wisata, rombongan, custom) |
| `/paket`                | Daftar paket wisata + filter kategori                |
| `/paket/[slug]`         | Detail paket: itinerary, fasilitas, galeri, harga, booking WA |
| `/galeri`               | Galeri foto perjalanan + filter kategori + lightbox  |
| `/kontak`               | Form konsultasi → WhatsApp + info kontak (2 nomor WA) + FAQ |
| `/tentang`              | Profil perusahaan, visi & misi                       |

---

## 9. Fitur Tambahan yang Sudah Disiapkan

- ✅ Floating WhatsApp button di seluruh halaman
- ✅ Animasi smooth (Framer Motion) di hampir semua section
- ✅ Navbar modern dengan efek scroll & mobile menu
- ✅ Footer profesional dengan informasi lengkap (alamat, 2 nomor WA, email)
- ✅ Loading screen (built-in Next.js `loading.tsx`)
- ✅ Dark mode siap pakai (class `dark` di Tailwind, tinggal diaktifkan via toggle bila diperlukan)
- ✅ SEO: metadata per halaman, Open Graph, sitemap.xml, robots.txt
- ✅ Custom 404 page
- ✅ Form kontak yang langsung membentuk pesan WhatsApp terformat

---

## 10. Catatan Mengaktifkan Dark Mode Toggle (Opsional)

Variabel warna dark mode sudah didefinisikan di `globals.css` (class
`.dark`). Untuk mengaktifkan toggle dark mode di navbar, tambahkan
state sederhana yang menambah/menghapus class `dark` pada elemen
`<html>`, misalnya menggunakan library `next-themes`.

---

## 11. Lisensi Gambar

Gambar placeholder yang dipakai bersumber dari [Unsplash](https://unsplash.com)
dan bebas digunakan secara komersial (Unsplash License). Disarankan
mengganti dengan foto asli armada dan dokumentasi perjalanan DWT untuk
membangun kepercayaan dan keaslian brand setelah go-live.

---

## 12. Dukungan Pengembangan Lanjutan

Beberapa ide pengembangan berikutnya yang dapat ditambahkan tanpa
mengubah arsitektur dasar:
- Integrasi CMS (Sanity/Strapi) untuk paket & galeri
- Sistem booking online dengan pembayaran (Midtrans/Xendit)
- Dashboard admin internal (Next.js + database)
- Multi-bahasa (Indonesia/Inggris) dengan `next-intl`
- Blog/artikel wisata untuk SEO content marketing

---

**PT. Duta Wisata Transportindo** — DWT, Solusi Perjalanan Anda.
Kompak • Profesional • Aman • Terpercaya
