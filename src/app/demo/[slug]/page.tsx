import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ItineraryView } from "@/components/onboarding/itinerary-view";
import { buttonVariants } from "@/components/ui/button";
import { demoTrips, findDemoTrip } from "@/data/demo-trips";
import { cn } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return demoTrips.map(({ slug }) => ({ slug }));
}

type DemoTripPageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: DemoTripPageProps): Promise<Metadata> {
  const trip = findDemoTrip((await params).slug);
  return { title: trip ? `${trip.title} sample trip — PocketTripAI` : "Sample trip — PocketTripAI" };
}

export default async function DemoTripPage({ params }: DemoTripPageProps) {
  const trip = findDemoTrip((await params).slug);
  if (!trip) notFound();

  return (
    <main className="page-frame">
      <header className="mx-auto mb-6 max-w-4xl border-b pb-5">
        <Link
          href="/demo"
          className="inline-flex min-h-11 items-center text-sm font-medium text-primary underline underline-offset-4"
        >
          All sample trips
        </Link>
        <h1 className="page-title">{trip.title}</h1>
        <p className="page-lead">{trip.description}</p>
        <p className="mt-3 text-sm text-muted-foreground">
          Read-only sample · Illustrative estimates · Flights excluded
        </p>
        <nav aria-label="Sample trip sections" className="mt-3 flex flex-wrap gap-2">
          <a
            href="#trip-itinerary"
            className={cn(buttonVariants({ variant: "outline" }), "h-11 rounded-sm")}
          >
            Day-by-day itinerary
          </a>
          <a
            href="#trip-budget"
            className={cn(buttonVariants({ variant: "outline" }), "h-11 rounded-sm")}
          >
            Budget breakdown
          </a>
        </nav>
      </header>

      <ItineraryView
        itinerary={trip.itinerary}
        budget={trip.budget}
        fallbackCurrency={trip.currency}
        hardBudgetPerPerson={trip.hardBudgetPerPerson}
      />

      <section className="mx-auto mt-8 flex max-w-4xl flex-wrap items-center justify-between gap-4 border-t pt-5">
        <h2 className="text-2xl font-normal tracking-tight">Make a plan for your next trip</h2>
        <Link href="/plan" className={cn(buttonVariants(), "h-11 rounded-sm px-4")}>
          Plan my own trip
        </Link>
      </section>
    </main>
  );
}
