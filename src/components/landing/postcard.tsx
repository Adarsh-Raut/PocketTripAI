import Image from "next/image";
import Link from "next/link";
import { PostcardDays } from "@/components/landing/postcard-days";
import { buttonVariants } from "@/components/ui/button";
import { demoTrips } from "@/data/demo-trips";
import { money } from "@/lib/trip/export-markdown";
import { cn } from "@/lib/utils";
import lisbonPostcard from "../../../public/lisbon-postcard.webp";

export function Postcard() {
  const [lisbon] = demoTrips;
  const { itinerary, budget, currency, hardBudgetPerPerson } = lisbon;
  const estimate = budget.ok ? budget.perPersonTotal : itinerary.totalBudget;
  const difference = hardBudgetPerPerson - estimate;
  const balance = difference >= 0
    ? `${money(difference, currency)} under ${money(hardBudgetPerPerson, currency)}`
    : `${money(-difference, currency)} over ${money(hardBudgetPerPerson, currency)}`;

  return (
    <>
      <section className="mx-auto grid w-full max-w-6xl items-center gap-9 px-5 py-10 sm:px-6 sm:py-14 md:grid-cols-[0.94fr_1.06fr] lg:gap-16 lg:py-16">
        <div>
          <h1 className="text-balance font-heading text-[clamp(2.75rem,5.5vw,4.125rem)] leading-[0.98] font-normal tracking-[-0.055em]">
            Make room for the good parts.
          </h1>
          <p className="mt-5 max-w-[39ch] text-base leading-relaxed text-foreground/75 sm:text-lg">
            Bring a destination and a budget. Leave with a day-by-day trip you
            can make your own.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/demo" className={cn(buttonVariants(), "h-11 rounded-sm px-4")}>
              Try the demo
            </Link>
            <Link
              href="/plan"
              className="inline-flex min-h-11 items-center text-sm font-medium underline decoration-foreground/45 underline-offset-4 hover:decoration-current"
            >
              Plan my trip
            </Link>
          </div>
        </div>

        <figure className="overflow-hidden rounded-sm bg-secondary">
          <Image
            src={lisbonPostcard}
            alt="Illustration of Alfama’s terracotta rooftops above the Tagus River in Lisbon"
            sizes="(min-width: 1152px) 560px, (min-width: 768px) 48vw, 100vw"
            loading="eager"
            fetchPriority="high"
            className="aspect-[1.7] w-full object-cover"
          />
          <figcaption className="p-4 sm:p-5">
            <p className="text-sm text-foreground/75">Sample trip · 14–18 May</p>
            <p className="mt-1 font-heading text-2xl tracking-tight sm:text-[1.75rem]">
              Five days in Lisbon
            </p>
            <p className="mt-2 font-heading text-3xl tracking-tight tabular-nums">
              {money(estimate, currency)}
            </p>
            <p className="text-sm text-foreground/75">{balance}</p>
            <dl className="mt-3 text-sm">
              <div className="flex justify-between gap-3 border-t border-foreground/15 py-1.5">
                <dt>Old town walks</dt>
                <dd>Alfama</dd>
              </div>
              <div className="flex justify-between gap-3 border-t border-foreground/15 pt-1.5">
                <dt>Riverside cafés</dt>
                <dd>Belém</dd>
              </div>
            </dl>
          </figcaption>
        </figure>
      </section>

      <section
        id="sample-trip"
        aria-labelledby="sample-trip-heading"
        className="scroll-mt-20 border-y border-foreground/15"
      >
        <div className="mx-auto w-full max-w-6xl px-5 py-9 sm:px-6 sm:py-12">
          <div className="mb-6">
            <h2 id="sample-trip-heading" className="text-3xl font-normal tracking-tight sm:text-4xl">
              Lisbon, at your pace.
            </h2>
            <p className="mt-2 text-foreground/75">
              From the lanes of Alfama to a day by the Atlantic.
            </p>
          </div>

          <div className="grid items-start gap-6 md:grid-cols-[1fr_17rem] lg:gap-12">
            <PostcardDays days={itinerary.daysPlan} currency={currency} />

            <aside
              aria-label="Sample trip budget"
              className="rounded-sm bg-secondary p-4 sm:p-5"
            >
              <p className="text-sm text-foreground/75">Estimated total per traveler</p>
              <p className="mt-1 font-heading text-4xl tracking-tight tabular-nums">
                {money(estimate, currency)}
              </p>
              <p className="mt-1 text-sm font-medium">
                {balance}
              </p>
              <p className="mt-3 border-t border-foreground/15 pt-3 text-sm leading-relaxed text-foreground/75">
                Includes stay, meals, local transit, activities, and buffer.
                Flights are excluded.
              </p>
              <Link
                href="/demo/lisbon"
                className="mt-2 inline-flex min-h-11 items-center text-sm font-medium text-primary underline underline-offset-4"
              >
                View full Lisbon itinerary
              </Link>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
