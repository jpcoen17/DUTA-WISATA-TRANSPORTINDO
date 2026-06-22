import Link from "next/link";
import { Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-cream px-5 py-24">
      <div className="text-center">
        <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-navy-gradient text-gold-300">
          <Compass className="h-9 w-9" />
        </span>
        <h1 className="mt-6 font-display text-4xl font-extrabold text-navy-900">404</h1>
        <p className="mt-3 text-navy-600">
          Sepertinya Anda tersesat dari jalur perjalanan. Halaman yang Anda
          cari tidak ditemukan.
        </p>
        <Button variant="gold" size="lg" className="mt-8" asChild>
          <Link href="/">Kembali ke Beranda</Link>
        </Button>
      </div>
    </section>
  );
}
