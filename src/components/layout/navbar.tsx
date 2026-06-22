"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { buildWhatsAppLink, SITE_CONFIG, WHATSAPP_DEFAULT_MESSAGE } from "@/lib/constants";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/layanan", label: "Layanan" },
  { href: "/paket", label: "Paket Wisata" },
  { href: "/galeri", label: "Galeri" },
  { href: "/kontak", label: "Kontak" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300",
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm dark:bg-navy-950/90"
          : "bg-transparent"
      )}
    >
      <div className="container-px mx-auto flex h-20 max-w-7xl items-center justify-between">
        <Link href="/" className="z-50" aria-label="PT. Duta Wisata Transportindo - Beranda">
          <Logo theme={scrolled ? "light" : "dark"} />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative text-sm font-semibold transition-colors hover:text-gold-400",
                  isActive
                    ? "text-gold-500"
                    : scrolled
                      ? "text-navy-800"
                      : "text-cream"
                )}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1.5 left-0 right-0 h-0.5 rounded-full bg-gold-gradient"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${SITE_CONFIG.whatsappNumber}`}
            className={cn(
              "flex items-center gap-2 text-sm font-semibold transition-colors hover:text-gold-500",
              scrolled ? "text-navy-700" : "text-cream"
            )}
          >
            <Phone className="h-4 w-4" />
            {SITE_CONFIG.whatsappDisplay}
          </a>
          <Button variant="gold" size="default" asChild>
            <a
              href={buildWhatsAppLink(WHATSAPP_DEFAULT_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Konsultasi Gratis
            </a>
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "z-50 flex h-10 w-10 items-center justify-center rounded-full transition-colors lg:hidden",
            scrolled || open ? "text-navy-900" : "text-cream"
          )}
          aria-label={open ? "Tutup menu" : "Buka menu"}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden bg-white shadow-lg lg:hidden dark:bg-navy-950"
          >
            <nav className="container-px mx-auto flex flex-col gap-1 py-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-lg px-3 py-3 text-base font-semibold transition-colors",
                    pathname === link.href
                      ? "bg-gold-50 text-gold-700"
                      : "text-navy-800 hover:bg-navy-50"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Button variant="gold" size="lg" className="mt-3 w-full" asChild>
                <a
                  href={buildWhatsAppLink(WHATSAPP_DEFAULT_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Konsultasi via WhatsApp
                </a>
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
