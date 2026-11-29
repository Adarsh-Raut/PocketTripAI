import Link from "next/link";
import { LogoMark } from "@/components/layout/logo";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <main className="page-frame">
      <LogoMark className="mb-5 size-11" />
      <h1 className="page-title">Page not found</h1>
      <p className="page-lead">The page may have moved, or the link may be incomplete.</p>
      <Link href="/" className={cn(buttonVariants(), "mt-6 h-11 rounded-sm px-4")}>
        Back to PocketTripAI
      </Link>
    </main>
  );
}
