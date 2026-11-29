import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { demoTrips } from "@/data/demo-trips";
import { money } from "@/lib/trip/export-markdown";
import { cn } from "@/lib/utils";
import lisbonPostcard from "../../../public/lisbon-postcard.webp";
import tokyoPostcard from "../../../public/tokyo-postcard.webp";

export const metadata: Metadata = { title: "Sample trips — PocketTripAI" };

const illustrations = {
  lisbon: { image: lisbonPostcard, alt: "Illustration of Alfama rooftops in Lisbon" },
  tokyo: { image: tokyoPostcard, alt: "Illustration of Tokyo Skytree from the Sumida River" },
};

export default function DemoPage() {
  return (
    <main className="page-frame">
      <header>
        <h1 className="page-title">Explore sample trips</h1>
        <p className="page-lead">
          Pick a trip to see its day-by-day itinerary, individual activity
          prices, and budget breakdown. No account needed.
        </p>
      </header>

      <ul className="mt-8 grid gap-5 md:grid-cols-2">
        {demoTrips.map(({ slug, title, description, itinerary, budgetAmount, currency }) => (
          <li key={slug}>
            <Link
              href={`/demo/${slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-md border bg-card hover:border-primary focus-visible:outline-2 focus-visible:outline-primary"
            >
              <Image
                src={illustrations[slug].image}
                alt={illustrations[slug].alt}
                sizes="(min-width: 1152px) 550px, (min-width: 768px) 48vw, 100vw"
                className="aspect-video w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="text-sm text-muted-foreground">
                  {itinerary.days} days · {itinerary.partySize} {itinerary.partySize === 1 ? "traveler" : "travelers"}
                </p>
                <h2 className="mt-1 text-3xl font-normal tracking-tight">{title}</h2>
                <p className="mt-2 text-muted-foreground">{description}</p>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-5 text-sm">
                  <p className="font-medium text-primary underline-offset-4 group-hover:underline">View itinerary</p>
                  <p className="text-muted-foreground">{money(budgetAmount, currency)} trip budget</p>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      <section className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t pt-5">
        <h2 className="text-2xl font-normal tracking-tight">Ready to plan your own trip?</h2>
        <Link href="/plan" className={cn(buttonVariants(), "h-11 rounded-sm px-4")}>
          Plan my own trip
        </Link>
      </section>
    </main>
  );
}
