import SectionHeading from "../ui/SectionHeading";

const regions = [
  {
    heading: "North Goa",
    description:
      "Calangute and Baga are busy beach areas with restaurants and shops, popular for holiday rentals and short stays. Candolim is generally calmer while still close to the beach, which suits families and longer stays. Anjuna offers a relaxed, social beach lifestyle. Mapusa is a practical local town with a market and good bus connections. Porvorim is a residential area close to Panjim, popular with families and professionals.",
  },
  {
    heading: "Central Goa",
    description:
      "Panjim offers offices, services and a walkable city feel, making it a practical choice for professionals who want to live close to work.",
  },
  {
    heading: "South Goa",
    description:
      "Margao is a commercial hub with a railway station and markets, with good connectivity across South Goa. Colva offers a quieter coastal lifestyle close to the beach and within easy reach of Margao. Vasco da Gama is close to the airport and port, which suits people who travel often or work nearby.",
  },
];

export default function RentLocations() {
  return (
    <section
      aria-labelledby="rent-locations-heading"
      className="border-t border-border bg-bg py-14 md:py-20"
    >
      <div className="mx-auto w-full max-w-7xl px-4">
        <div className="max-w-3xl">
          <SectionHeading id="rent-locations-heading">
            Popular Places to Rent
          </SectionHeading>
          <p className="mt-4 font-sans text-base leading-relaxed text-white/80 md:text-lg">
            Location shapes rent, lifestyle and daily convenience. Start with
            these areas when you search for property for rent in Goa, then visit
            at different times of day to check traffic, water supply and noise.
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
