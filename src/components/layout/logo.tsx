import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={cn("size-6 shrink-0 text-primary dark:text-sage", className)}
    >
      <use href="/icon.svg#pin-outline" />
    </svg>
  );
}

export function Logo({ href = "/", className }: { href?: string; className?: string }) {
  return (
    <Link href={href} className={cn("flex shrink-0 items-center gap-1.5", className)}>
      <LogoMark />
      <span className="font-heading text-lg font-semibold tracking-tight text-foreground">
        PocketTripAI
      </span>
    </Link>
  );
}
