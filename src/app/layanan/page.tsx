import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { ServiceDetailBlock } from "@/components/shared/service-detail-block";
import { CTASection } from "@/components/sections/cta-section";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Layanan — Transportasi, Wisata, Rombongan & Custom Trip",
  description:
    "Layanan lengkap PT. Duta Wisata Transportindo (DWT): sewa transportasi, paket wisata keluarga/alam/kota/religi, perjalanan rombongan untuk komunitas/instansi/sekolah, dan custom trip sesuai kebutuhan.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Layanan Kami"
        title="Layanan Lengkap untuk Setiap Jenis Perjalanan"
        description="Mulai dari sewa kendaraan, paket wisata, perjalanan rombongan, hingga itinerary custom — semua dalam satu partner perjalanan terpercaya."
      />

      <section className="bg-cream">
        <div className="container-px mx-auto max-w-6xl divide-y divide-navy-100">
          {services.map((service, i) => (
            <ServiceDetailBlock key={service.id} service={service} reversed={i % 2 === 1} />
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
