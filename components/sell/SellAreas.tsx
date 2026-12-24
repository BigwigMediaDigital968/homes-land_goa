import Image from "next/image";
import { MapPin } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import goaCoast from "../../assets/sell.webp";

const areas = [
  {
    name: "Panaji",
    description:
      "Goa’s capital suits buyers and tenants who want city services, offices and established neighbourhoods close by.",
  },
  {
    name: "Porvorim",
    description:
      "A well-connected residential and commercial hub, popular for apartments, family homes and office space.",
  },
  {
    name: "Assagao",
    description:
      "Known for village charm, villas and dining, it draws people looking for premium homes and plots.",
  },
  {
    name: "Anjuna",
    description:
      "Its beach location and active visitor scene support interest in homes, rentals and hospitality property.",
  },
  {
    name: "Candolim",
    description:
      "A popular coastal area for holiday apartments, villas, hotels and business premises.",
  },
  {
    name: "Siolim",
    description:
      "Riverside surroundings and a village setting appeal to buyers seeking a quieter base with access to the northern beaches.",
  },
];

/** Coastline banner carries the heading; the six areas follow as an open list. */
export default function SellAreas() {
  return (
    <section aria-labelledby="sell-areas-heading" className="border-t border-border bg-bg">
      <div className="relative flex min-h-[360px] items-end md:min-h-[440px]">
        <Image
          src={goaCoast}
          alt=""
          fill
          placeholder="blur"
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-black-950 via-black-950/60 to-black-950/10"
        />
        <div className="relative mx-auto w-full max-w-7xl px-4 pb-10 md:pb-14">
          <div className="max-w-3xl">
            <SectionHeading eyebrow="Where We Work" id="sell-areas-heading">
              Where We Help You Sell or Rent Your Property in Goa
            </SectionHeading>
            <p className="mt-4 font-sans text-base leading-relaxed text-white/90 md:text-lg">
              Thinking about where and how to list your property? We focus on
              these sought-after locations in North Goa.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-7xl px-4 py-14 md:py-20">
        <ul className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map(({ name, description }) => (
            <li key={name} className="border-t border-primary/40 pt-6">
              <h3 className="flex items-center gap-3 font-serif text-3xl font-normal leading-snug text-fg">
                <MapPin aria-hidden strokeWidth={1.25} className="h-5 w-5 text-primary" />
                {name}
              </h3>
              <p className="mt-3 font-sans text-base leading-relaxed text-white/80">
                {description}
              </p>
            </li>
          ))}
        </ul>

        <p className="mt-12 max-w-3xl border-l-2 border-primary/60 pl-4 font-sans text-base leading-relaxed text-white/80">
          If you want to list your property for rent in any of these areas,
          share your expected rent and the date it will be available.
        </p>
      </div>
    </section>
  );
}
