import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { ContactForm } from "@/components/shared/contact-form";
import { FAQSection } from "@/components/sections/faq-section";
import { Button } from "@/components/ui/button";
import { buildWhatsAppLink, SITE_CONFIG, WHATSAPP_DEFAULT_MESSAGE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Kontak Kami",
  description:
    "Hubungi PT. Duta Wisata Transportindo (DWT) untuk konsultasi paket wisata, sewa transportasi, perjalanan rombongan, atau custom trip. Respon cepat melalui WhatsApp.",
};

const contactInfo = [
  {
    icon: MapPin,
    label: "Alamat",
    value: SITE_CONFIG.address,
    href: undefined as string | undefined,
  },
  {
    icon: Phone,
    label: "WhatsApp 1",
    value: SITE_CONFIG.whatsappDisplay,
    href: `https://wa.me/${SITE_CONFIG.whatsappNumber}`,
  },
  {
    icon: Phone,
    label: "WhatsApp 2",
    value: SITE_CONFIG.whatsappAltDisplay,
    href: `https://wa.me/${SITE_CONFIG.whatsappAltNumber}`,
  },
  {
    icon: Mail,
    label: "Email",
    value: SITE_CONFIG.email,
    href: `mailto:${SITE_CONFIG.email}`,
  },
  {
    icon: Clock,
    label: "Jam Operasional",
    value: SITE_CONFIG.operatingHours,
    href: undefined as string | undefined,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Kontak Kami"
        title="Konsultasikan Perjalanan Anda Sekarang"
        description="Tim kami siap membantu menjawab pertanyaan dan menyusun rencana perjalanan terbaik untuk Anda."
      />

      <section className="section-py bg-cream">
        <div className="container-px mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <h2 className="font-display text-2xl font-bold text-navy-900">
              Informasi Kontak
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-navy-600">
              Hubungi kami langsung melalui WhatsApp untuk respon tercepat,
              atau isi formulir di samping untuk konsultasi terjadwal.
            </p>

            <div className="mt-7 space-y-5">
              {contactInfo.map((info) => (
                <div key={info.label} className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-gradient text-gold-300">
                    <info.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-navy-400">
                      {info.label}
                    </p>
                    {info.href ? (
                      <a
                        href={info.href}
                        target={info.href.startsWith("http") ? "_blank" : undefined}
                        rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="mt-1 block text-sm font-medium text-navy-800 hover:text-gold-600"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="mt-1 text-sm font-medium text-navy-800">{info.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <Button variant="whatsapp" size="lg" className="mt-8 w-full sm:w-auto" asChild>
              <a
                href={buildWhatsAppLink(WHATSAPP_DEFAULT_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" />
                Chat Langsung di WhatsApp
              </a>
            </Button>
          </div>

          <ContactForm />
        </div>
      </section>

      <FAQSection />
    </>
  );
}
