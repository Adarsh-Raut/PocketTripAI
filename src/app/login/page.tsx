import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/components/auth/auth-form";
import { AuthShell } from "@/components/auth/auth-shell";

export const metadata: Metadata = {
  title: "Sign in — PocketTripAI",
};

export default function LoginPage() {
  return (
    <AuthShell
      heading="Welcome back to your plans"
      subheading="Your saved itineraries and budget dashboards are waiting. Sign in to pick up where you left off."
    >
      <div>
        <AuthForm mode="login" />
        <Link
          href="/demo"
          className="mt-2 inline-flex min-h-11 items-center text-sm font-medium text-primary underline underline-offset-4"
        >
          Try the demo
        </Link>
      </div>
    </AuthShell>
  );
}