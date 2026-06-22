"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Expand } from "lucide-react";
import { galleryItems, galleryCategories } from "@/data/gallery";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export function GalleryGrid() {
  const [activeCategory, setActiveCategory] = useState("Semua");

  const filtered = useMemo(() => {
    if (activeCategory === "Semua") return galleryItems;
    return galleryItems.filter((g) => g.category === activeCategory);
  }, [activeCategory]);

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2.5">
        {galleryCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300",
              activeCategory === cat
                ? "bg-gold-gradient text-navy-900 shadow-md"
                : "bg-white text-navy-600 hover:bg-navy-50 border border-navy-100"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <motion.div layout className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.3 }}
            >
              <Dialog>
                <DialogTrigger asChild>
                  <button className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 flex flex-col items-start justify-end bg-gradient-to-t from-navy-950/80 via-navy-950/10 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <Expand className="mb-2 h-5 w-5 text-cream" />
                      <p className="text-sm font-semibold text-cream">{item.title}</p>
                      <p className="text-xs text-navy-200">{item.category}</p>
                    </div>
                  </button>
                </DialogTrigger>
                <DialogContent>
                  <div className="relative aspect-[4/3] w-full">
                    <Image src={item.image} alt={item.title} fill className="object-cover" sizes="800px" />
                  </div>
                </DialogContent>
              </Dialog>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
