"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Check, MessageCircle } from "lucide-react";
import { Service } from "@/types";
import { Button } from "@/components/ui/button";
import { buildWhatsAppLink } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function ServiceDetailBlock({
  service,
  reversed,
}: {
  service: Service;
  reversed?: boolean;
}) {
  return (
    <div
      id={service.category}
      className="grid scroll-mt-28 items-center gap-12 py-16 lg:grid-cols-2 lg:gap-16"
    >
      <motion.div
        initial={{ opacity: 0, x: reversed ? 40 : -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className={cn("relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl", reversed && "lg:order-2")}
      >
        <Image
          src={service.image}
          alt={service.title}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: reversed ? -40 : 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className={reversed ? "lg:order-1" : ""}
      >
        <h2 className="font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
          {service.title}
        </h2>
        <p className="mt-4 leading-relaxed text-navy-600">{service.description}</p>

        <ul className="mt-6 space-y-3">
          {service.features.map((f) => (
            <li key={f.label} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-100 text-gold-700">
                <Check className="h-3.5 w-3.5" />
              </span>
              <span className="text-sm text-navy-700">{f.label}</span>
            </li>
          ))}
        </ul>

        <Button variant="gold" size="lg" className="mt-8" asChild>
          <a
            href={buildWhatsAppLink(
              `Halo PT. Duta Wisata Transportindo, saya ingin bertanya tentang layanan ${service.title}.`
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="h-4 w-4" />
            Tanya Tentang Layanan Ini
          </a>
        </Button>
      </motion.div>
    </div>
  );
}
