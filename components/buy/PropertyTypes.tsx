import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";

interface PropertyTypeItem {
  heading: string;
  description: string;
  /** Lands on the listings with the matching type filter applied. */
  type: string;
}

const propertyTypes: PropertyTypeItem[] = [
  {
    heading: "Apartment or Flat",
    description: "Easy living for families and first-time buyers.",
    type: "apartment",
  },
  {
    heading: "Villa",
    description: "More space and privacy for a main or holiday home.",
    type: "villa",
  },
  {
    heading: "House",
    description: "Independent living with room to make it your own.",
    type: "house",
  },
  {
    heading: "Residential and Commercial Plot",
    description:
      "Land to build your home or start your next business project.",
    type: "plot",
  },
  {
    heading: "Office Space",
    description: "A work base in a convenient location.",
    type: "commercial",
  },
  {
    heading: "Shop",
    description: "Retail space for a new or growing business.",
    type: "commercial",
  },
  {
    heading: "Resort or Hotel",
    description: "Hospitality property for owners and investors.",
    type: "resort",
  },
];

export default function PropertyTypes() {
  return (
    <section
      aria-labelledby="property-types-heading"
      className="border-t border-border bg-black-900 py-14 md:py-20"
    >
      <div className="mx-auto w-full max-w-7xl px-4">
        <div className="max-w-3xl">
          <SectionHeading id="property-types-heading">
            What Are You Looking For?
          </SectionHeading>
          <p className="mt-4 font-sans text-base leading-relaxed text-white/80 md:text-lg">
            Choose a property type and tell us your budget and preferred
            location.
          </p>
        </div>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {propertyTypes.map(({ heading, description, type }) => (
            <li key={heading}>
              <Link
                href={`/buy?type=${type}#listings`}
                className="group flex h-full flex-col justify-between border border-border bg-surface p-6 transition-colors duration-300 hover:border-primary/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                <div>
                  <h3 className="font-serif text-2xl font-normal leading-snug text-fg">
                    {heading}
                  </h3>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-white/80 md:text-base">
                    {description}
                  </p>
                </div>
                <ArrowUpRight
                  aria-hidden
                  className="mt-4 h-4 w-4 text-primary transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
