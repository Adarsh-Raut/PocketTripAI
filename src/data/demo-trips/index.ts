import { computeBudget } from "@/lib/budget/engine";
import { itinerarySchema } from "@/lib/trip/schema";
import lisbon from "./lisbon.json";
import tokyo from "./tokyo.json";

const sources = [
  {
    slug: "lisbon",
    title: "Lisbon, Portugal",
    description: "A solo budget trip through Lisbon’s old neighborhoods, with a day in Sintra.",
    modelDestination: "Lisbon",
    data: lisbon,
  },
  {
    slug: "tokyo",
    title: "Tokyo, Japan",
    description: "A mid-range trip for three across Tokyo’s neighborhoods, parks, and waterfront.",
    modelDestination: "Tokyo",
    data: tokyo,
  },
] as const;

export const demoTrips = sources.map(({ data, modelDestination, ...trip }) => {
  const itinerary = itinerarySchema.parse(data.itinerary);
  const { budgetAmount, currency } = data;
  const budget = computeBudget({
    destination: modelDestination,
    days: itinerary.days,
    partySize: itinerary.partySize,
    travelStyle: itinerary.travelStyle,
    currency,
    availableBudget: budgetAmount,
  });

  return {
    ...trip,
    itinerary,
    budget,
    budgetAmount,
    currency,
    hardBudgetPerPerson: budgetAmount / itinerary.partySize,
  };
});

export function findDemoTrip(slug: string) {
  return demoTrips.find((trip) => trip.slug === slug);
}
