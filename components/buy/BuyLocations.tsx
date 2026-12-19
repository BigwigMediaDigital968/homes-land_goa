import SectionHeading from "../ui/SectionHeading";

const regions = [
  {
    heading: "North Goa",
    description:
      "Assagao is known for its villas, leafy lanes and cafes. Parra offers green surroundings with easy access to Mapusa. Verla suits buyers who prefer a calm village setting. Siolim combines village life with river and beach access. Candolim, Calangute and Baga attract buyers interested in holiday homes, hospitality and commercial opportunities.",
  },
  {
    heading: "Central Goa",
    description:
      "Bambolim offers convenient access to Panaji and Goa Medical College, making it a practical choice for families, professionals and plot buyers.",
  },
  {
    heading: "South Goa",
    description:
      "Benaulim offers a relaxed coastal lifestyle close to the beach and within easy reach of Margao.",
  },
];

export default function BuyLocations() {
  return (
    <section
      aria-labelledby="locations-heading"
      className="border-t border-border bg-black-900 py-14 md:py-20"
    >
      <div className="mx-auto w-full max-w-7xl px-4">
        <div className="max-w-3xl">
          <SectionHeading id="locations-heading">
            Popular Places to Buy
          </SectionHeading>
          <p className="mt-4 font-sans text-base leading-relaxed text-white/80 md:text-lg">
            Location shapes price, lifestyle and resale appeal. Start with these
            areas when you search for property for sale in Goa, then visit at
            different times of day to check traffic, water supply and noise.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {regions.map(({ heading, description }) => (
            <article
              key={heading}
              className="border border-border bg-surface p-6 sm:p-8"
            >
              <h3 className="font-serif text-2xl font-normal leading-snug text-fg">
                {heading}
              </h3>
              <p className="mt-3 font-sans text-base leading-relaxed text-white/80">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
