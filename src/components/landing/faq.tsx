const faqs = [
  {
    question: "Can I try PocketTripAI for free?",
    answer: "The free plan includes two AI-generated trips per month. The Lisbon and Tokyo sample trips are open to everyone.",
  },
  {
    question: "How accurate are the budget estimates?",
    answer: "Estimates use destination cost models and suggested prices for activities, meals, lodging, and local travel. Check actual prices before booking.",
  },
  {
    question: "Can I edit a generated itinerary?",
    answer: "Yes. You can edit days and activities, and the plan recalculates activity costs as you make changes.",
  },
];

export function Faq() {
  return (
    <section aria-labelledby="faq-heading" className="border-t border-foreground/15">
      <div className="mx-auto grid w-full max-w-6xl gap-5 px-5 py-10 sm:px-6 sm:py-14 md:grid-cols-[0.75fr_1.25fr]">
        <h2 id="faq-heading" className="text-3xl font-normal tracking-tight sm:text-4xl">
          Common questions
        </h2>
        <div className="divide-y divide-foreground/15 border-y border-foreground/15">
          {faqs.map(({ question, answer }) => (
            <details key={question}>
              <summary className="min-h-11 cursor-pointer py-3 font-medium">
                {question}
              </summary>
              <p className="max-w-[56ch] pb-4 leading-relaxed text-foreground/75">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
