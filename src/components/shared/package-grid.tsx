"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { packages, packageCategories } from "@/data/packages";
import { PackageCard } from "@/components/shared/package-card";
import { cn } from "@/lib/utils";

export function PackageGrid() {
  const [activeCategory, setActiveCategory] = useState("semua");

  const filteredPackages = useMemo(() => {
    if (activeCategory === "semua") return packages;
    return packages.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2.5">
        {packageCategories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setActiveCategory(cat.value)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300",
              activeCategory === cat.value
                ? "bg-gold-gradient text-navy-900 shadow-md"
                : "bg-white text-navy-600 hover:bg-navy-50 border border-navy-100"
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <motion.div
        layout
        className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filteredPackages.map((pkg) => (
            <motion.div
              key={pkg.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <PackageCard pkg={pkg} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filteredPackages.length === 0 && (
        <div className="mt-16 text-center text-navy-500">
          Belum ada paket untuk kategori ini. Coba kategori lain atau{" "}
          <span className="font-semibold text-gold-600">hubungi kami</span>{" "}
          untuk custom trip.
        </div>
      )}
    </div>
  );
}
