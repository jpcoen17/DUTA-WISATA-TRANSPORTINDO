"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Star, Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";

export function TestimonialsSection() {
  return (
    <section className="section-py overflow-hidden bg-navy-50/40">
      <div className="container-px mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="badge-eyebrow">Testimoni Pelanggan</span>
          <h2 className="mt-5 text-balance font-display text-3xl font-extrabold text-navy-900 sm:text-4xl">
            Apa Kata Mereka yang Sudah Mencoba
          </h2>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.slice(0, 6).map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative flex flex-col rounded-2xl bg-white p-7 shadow-sm"
            >
              <Quote className="absolute right-6 top-6 h-8 w-8 text-gold-100" />
              <div className="flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-gold-500 text-gold-500" />
                ))}
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-navy-700">
                &ldquo;{t.message}&rdquo;
              </p>
              <div className="mt-6 flex items-center gap-3 border-t border-navy-100 pt-5">
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full">
                  <Image src={t.avatar} alt={t.name} fill className="object-cover" sizes="44px" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-navy-900">{t.name}</p>
                  <p className="text-xs text-navy-500">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
