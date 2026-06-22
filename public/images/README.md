# Folder Gambar Lokal

Folder ini disiapkan untuk menyimpan gambar asli milik PT. Duta Wisata Transportindo
(logo resmi, foto armada, foto destinasi, dsb) apabila ingin berpindah
dari gambar placeholder Unsplash ke aset gambar sendiri.

## Cara mengganti gambar placeholder dengan gambar sendiri

1. Simpan file gambar Anda di folder ini, misalnya `public/images/bus-pariwisata.jpg`.
2. Buka file data terkait di `src/data/` (contoh: `services.ts`, `packages.ts`, `gallery.ts`).
3. Ganti nilai `image` / `coverImage` / `gallery` dari URL Unsplash menjadi path lokal, contoh:

```ts
image: "/images/bus-pariwisata.jpg",
```

4. Pastikan nama file tidak mengandung spasi (gunakan tanda hubung `-`).

Tidak ada perubahan kode lain yang diperlukan karena seluruh komponen
sudah menggunakan `next/image` yang otomatis mendukung path lokal maupun
URL eksternal.
