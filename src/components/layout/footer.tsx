import Link from "next/link";
import { Instagram, Facebook, MapPin, Mail, Phone, Clock } from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { SITE_CONFIG } from "@/lib/constants";

const footerLinks = [
  {
    title: "Perusahaan",
    links: [
      { label: "Tentang Kami", href: "/tentang" },
      { label: "Layanan", href: "/layanan" },
      { label: "Paket Wisata", href: "/paket" },
      { label: "Galeri", href: "/galeri" },
    ],
  },
  {
    title: "Layanan",
    links: [
      { label: "Sewa Transportasi", href: "/layanan#transportasi" },
      { label: "Paket Wisata", href: "/layanan#wisata" },
      { label: "Perjalanan Rombongan", href: "/layanan#rombongan" },
      { label: "Custom Trip", href: "/layanan#custom" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-navy-gradient text-cream">
      <div className="container-px mx-auto max-w-7xl py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo theme="dark" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-navy-200">
              {SITE_CONFIG.description}
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={SITE_CONFIG.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Duta Wisata Transportindo"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-gold-500 hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Duta Wisata Transportindo"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-gold-500 hover:text-white"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="font-display text-sm font-bold uppercase tracking-wider text-gold-400">
                {group.title}
              </h4>
              <ul className="mt-5 space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-navy-200 transition-colors hover:text-gold-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-gold-400">
              Hubungi Kami
            </h4>
            <ul className="mt-5 space-y-3.5 text-sm text-navy-200">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <span>{SITE_CONFIG.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-gold-400" />
                <span>{SITE_CONFIG.whatsappDisplay}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-gold-400" />
                <a
                  href={`https://wa.me/${SITE_CONFIG.whatsappAltNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold-300"
                >
                  {SITE_CONFIG.whatsappAltDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-gold-400" />
                <span>{SITE_CONFIG.email}</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-gold-400" />
                <span>{SITE_CONFIG.operatingHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-navy-300 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.legalName}. Seluruh hak cipta dilindungi.
          </p>
          <p>{SITE_CONFIG.motto}</p>
        </div>
      </div>
    </footer>
  );
}
