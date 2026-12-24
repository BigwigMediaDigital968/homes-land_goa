import Image from "next/image";
import SectionHeading from "../ui/SectionHeading";
import SellHeroActions from "./SellHeroActions";

const propertyTypes = [
  {
    heading: "Villas and houses",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900&q=80",
    description:
      "From modern gated villas to traditional Goan homes, we present the details buyers care about: built-up area, land area, parking, pool, garden, road access and approvals.",
  },
  {
    heading: "Apartments",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=900&q=80",
    description:
      "Second homes, city flats and holiday apartments all have their own audience. We cover carpet area, floor, amenities, maintenance charges and society rules.",
  },
  {
    heading: "Plots",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900&q=80",
    description:
      "Plot buyers ask careful questions. Zoning, conversion status, survey boundaries and access can all affect value. Having these answers ready builds trust.",
  },
  {
    heading: "Commercial property",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&q=80",
    description:
      "Shops, offices, showrooms and warehouses are judged on visibility, frontage, parking, permitted use and earning potential.",
  },
  {
    heading: "Hospitality property",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=900&q=80",
    description:
      "Hotels, guesthouses, resorts and restaurants need checks on licences and operating history. We handle sensitive details with care.",
  },
];

export default function SellPropertyTypes() {
  return (
    <section
      aria-labelledby="sell-types-heading"
      className="border-t border-border bg-bg py-14 md:py-20"
    >
      <div className="mx-auto w-full max-w-7xl px-4">
        <div className="max-w-3xl">
          <SectionHeading eyebrow="Property Types" id="sell-types-heading">
            What type of property you can sell
          </SectionHeading>
          <p className="mt-4 font-sans text-base leading-relaxed text-white/80 md:text-lg">
            You can list your property for sale with us in any of these
            categories.
          </p>
        </div>

        {/* 5 cards: 3 + 2 on large screens (6-col grid), so no row has a gap */}
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {propertyTypes.map(({ heading, description, image }, index) => (
            <li
              key={heading}
              className={`flex flex-col border border-border bg-surface ${
                index < 3 ? "lg:col-span-2" : "lg:col-span-3"
              } ${index === propertyTypes.length - 1 ? "sm:col-span-2" : ""}`}
            >
              {/* Fixed height, not aspect, so wide and narrow cards share one image line */}
              <div className="relative h-52 w-full overflow-hidden sm:h-60">
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6 sm:p-8">
                <h3 className="font-serif text-2xl font-normal leading-snug text-fg">
                  {heading}
                </h3>
                <p className="mt-3 font-sans text-sm leading-relaxed text-white/80 md:text-base">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ul>

        {/* CTA: the rental lead-in sits with the buttons it introduces */}
        <div className="mt-12 border-t border-border pt-10">
          <p className="font-serif text-2xl font-normal leading-snug text-fg">
            Renting instead?
          </p>
          <p className="mt-3 max-w-2xl font-sans text-base leading-relaxed text-white/80">
            You can also list your property for rent. Tell us your expected
            rent and lease period.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <SellHeroActions />
          </div>
        </div>
      </div>
    </section>
  );
}
