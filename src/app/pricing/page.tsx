import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { syncUser } from "@/lib/auth/sync-user";
import { checkPlanUsage } from "@/lib/auth/usage";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { UpgradeButton } from "@/components/pricing/upgrade-button";

export const metadata: Metadata = {
  title: "Pricing — PocketTripAI",
};

const freeFeatures = [
  "2 AI plans per month",
  "Unlimited itinerary editing",
  "Budget dashboard & fit checks",
  "Markdown export",
];

const proFeatures = [
  "Unlimited AI plans",
  "PDF export",
  "Everything in Free",
];

export default async function PricingPage() {
  let user = null;
  let tier: string | null = null;
  let remaining: number | null = null;
  try {
    const supabase = await createClient();
    const {
      data: { user: authUser },
    } = await supabase.auth.getUser();
    if (authUser) {
      const appUser = await syncUser(authUser);
      user = authUser;
      tier = appUser.subscriptionTier;
      const usage = await checkPlanUsage(appUser.id);
      remaining = Number.isFinite(usage.remaining)
        ? usage.remaining
        : null;
    }
  } catch {
    user = null;
  }

  const isPro = tier === "pro";

  return (
    <main className="page-frame">
      <header className="max-w-2xl">
        <h1 className="page-title">Simple, honest pricing</h1>
        <p className="page-lead">
          Start with two AI trip plans a month. Upgrade when you want to plan
          more often.
        </p>
      </header>

      {user && (
        <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 border-y py-3 text-sm text-muted-foreground">
          <span>Your plan</span>
          <Badge variant="secondary">{isPro ? "Pro" : "Free"}</Badge>
          {!isPro && remaining !== null && (
            <span>
              {remaining} free plan{remaining === 1 ? "" : "s"} left this month
            </span>
          )}
        </p>
      )}

      <div className="mt-8 grid gap-4 md:grid-cols-2 md:gap-6">
        <section aria-labelledby="free-plan" className="flex flex-col rounded-md border bg-card p-5 sm:p-7">
          <header>
            <div className="flex flex-wrap items-center gap-3">
              <h2 id="free-plan" className="text-2xl font-normal">Free</h2>
              {user && !isPro && <Badge variant="secondary">Current plan</Badge>}
            </div>
            <p className="mt-3 flex items-baseline gap-2">
              <span className="font-heading text-4xl tracking-tight tabular-nums">₹0</span>
              <span className="text-sm text-muted-foreground">forever</span>
            </p>
          </header>
          <PlanFeatures features={freeFeatures} />
          <div className="mt-auto pt-6">
            {user ? (
              <p className="flex min-h-11 items-center text-sm text-muted-foreground">
                {isPro ? "Included in your Pro plan" : "Your current plan"}
              </p>
            ) : (
              <Link
                href="/signup"
                className={cn(buttonVariants({ variant: "outline" }), "h-11 w-full rounded-sm")}
              >
                Sign up free
              </Link>
            )}
          </div>
        </section>

        <section aria-labelledby="pro-plan" className="flex flex-col rounded-md border border-primary/35 bg-secondary p-5 sm:p-7">
          <header>
            <div className="flex flex-wrap items-center gap-3">
              <h2 id="pro-plan" className="text-2xl font-normal">Pro</h2>
              <Badge variant="outline">{isPro ? "Current plan" : "Pro preview"}</Badge>
            </div>
            <p className="mt-3 flex items-baseline gap-2">
              <span className="font-heading text-4xl tracking-tight tabular-nums">₹299</span>
              <span className="text-sm text-muted-foreground">per month</span>
            </p>
          </header>
          <PlanFeatures features={proFeatures} />
          <div className="mt-auto pt-6">
            {isPro ? (
              <Button disabled className="h-11 w-full rounded-sm">
                You&apos;re on Pro
              </Button>
            ) : user ? (
              <UpgradeButton />
            ) : (
              <Link
                href="/login?next=/pricing"
                className={cn(buttonVariants(), "h-11 w-full rounded-sm")}
              >
                Sign in to upgrade
              </Link>
            )}
          </div>
        </section>
      </div>

      <p className="mt-6 max-w-xl text-sm text-muted-foreground">
        Pro is available as a free preview while payments are being set up.
        Upgrading today won&apos;t charge you.
      </p>
    </main>
  );
}

function PlanFeatures({ features }: { features: string[] }) {
  return (
    <ul className="mt-5 flex flex-col gap-3 border-t border-foreground/15 pt-5">
      {features.map((feature) => (
        <li key={feature} className="flex items-start gap-2">
          <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
          <span>{feature}</span>
        </li>
      ))}
    </ul>
  );
}
