import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { GalleryGrid } from "@/components/shared/gallery-grid";
import { CTASection } from "@/components/sections/cta-section";

export const metadata: Metadata = {
  title: "Galeri Perjalanan",
  description:
    "Lihat momen-momen perjalanan wisatawan, komunitas, instansi, dan keluarga bersama PT. Duta Wisata Transportindo (DWT) di berbagai destinasi.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Galeri"
        title="Momen Perjalanan Bersama Duta Wisata"
        description="Kumpulan foto dari berbagai perjalanan wisata, rombongan, dan custom trip yang telah kami layani."
      />

      <section className="section-py bg-cream">
        <div className="container-px mx-auto max-w-7xl">
          <GalleryGrid />
        </div>
      </section>

      <CTASection />
    </>
  );
}
