"use client";

import { useState } from "react";
import Image from "next/image";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

export function PackageGalleryGrid({
  images,
  name,
}: {
  images: string[];
  name: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {images.map((img, i) => (
        <Dialog
          key={img}
          open={openIndex === i}
          onOpenChange={(v) => setOpenIndex(v ? i : null)}
        >
          <DialogTrigger asChild>
            <button className="relative aspect-square overflow-hidden rounded-xl">
              <Image
                src={img}
                alt={`${name} - foto ${i + 1}`}
                fill
                className="object-cover transition-transform duration-300 hover:scale-110"
                sizes="220px"
              />
            </button>
          </DialogTrigger>
          <DialogContent>
            <div className="relative aspect-video w-full">
              <Image src={img} alt={`${name} - foto ${i + 1}`} fill className="object-cover" sizes="800px" />
            </div>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  );
}
