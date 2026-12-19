import Image from "next/image";
import SectionHeading from "../ui/SectionHeading";
import livingRoom from "../../assets/rent.avif";

const reasons = [
  {
    heading: "Coastal Living and a Relaxed Pace",
    text: "Many neighbourhoods are close to beaches, local markets and green surroundings, which appeals to people who want a change from city life.",
  },
  {
    heading: "A Wide Range of Homes",
    text: "From compact flats to spacious villas, there are options for different budgets and household sizes.",
  },
  {
    heading: "Daily Conveniences Close By",
    text: "Most popular areas have shops, restaurants, healthcare and transport within reach, though this varies by location.",
  },
  {
    heading: "Flexibility",
    text: "Whether you need a place for a few months or several years, you can usually find a rental that matches your timeline. Furnished options are also available, which makes moving in easier.",
  },
  {
    heading: "Suitable for Many Households",
    text: "Families, professionals, students and people on temporary assignments all rent in Goa. Choosing the right area for your routine makes the biggest difference.",
  },
];

export default function RentWhyChooseUs() {
  return (
    <section
      aria-labelledby="why-rent-heading"
      className="border-t border-border bg-black-900 py-14 md:py-20"
    >
      <div className="mx-auto w-full max-w-7xl px-4">
        <div className="max-w-3xl">
          <SectionHeading id="why-rent-heading">
            Why Renting in Goa Works for Many People
          </SectionHeading>
          <p className="mt-4 font-sans text-base leading-relaxed text-white/80 md:text-lg">
            Renting lets you experience an area before making a bigger
            commitment, and Goa offers plenty of variety.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(({ heading, text }) => (
            <article
              key={heading}
              className="border border-border bg-surface p-6 sm:p-8"
            >
              <h3 className="font-serif text-2xl font-normal leading-snug text-fg">
                {heading}
              </h3>
              <p className="mt-3 font-sans text-base leading-relaxed text-white/80">
                {text}
              </p>
            </article>
          ))}

          <div className="relative min-h-64 overflow-hidden border border-border">
            <Image
              src={livingRoom}
              alt="Furnished living room in a rental home"
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
