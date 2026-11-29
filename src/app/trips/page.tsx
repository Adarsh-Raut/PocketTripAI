import type { Metadata } from "next";
import Link from "next/link";
import { desc } from "drizzle-orm";
import { CalendarDays, Users } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { syncUser } from "@/lib/auth/sync-user";
import { db } from "@/db";
import { trips } from "@/db/schema";
import { LogoMark } from "@/components/layout/logo";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "My trips — PocketTripAI",
};

const styleLabel: Record<string, string> = {
  budget: "Budget",
  standard: "Standard",
  comfort: "Comfort",
  luxury: "Luxury",
};

function formatRange(start: string, end: string) {
  const startDate = new Date(`${start}T00:00:00`);
  const endDate = new Date(`${end}T00:00:00`);
  const options: Intl.DateTimeFormatOptions = {
    month: "short",
    day: "numeric",
    year: "numeric",
  };
  return `${startDate.toLocaleDateString(undefined, options)} – ${endDate.toLocaleDateString(undefined, options)}`;
}

function planBadge(status: string | undefined) {
  switch (status) {
    case "completed":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-sm bg-forest/10 px-2.5 py-1 text-xs font-medium text-forest dark:bg-sage/10 dark:text-sage">
          <span className="size-1.5 rounded-full bg-current" />
          Itinerary ready
        </span>
      );
    case "failed":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-sm bg-destructive/10 px-2.5 py-1 text-xs font-medium text-destructive">
          <span className="size-1.5 rounded-full bg-current" />
          Generation failed
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1.5 rounded-sm bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
          <span className="size-1.5 animate-pulse rounded-full bg-current" />
          Generating…
        </span>
      );
  }
}

export default async function TripsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  const appUser = await syncUser(user);

  const myTrips = await db.query.trips.findMany({
    where: (t, { eq }) => eq(t.userId, appUser.id),
    orderBy: [desc(trips.createdAt)],
    with: {
      plans: true,
    },
  });

  return (
    <main className="page-frame">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b pb-5">
        <div>
          <h1 className="page-title">My trips</h1>
          <p className="page-lead">
            Your saved AI itineraries.
          </p>
        </div>
        <Link href="/plan" className={cn(buttonVariants(), "h-11 rounded-sm px-4")}>
          Plan a new trip
        </Link>
      </div>

      {myTrips.length === 0 ? (
        <div className="rounded-md border bg-card p-6 sm:p-9">
          <LogoMark className="size-11" />
          <h2 className="mt-4 font-heading text-2xl font-normal tracking-tight">
            No trips yet
          </h2>
          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
            Tell us where you&apos;re headed and what you can spend — your first
            AI itinerary will show up here in minutes.
          </p>
          <Link href="/plan" className={cn(buttonVariants(), "mt-5 h-11 rounded-sm px-4")}>
            Plan your first trip
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {myTrips.map((trip) => {
            const plan = trip.plans[0];
            return (
              <Link
                key={trip.id}
                href={`/trips/${trip.id}`}
                className="group min-w-0 rounded-md border bg-card p-4 transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-primary sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-3">
                    <LogoMark className="size-9" />
                    <h2 className="font-heading text-2xl font-normal tracking-tight wrap-break-word">
                      {trip.destination}
                    </h2>
                  </div>
                  <span
                    className="rounded-sm bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground"
                  >
                    {styleLabel[trip.travelStyle]}
                  </span>
                </div>

                <div className="mt-5 space-y-2 text-sm text-muted-foreground">
                  <p className="flex items-center gap-2">
                    <CalendarDays className="size-3.5" />
                    {formatRange(trip.startDate, trip.endDate)}
                  </p>
                  <p className="flex items-center gap-2">
                    <Users className="size-3.5" />
                    {trip.partySize}{" "}
                    {trip.partySize === 1 ? "traveler" : "travelers"}
                    {trip.budgetAmount
                      ? ` · ${trip.budgetAmount} ${trip.currency} budget`
                      : ""}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-3">
                  {planBadge(plan?.status)}
                  <span className="text-sm font-medium text-primary underline-offset-4 group-hover:underline">
                    {plan && plan.status === "completed"
                      ? "View plan"
                      : "Open trip"}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </main>
  );
}