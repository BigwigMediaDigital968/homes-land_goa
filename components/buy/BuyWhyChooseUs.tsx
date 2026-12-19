import Image from "next/image";
import SectionHeading from "../ui/SectionHeading";
import villaImage from "../../assets/luxury_and_rich_home_exterior_side_view.png";

export default function BuyWhyChooseUs() {
  return (
    <section
      aria-labelledby="why-buy-heading"
      className="border-t border-border bg-bg py-14 md:py-20"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-6">
          <SectionHeading id="why-buy-heading">
            Why Buy Property in Goa?
          </SectionHeading>
          <p className="mt-4 font-sans text-base leading-relaxed text-white/80 md:text-lg">
            Goa brings together beaches, green landscapes, a relaxed pace of
            life and two airports, at Dabolim and Mopa. These strengths make
            property in Goa appealing to families, retirees, remote
            professionals and investors. Returns are never guaranteed, so judge
            each property on its location, legal status, build quality and
            realistic rental demand.
          </p>
        </div>

        <div className="relative aspect-[4/3] w-full overflow-hidden border border-border md:col-span-6">
          <Image
            src={villaImage}
            alt="Modern villa with a pool at dusk in Goa"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
