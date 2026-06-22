"use client";

import { ItineraryDay } from "@/types";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function ItineraryAccordion({ itinerary }: { itinerary: ItineraryDay[] }) {
  return (
    <Accordion type="single" collapsible defaultValue={`day-${itinerary[0]?.day}`}>
      {itinerary.map((day) => (
        <AccordionItem key={day.day} value={`day-${day.day}`}>
          <AccordionTrigger>
            <span className="flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold-gradient text-sm font-bold text-navy-900">
                {day.day}
              </span>
              {day.title}
            </span>
          </AccordionTrigger>
          <AccordionContent>
            <ul className="ml-11 list-disc space-y-1.5 pl-1">
              {day.activities.map((act) => (
                <li key={act}>{act}</li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
