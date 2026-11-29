import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { createClient } from "@/lib/supabase/server";
import { db } from "@/db";
import { trips } from "@/db/schema";
import { computeBudget } from "@/lib/budget/engine";
import { getSubscriptionTier } from "@/lib/auth/usage";
import { SavedItinerary } from "@/components/onboarding/saved-itinerary";
import { LogoMark } from "@/components/layout/logo";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Itinerary } from "@/lib/trip/schema";

export const metadata: Metadata = {
  title: "Trip itinerary — PocketTripAI",
};

export default async function TripDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id)) notFound();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  const [trip] = await db
    .select()
    .from(trips)
    .where(eq(trips.id, id))
    .limit(1);

  if (!trip || trip.userId !== user.id) {
    notFound();
  }

  const plan = await db.query.plans.findFirst({
    where: (p, { eq }) => eq(p.tripId, trip.id),
    orderBy: (p, { desc }) => [desc(p.createdAt)],
  });

  if (!plan?.itinerary || plan.status !== "completed") {
    return (
      <main className="page-frame">
        <h1 className="page-title wrap-break-word">{trip.destination}</h1>
        <p className="page-lead">
          {plan?.status === "failed" ? "This itinerary couldn’t be generated." : "This itinerary isn’t ready yet."}
        </p>
        <Link href="/trips" className={cn(buttonVariants({ variant: "outline" }), "mt-6 h-11 rounded-sm")}>
          Back to my trips
        </Link>
      </main>
    );
  }

  const days = Math.round(
    (new Date(trip.endDate).getTime() -
      new Date(trip.startDate).getTime()) /
      86_400_000
  ) + 1;

  const budget = computeBudget({
    destination: trip.destination,
    days,
    partySize: trip.partySize,
    travelStyle: trip.travelStyle,
    currency: trip.budgetType === "fixed" ? trip.currency : undefined,
  });

  const hardBudgetPerPerson =
    trip.budgetType === "fixed" && trip.budgetAmount
      ? Number(trip.budgetAmount) / trip.partySize
      : null;

  return (
    <main className="page-frame">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b pb-5">
        <div className="flex min-w-0 items-center gap-4">
          <LogoMark className="hidden size-11 sm:block" />
          <div className="min-w-0">
            <h1 className="page-title wrap-break-word">
              {trip.destination}
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {trip.startDate} → {trip.endDate} ·{" "}
              {trip.partySize} {trip.partySize === 1 ? "traveler" : "travelers"}
            </p>
          </div>
        </div>
        <Link href="/trips" className={cn(buttonVariants({ variant: "outline" }), "h-11 rounded-sm")}>
          Back to my trips
        </Link>
      </div>
      <SavedItinerary
        tripId={trip.id}
        initialItinerary={plan.itinerary as Itinerary}
        budget={budget}
        hardBudgetPerPerson={hardBudgetPerPerson}
        isPro={(await getSubscriptionTier(user.id)) === "pro"}
        trip={{
          destination: trip.destination,
          startDate: trip.startDate,
          endDate: trip.endDate,
          partySize: trip.partySize,
          currency: trip.budgetType === "fixed" ? trip.currency : "USD",
        }}
      />
    </main>
  );
}
