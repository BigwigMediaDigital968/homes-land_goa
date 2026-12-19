import SectionHeading from "../ui/SectionHeading";

const needs = [
  {
    heading: "Families",
    text: "Look at space, safety, and distance to schools, markets and healthcare. Flats in residential complexes and independent houses are common choices.",
  },
  {
    heading: "Working Professionals",
    text: "Commute time matters most. Consider areas close to your workplace and good road access. Furnished flats can save setup time.",
  },
  {
    heading: "Students",
    text: "Budget and proximity to the college are the main factors. Smaller flats close to transport and daily essentials tend to work well.",
  },
  {
    heading: "Holidaymakers and Short Stays",
    text: "Furnished apartments and villas near the beaches are popular for extended holidays. Confirm minimum stay terms before you decide.",
  },
  {
    heading: "Long-Term Tenants",
    text: "If you plan to stay for a year or more, look at rental terms, maintenance arrangements and how the area feels outside the tourist season.",
  },
];

export default function RentLifestyle() {
  return (
    <section
      aria-labelledby="lifestyle-heading"
      className="border-t border-border bg-bg py-14 md:py-20"
    >
      <div className="mx-auto w-full max-w-7xl px-4">
        <div className="max-w-3xl">
          <SectionHeading id="lifestyle-heading">
            Which Rental Property in Goa Suits Your Lifestyle?
          </SectionHeading>
          <p className="mt-4 font-sans text-base leading-relaxed text-white/80 md:text-lg">
            Your ideal rental depends on who is moving in, how long you plan to
            stay and where you spend most of your time. Here is how different
            needs usually shape the search.
          </p>
        </div>

        <div className="mt-10 divide-y divide-border border-y border-border">
          {needs.map(({ heading, text }) => (
            <article
              key={heading}
              className="grid gap-2 py-6 md:grid-cols-12 md:gap-12 md:py-8"
            >
              <h3 className="font-serif text-2xl font-normal leading-snug text-fg md:col-span-4">
                {heading}
              </h3>
              <p className="font-sans text-base leading-relaxed text-white/80 md:col-span-8 md:text-lg">
                {text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
