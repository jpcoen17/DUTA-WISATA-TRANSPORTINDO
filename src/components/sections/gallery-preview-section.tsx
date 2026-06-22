"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { galleryItems } from "@/data/gallery";
import { Button } from "@/components/ui/button";

const preview = galleryItems.slice(0, 6);

export function GalleryPreviewSection() {
  return (
    <section className="section-py bg-cream">
      <div className="container-px mx-auto max-w-7xl">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <span className="badge-eyebrow">Galeri Perjalanan</span>
            <h2 className="mt-5 text-balance font-display text-3xl font-extrabold text-navy-900 sm:text-4xl">
              Momen Perjalanan Bersama Kami
            </h2>
          </div>
          <Button variant="outline" asChild>
            <Link href="/galeri">
              Lihat Galeri Lengkap
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {preview.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className={
                i === 0 || i === 3
                  ? "relative col-span-2 row-span-2 aspect-square overflow-hidden rounded-2xl sm:col-span-1 sm:row-span-1 lg:col-span-2 lg:row-span-2 lg:aspect-auto lg:h-full"
                  : "relative aspect-square overflow-hidden rounded-2xl"
              }
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-500 hover:scale-110"
                sizes="(max-width: 768px) 50vw, 200px"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-navy-950/70 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-300 hover:opacity-100">
                <p className="text-xs font-semibold text-cream">{item.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
