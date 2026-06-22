"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Bus, MapPinned, Users, Sparkles, ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

const icons = { Bus, MapPinned, Users, Sparkles };

export function ServicesSection() {
  return (
    <section className="section-py bg-cream">
      <div className="container-px mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="badge-eyebrow">Layanan Utama</span>
          <h2 className="mt-5 text-balance font-display text-3xl font-extrabold text-navy-900 sm:text-4xl">
            Satu Partner, Semua Kebutuhan Perjalanan
          </h2>
          <p className="mt-4 text-balance text-navy-600">
            Dari sewa transportasi hingga merancang itinerary custom, kami
            hadir untuk membuat setiap perjalanan Anda lebih mudah.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => {
            const Icon = icons[service.icon as keyof typeof icons] ?? Sparkles;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <Link
                  href={`/layanan#${service.category}`}
                  className={cn(
                    "group flex h-full flex-col rounded-2xl border border-navy-100 bg-white p-7 shadow-sm transition-all duration-300",
                    "hover:-translate-y-1.5 hover:border-gold-300 hover:shadow-xl"
                  )}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-gradient text-gold-300 transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-navy-900">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-navy-600">
                    {service.shortDescription}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-600">
                    Pelajari lebih lanjut
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
