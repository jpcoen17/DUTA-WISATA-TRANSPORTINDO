import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  MapPin,
  Clock,
  Users,
  Check,
  MessageCircle,
  ChevronRight,
} from "lucide-react";
import { packages, getPackageBySlug } from "@/data/packages";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { buildWhatsAppLink } from "@/lib/constants";
import { CTASection } from "@/components/sections/cta-section";
import { ItineraryAccordion } from "@/components/shared/itinerary-accordion";
import { PackageGalleryGrid } from "@/components/shared/package-gallery-grid";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return packages.map((pkg) => ({ slug: pkg.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  if (!pkg) return { title: "Paket Tidak Ditemukan" };

  return {
    title: `${pkg.name} — ${pkg.duration}`,
    description: pkg.shortDescription,
  };
}

export default async function PackageDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);

  if (!pkg) notFound();

  const waMessage = `Halo PT. Duta Wisata Transportindo, saya ingin booking paket "${pkg.name}" (${pkg.duration}). Mohon info lebih lanjut.`;

  return (
    <>
      <section className="relative pt-28 sm:pt-32">
        <div className="relative h-[45vh] min-h-[320px] w-full overflow-hidden sm:h-[55vh]">
          <Image
            src={pkg.coverImage}
            alt={pkg.name}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/30 to-navy-950/10" />
          <div className="container-px absolute inset-x-0 bottom-0 mx-auto max-w-6xl pb-10">
            <nav className="mb-4 flex items-center gap-1.5 text-xs text-navy-200">
              <Link href="/" className="hover:text-gold-300">
                Home
              </Link>
              <ChevronRight className="h-3 w-3" />
              <Link href="/paket" className="hover:text-gold-300">
                Paket Wisata
              </Link>
              <ChevronRight className="h-3 w-3" />
              <span className="text-gold-300">{pkg.name}</span>
            </nav>
            {pkg.isPopular && <Badge variant="gold" className="mb-3">Populer</Badge>}
            <h1 className="max-w-2xl font-display text-3xl font-extrabold text-cream sm:text-4xl">
              {pkg.name}
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-5 text-sm text-navy-200">
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-gold-400" /> {pkg.location}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-gold-400" /> {pkg.duration}
              </span>
              {pkg.minPax && (
                <span className="flex items-center gap-1.5">
                  <Users className="h-4 w-4 text-gold-400" /> Min. {pkg.minPax} peserta
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream section-py">
        <div className="container-px mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <div>
              <h2 className="font-display text-2xl font-bold text-navy-900">
                Tentang Paket Ini
              </h2>
              <p className="mt-4 leading-relaxed text-navy-600">{pkg.description}</p>
            </div>

            <div className="mt-12">
              <h2 className="font-display text-2xl font-bold text-navy-900">Itinerary</h2>
              <div className="mt-5">
                <ItineraryAccordion itinerary={pkg.itinerary} />
              </div>
            </div>

            <div className="mt-12">
              <h2 className="font-display text-2xl font-bold text-navy-900">Galeri</h2>
              <div className="mt-5">
                <PackageGalleryGrid images={pkg.gallery} name={pkg.name} />
              </div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-sm">
              <h3 className="font-display text-lg font-bold text-navy-900">Fasilitas</h3>
              <ul className="mt-4 space-y-2.5">
                {pkg.facilities.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-navy-700">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-100 text-gold-700">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-6 rounded-xl bg-navy-50 p-5">
                <p className="text-xs text-navy-500">Estimasi Harga</p>
                <p className="mt-1 font-display text-2xl font-extrabold text-navy-900">
                  {pkg.priceEstimate}
                </p>
                <p className="mt-1 text-xs text-navy-500">{pkg.priceNote}</p>
              </div>

              <Button variant="gold" size="lg" className="mt-5 w-full" asChild>
                <a
                  href={buildWhatsAppLink(waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" />
                  Booking via WhatsApp
                </a>
              </Button>
              <p className="mt-3 text-center text-xs text-navy-400">
                Estimasi harga dapat berubah sesuai musim & jumlah peserta.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <CTASection />
    </>
  );
}
