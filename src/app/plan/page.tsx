import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { getSubscriptionTier } from "@/lib/auth/usage";
import { TripForm } from "@/components/onboarding/trip-form";

export const metadata: Metadata = {
  title: "Plan your trip — PocketTripAI",
  description:
    "Tell us where you want to go, how long you'll stay, and what you can spend. We'll build your itinerary.",
};

export default async function PlanPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const isPro = user ? (await getSubscriptionTier(user.id)) === "pro" : false;

  return (
    <main className="page-frame">
      <header className="mx-auto mb-7 max-w-2xl">
        <h1 className="page-title">
          Let&apos;s plan your trip
        </h1>
        <p className="page-lead">
          A few quick questions — then our AI builds a day-by-day plan that fits
          your budget.
        </p>
      </header>
      <TripForm isPro={isPro} />
    </main>
  );
}