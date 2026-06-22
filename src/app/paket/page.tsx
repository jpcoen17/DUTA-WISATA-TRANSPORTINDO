import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { PackageGrid } from "@/components/shared/package-grid";
import { CTASection } from "@/components/sections/cta-section";

export const metadata: Metadata = {
  title: "Paket Wisata — Keluarga, Alam, Kota, Religi, Rombongan & Custom",
  description:
    "Jelajahi pilihan paket wisata PT. Duta Wisata Transportindo (DWT): wisata keluarga, wisata alam, wisata kota, ziarah religi Wali Songo, paket rombongan untuk instansi/sekolah, dan custom trip sesuai kebutuhan Anda.",
};

export default function PackagesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Paket Wisata"
        title="Temukan Paket Wisata yang Sesuai untuk Anda"
        description="Filter berdasarkan kategori untuk menemukan paket yang paling cocok dengan rencana perjalanan Anda."
      />

      <section className="section-py bg-cream">
        <div className="container-px mx-auto max-w-7xl">
          <PackageGrid />
        </div>
      </section>

      <CTASection />
    </>
  );
}
