import Link from "next/link";
import { Faq } from "@/components/landing/faq";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Postcard } from "@/components/landing/postcard";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <Postcard />
      <HowItWorks />
      <Faq />
      <section className="border-t border-foreground/15">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-5 px-5 py-9 sm:px-6 sm:py-12">
          <h2 className="text-3xl font-normal tracking-tight sm:text-4xl">
            Plan your own trip
          </h2>
          <Link
            href="/plan"
            className={cn(buttonVariants(), "h-11 rounded-sm px-4")}
          >
            Plan my trip
          </Link>
        </div>
      </section>
    </main>
  );
}
