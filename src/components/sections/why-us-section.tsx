"use client";

import { motion } from "framer-motion";
import { ShieldCheck, BadgeCheck, Clock3, HandHeart } from "lucide-react";
import { stats } from "@/data/faqs";

const advantages = [
  {
    icon: ShieldCheck,
    title: "Aman & Terpercaya",
    description:
      "Seluruh armada terawat berkala, driver berizin resmi, dan perjalanan dilengkapi asuransi.",
  },
  {
    icon: BadgeCheck,
    title: "Profesional",
    description:
      "Tim travel consultant berpengalaman membantu merancang perjalanan sesuai kebutuhan Anda.",
  },
  {
    icon: Clock3,
    title: "Tepat Waktu",
    description:
      "Jadwal perjalanan terkoordinasi rapi sehingga setiap itinerary berjalan sesuai rencana.",
  },
  {
    icon: HandHeart,
    title: "Layanan Personal",
    description:
      "Setiap rombongan mendapat pendampingan khusus dari awal konsultasi hingga pulang.",
  },
];

export function WhyUsSection() {
  return (
    <section className="section-py bg-navy-gradient text-cream">
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="badge-eyebrow">Mengapa Memilih Kami</span>
            <h2 className="mt-5 text-balance font-display text-3xl font-extrabold sm:text-4xl">
              Keunggulan yang Membuat Perjalanan Anda Lebih Tenang
            </h2>
            <p className="mt-4 max-w-lg text-navy-200">
              Kami memahami bahwa perjalanan yang baik dimulai dari
              perencanaan yang matang dan eksekusi yang dapat diandalkan.
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {advantages.map((adv, i) => (
                <motion.div
                  key={adv.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="flex gap-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-gradient text-navy-900">
                    <adv.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-cream">
                      {adv.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-navy-300">
                      {adv.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-2xl border border-white/10 bg-white/5 p-7 text-center backdrop-blur-sm"
              >
                <p className="font-display text-4xl font-extrabold text-gold-400">
                  {stat.value}
                  <span className="text-2xl">{stat.suffix}</span>
                </p>
                <p className="mt-2 text-sm font-medium text-navy-200">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
