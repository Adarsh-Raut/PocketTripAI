"use client";

import { Popover } from "@base-ui/react/popover";
import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { ThemeToggle } from "@/components/layout/theme-toggle";

const links = [
  { href: "/plan", label: "Plan a trip" },
  { href: "/pricing", label: "Pricing" },
  { href: "/trips", label: "My trips" },
];

export function HeaderNav({
  email,
  isPro,
}: {
  email: string | null;
  isPro: boolean;
}) {
  const pathname = usePathname();
  const mobileMenu = useRef<Popover.Root.Actions | null>(null);

  const mobileLinks = email
    ? links
    : [...links, { href: "/login", label: "Sign in" }, { href: "/signup", label: "Sign up" }];

  return (
    <>
      <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
        {links.map((link) => {
          const active = pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "inline-flex min-h-11 items-center rounded-sm px-3 text-sm transition-colors",
                active
                  ? "bg-accent font-medium text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {link.label}
            </Link>
          );
        })}
        {email ? (
          <>
            <Link
              href="/pricing"
              className={cn(
                "ml-1 inline-flex items-center rounded-sm border bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground hover:border-primary",
                isPro &&
                  "border-primary/35"
              )}
            >
              {isPro ? "Pro" : "Free plan"}
            </Link>
            <span className="hidden px-2 text-sm text-muted-foreground lg:inline">
              {email}
            </span>
            <ThemeToggle />
            <SignOutButton />
          </>
        ) : (
          <div className="ml-1 flex items-center gap-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              nativeButton={false}
              render={<Link href="/login" />}
            >
              Sign in
            </Button>
            <Button nativeButton={false} render={<Link href="/signup" />}>
              Sign up
            </Button>
          </div>
        )}
      </nav>
      <div className="flex items-center gap-1 md:hidden">
        <ThemeToggle />
        <Popover.Root actionsRef={mobileMenu}>
          <Popover.Trigger
            aria-label="Navigation menu"
            render={<Button variant="ghost" size="icon" className="size-11" />}
          >
            <Menu aria-hidden="true" />
          </Popover.Trigger>
          <Popover.Portal>
            <Popover.Positioner align="end" sideOffset={6} className="z-50 md:hidden">
              <Popover.Popup className="w-56 max-w-[calc(100vw-2rem)] rounded-lg border bg-popover p-2 text-popover-foreground shadow-lg">
                <Popover.Title className="sr-only">Main navigation</Popover.Title>
                <nav aria-label="Mobile navigation" className="flex flex-col">
                  {mobileLinks.map(({ href, label }) => {
                    const active = pathname.startsWith(href);
                    return (
                      <Link
                        key={href}
                        href={href}
                        onNavigate={() => mobileMenu.current?.close()}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex min-h-11 items-center rounded-md px-3 text-sm hover:bg-accent",
                          active && "bg-accent font-medium"
                        )}
                      >
                        {label}
                      </Link>
                    );
                  })}
                  {email && (
                    <div className="mt-1 border-t px-1 pt-1">
                      <SignOutButton />
                    </div>
                  )}
                </nav>
              </Popover.Popup>
            </Popover.Positioner>
          </Popover.Portal>
        </Popover.Root>
      </div>
    </>
  );
}
