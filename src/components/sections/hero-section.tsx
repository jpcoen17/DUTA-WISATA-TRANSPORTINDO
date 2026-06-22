"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { buildWhatsAppLink } from "@/lib/constants";

const heroFade = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-navy-gradient pt-32 pb-20 sm:pt-40 sm:pb-28 lg:pt-44 lg:pb-32">
      {/* Ambient swoosh signature, echoing the brand's plane-trail motif */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.15]"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="heroGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f5a3a3" />
            <stop offset="100%" stopColor="#9f1117" />
          </linearGradient>
        </defs>
        <path
          d="M-50 550C150 650 450 600 700 420C900 280 1000 150 1250 80"
          stroke="url(#heroGold)"
          strokeWidth="3"
          fill="none"
        />
        <path
          d="M-50 650C200 720 500 680 750 500C950 360 1050 220 1300 140"
          stroke="url(#heroGold)"
          strokeWidth="1.5"
          fill="none"
          opacity="0.6"
        />
      </svg>

      <div className="container-px relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={heroFade}
            className="badge-eyebrow"
          >
            <Star className="h-3.5 w-3.5 fill-gold-500 text-gold-500" />
            Kompak • Profesional • Aman • Terpercaya
          </motion.div>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={heroFade}
            className="mt-6 max-w-xl text-balance font-display text-4xl font-extrabold leading-[1.1] text-cream sm:text-5xl lg:text-[3.4rem]"
          >
            <span className="gold-text">DWT</span> – Solusi Perjalanan Anda
          </motion.h1>

          <motion.p
            custom={1.5}
            initial="hidden"
            animate="visible"
            variants={heroFade}
            className="mt-3 max-w-lg text-balance font-display text-lg font-semibold text-navy-100"
          >
            Bersama PT. Duta Wisata Transportindo
          </motion.p>

          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={heroFade}
            className="mt-6 max-w-lg text-balance text-base leading-relaxed text-navy-200 sm:text-lg"
          >
            PT. Duta Wisata Transportindo adalah perusahaan jasa transportasi
            dan wisata yang mengedepankan keamanan, kenyamanan, dan
            profesionalisme di setiap perjalanan Anda.
          </motion.p>

          <motion.div
            custom={3}
            initial="hidden"
            animate="visible"
            variants={heroFade}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Button variant="gold" size="lg" asChild>
              <a
                href={buildWhatsAppLink(
                  "Halo PT. Duta Wisata Transportindo, saya ingin merencanakan perjalanan."
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                Mulai Rencanakan Perjalanan
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-cream/40 text-cream hover:bg-cream hover:text-navy-900"
              asChild
            >
              <Link href="/layanan">Lihat Layanan</Link>
            </Button>
          </motion.div>

          <motion.div
            custom={4}
            initial="hidden"
            animate="visible"
            variants={heroFade}
            className="mt-10 flex items-center gap-3 text-sm text-navy-200"
          >
            <ShieldCheck className="h-5 w-5 text-gold-400" />
            Armada terawat, driver berizin resmi, perjalanan diasuransikan.
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=1000&q=80"
              alt="Armada bus PT. Duta Wisata Transportindo"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 90vw, 480px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
          </div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-6 bottom-8 rounded-2xl bg-white p-4 shadow-xl sm:-left-10 sm:p-5"
          >
            <p className="font-display text-2xl font-extrabold text-navy-900">
              4.9<span className="text-gold-500">/5</span>
            </p>
            <p className="mt-0.5 text-xs font-medium text-navy-500">
              Rating Pelanggan
            </p>
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute -right-4 top-8 rounded-2xl bg-white p-4 shadow-xl sm:-right-8 sm:p-5"
          >
            <p className="font-display text-2xl font-extrabold text-navy-900">
              50<span className="text-gold-500">+</span>
            </p>
            <p className="mt-0.5 text-xs font-medium text-navy-500">
              Destinasi Wisata
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
