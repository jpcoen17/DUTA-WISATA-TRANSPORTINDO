"use client";

import { motion } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { buildWhatsAppLink, SITE_CONFIG } from "@/lib/constants";

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-gold-gradient py-16 sm:py-20">
      <svg
        className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 opacity-20"
        viewBox="0 0 200 200"
        aria-hidden="true"
      >
        <circle cx="100" cy="100" r="100" fill="#0a1838" />
      </svg>
      <svg
        className="pointer-events-none absolute -bottom-24 -left-10 h-64 w-64 opacity-10"
        viewBox="0 0 200 200"
        aria-hidden="true"
      >
        <circle cx="100" cy="100" r="100" fill="#0a1838" />
      </svg>

      <div className="container-px relative mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-balance font-display text-3xl font-extrabold text-white sm:text-4xl">
            Siap Merencanakan Perjalanan Berikutnya?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-balance text-white/85">
            Konsultasikan kebutuhan perjalanan Anda secara gratis. Tim kami
            siap membantu menyusun rencana terbaik untuk Anda.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button
              size="lg"
              className="bg-navy-900 text-cream hover:bg-navy-800"
              asChild
            >
              <a
                href={buildWhatsAppLink(
                  "Halo PT. Duta Wisata Transportindo, saya ingin konsultasi perjalanan."
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" />
                Chat via WhatsApp
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-navy-900"
              asChild
            >
              <a href={`tel:${SITE_CONFIG.whatsappNumber}`}>
                <Phone className="h-4 w-4" />
                {SITE_CONFIG.whatsappDisplay}
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
