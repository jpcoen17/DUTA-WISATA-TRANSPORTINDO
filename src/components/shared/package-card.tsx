import Image from "next/image";
import Link from "next/link";
import { MapPin, Clock, ArrowRight } from "lucide-react";
import { TravelPackage } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function PackageCard({ pkg }: { pkg: TravelPackage }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
      <div className="relative h-52 w-full overflow-hidden">
        <Image
          src={pkg.coverImage}
          alt={pkg.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, 380px"
        />
        {pkg.isPopular && (
          <Badge variant="gold" className="absolute left-4 top-4">
            Populer
          </Badge>
        )}
        <div className="absolute inset-x-4 bottom-4 flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-navy-800 backdrop-blur-sm">
          <MapPin className="h-3.5 w-3.5 text-gold-600" />
          {pkg.location}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-gold-600">
          <Clock className="h-3.5 w-3.5" />
          {pkg.duration}
        </div>
        <h3 className="mt-2.5 font-display text-lg font-bold leading-snug text-navy-900">
          {pkg.name}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-600">
          {pkg.shortDescription}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {pkg.facilities.slice(0, 3).map((f) => (
            <span
              key={f}
              className="rounded-full bg-navy-50 px-2.5 py-1 text-[0.7rem] font-medium text-navy-600"
            >
              {f}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-navy-100 pt-5">
          <div>
            <p className="text-xs text-navy-500">Mulai dari</p>
            <p className="font-display text-lg font-extrabold text-navy-900">
              {pkg.priceEstimate}
            </p>
          </div>
          <Button size="sm" variant="default" asChild>
            <Link href={`/paket/${pkg.slug}`}>
              Detail
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
