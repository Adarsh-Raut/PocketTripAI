import Link from "next/link";
import { Logo } from "@/components/layout/logo";

const links = [
  { label: "Plan a trip", href: "/plan" },
  { label: "Pricing", href: "/pricing" },
  { label: "My trips", href: "/trips" },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t bg-background print:hidden">
      <div className="mx-auto w-full max-w-6xl px-5 py-7 sm:px-6 sm:py-9">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Logo />
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5">
            {links.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className="inline-flex min-h-11 items-center text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          © {new Date().getFullYear()} PocketTripAI · Made by{" "}
          <a href="https://adarshraut.vercel.app" className="underline underline-offset-4">
            Adarsh Raut
          </a>
        </p>
      </div>
    </footer>
  );
}
