"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { money } from "@/lib/trip/export-markdown";
import type { ItineraryDay } from "@/lib/trip/schema";

export function PostcardDays({ days, currency }: { days: ItineraryDay[]; currency: string }) {
  const [dayIndex, setDayIndex] = useState(0);
  const day = days[dayIndex];

  return (
    <div className="min-w-0">
      <div role="group" aria-label="Itinerary days" className="flex flex-wrap gap-2">
        {days.map(({ dayNumber }, index) => (
          <Button
            key={dayNumber}
            type="button"
            variant={index === dayIndex ? "default" : "outline"}
            aria-label={`Day ${dayNumber}`}
            aria-pressed={index === dayIndex}
            onClick={() => setDayIndex(index)}
            className="size-11 rounded-full px-0"
          >
            {dayNumber}
          </Button>
        ))}
      </div>
      <h3 className="mt-4 text-2xl font-normal tracking-tight">Day {day.dayNumber}</h3>
      <p className="mt-1 text-foreground/75">{day.summary}</p>
      <ul
        aria-label="Scheduled activities"
        className="mt-3 divide-y divide-foreground/15 border-y border-foreground/15"
      >
        {day.activities.map((activity) => (
          <li
            key={`${activity.time}-${activity.title}`}
            className="grid grid-cols-[3rem_minmax(0,1fr)_auto] items-baseline gap-2 py-2.5 text-sm sm:gap-4 sm:text-base"
          >
            <span className="text-sm text-foreground/75 tabular-nums">{activity.time}</span>
            <span>{activity.title}</span>
            <strong className="font-medium tabular-nums">
              {activity.cost === 0 ? "Free" : money(activity.cost, currency)}
            </strong>
          </li>
        ))}
      </ul>
    </div>
  );
}
