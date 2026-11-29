const steps = [
  {
    title: "Set the basics",
    description: "Choose a destination, dates, and a budget. Tell us who’s coming and how you like to travel.",
  },
  {
    title: "Get a daily itinerary",
    description: "See what to do, where to eat, and where to stay, with an estimated cost for each day’s activities.",
  },
  {
    title: "Make it your own",
    description: "Edit the itinerary, check how your changes affect costs, then save or export your plan.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-it-works-heading" className="scroll-mt-20">
      <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-6 sm:py-14">
        <h2 id="how-it-works-heading" className="text-3xl font-normal tracking-tight sm:text-4xl">
          How it works
        </h2>
        <ol className="mt-5 grid gap-5 md:grid-cols-3 md:gap-7">
          {steps.map(({ title, description }) => (
            <li key={title} className="border-t border-foreground/15 pt-4">
              <h3 className="text-xl font-normal tracking-tight">{title}</h3>
              <p className="mt-1.5 max-w-[36ch] leading-relaxed text-foreground/75">
                {description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
