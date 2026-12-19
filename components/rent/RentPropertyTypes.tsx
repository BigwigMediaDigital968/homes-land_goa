import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";

interface PropertyTypeItem {
  heading: string;
  description: string;
  /** Matches a listing type filter, applied via ?type= on /rent. */
  type: string;
}

const propertyTypes: PropertyTypeItem[] = [
  {
    heading: "Apartment or Flat",
    description:
      "Easy, low-maintenance living for families, professionals and students.",
    type: "apartment",
  },
  {
    heading: "Villa",
    description:
      "More space and privacy for a family home, a long stay or a holiday rental.",
    type: "villa",
  },
  {
    heading: "House",
    description:
      "Independent living in a quiet neighbourhood, with room for the whole household.",
    type: "house",
  },
  {
    heading: "Office Space",
    description: "A convenient work base for your team or business.",
    type: "commercial",
  },
  {
    heading: "Shop",
    description:
      "Retail space in a good location for a new or growing business.",
    type: "commercial",
  },
  {
    heading: "Residential and Commercial Plot",
    description:
      "Land available on lease for your next home or business project.",
    type: "plot",
  },
  {
    heading: "Resort or Hotel",
    description:
      "Hospitality property for operators looking for a ready-to-run space.",
    type: "resort",
  },
];

export default function RentPropertyTypes() {
  return (
    <section
      aria-labelledby="rent-types-heading"
      className="border-t border-border bg-black-900 py-14 md:py-20"
    >
      <div className="mx-auto w-full max-w-7xl px-4">
        <div className="max-w-3xl">
          <SectionHeading id="rent-types-heading">
            Find the Right Type of Property for Rent in Goa
          </SectionHeading>
        </div>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {propertyTypes.map(({ heading, description, type }) => (
            <li key={heading}>
              <Link
                href={`/rent?type=${type}#listings`}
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
