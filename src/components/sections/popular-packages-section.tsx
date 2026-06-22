"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { popularPackages } from "@/data/packages";
import { PackageCard } from "@/components/shared/package-card";
import { Button } from "@/components/ui/button";

export function PopularPackagesSection() {
  return (
    <section className="section-py bg-navy-50/40">
      <div className="container-px mx-auto max-w-7xl">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <span className="badge-eyebrow">Paket Favorit</span>
            <h2 className="mt-5 text-balance font-display text-3xl font-extrabold text-navy-900 sm:text-4xl">
              Paket Wisata Paling Diminati
            </h2>
            <p className="mt-4 text-navy-600">
              Pilihan paket yang paling sering dipesan oleh keluarga,
              komunitas, dan instansi.
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/paket">
              Lihat Semua Paket
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {popularPackages.map((pkg, i) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <PackageCard pkg={pkg} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
