import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { WhyUsSection } from "@/components/sections/why-us-section";
import { CTASection } from "@/components/sections/cta-section";
import { Target, Eye } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "PT. Duta Wisata Transportindo (DWT) adalah perusahaan jasa transportasi dan wisata yang mengedepankan keamanan, kenyamanan, dan profesionalisme. DWT - Solusi Perjalanan Anda.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Tentang Kami"
        title="Mengenal PT. Duta Wisata Transportindo"
        description="Perusahaan jasa transportasi dan wisata yang mengedepankan keamanan, kenyamanan, dan profesionalisme di setiap perjalanan."
      />

      <section className="section-py bg-cream">
        <div className="container-px mx-auto max-w-4xl text-center">
          <p className="text-balance text-lg leading-relaxed text-navy-700">
            {SITE_CONFIG.description}
          </p>
          <p className="mt-5 text-balance font-display text-base font-bold uppercase tracking-wider text-gold-600">
            {SITE_CONFIG.shortCode} - Solusi Perjalanan Anda
          </p>
          <p className="mt-2 text-balance font-display text-sm font-semibold uppercase tracking-widest text-navy-900">
            {SITE_CONFIG.motto}
          </p>
        </div>

        <div className="container-px mx-auto mt-16 grid max-w-5xl gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-navy-100 bg-white p-8 shadow-sm">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-gradient text-gold-300">
              <Target className="h-6 w-6" />
            </span>
            <h3 className="mt-5 font-display text-xl font-bold text-navy-900">
              Misi Kami
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-navy-600">
              Memberikan layanan transportasi dan wisata yang aman, nyaman,
              dan profesional untuk setiap individu, keluarga, komunitas, dan
              instansi — sehingga setiap perjalanan menjadi pengalaman yang
              berkesan tanpa ribet.
            </p>
          </div>
          <div className="rounded-2xl border border-navy-100 bg-white p-8 shadow-sm">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-gradient text-white">
              <Eye className="h-6 w-6" />
            </span>
            <h3 className="mt-5 font-display text-xl font-bold text-navy-900">
              Visi Kami
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-navy-600">
              Menjadi perusahaan jasa transportasi dan wisata tepercaya nomor
              satu di Indonesia yang dikenal karena layanan yang kompak,
              profesional, aman, dan terpercaya.
            </p>
          </div>
        </div>
      </section>

      <WhyUsSection />
      <CTASection />
    </>
  );
}
