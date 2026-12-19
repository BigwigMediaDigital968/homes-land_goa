import Image from "next/image";
import { BUSINESS } from "@/lib/site";
import ButtonLink from "../ui/ButtonLink";
import SectionHeading from "../ui/SectionHeading";

const help = [
  "Property discovery based on your requirements",
  "Guidance on choosing the right location",
  "Answers to your enquiries about listed properties",
  "Support in arranging property visits",
];

export default function RentAbout() {
  return (
    <section
      aria-labelledby="rent-about-heading"
      className="border-t border-border bg-black-900 py-14 md:py-20"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-5">
          <SectionHeading id="rent-about-heading">
            Rental Guidance from a Local Real Estate Team
          </SectionHeading>
          <div className="relative mt-8 aspect-[4/3] w-full overflow-hidden border border-border">
            <Image
              src="/rent-img.webp"
              alt="Goan villa with a garden, available through Homes & Land Goa"
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="space-y-5 border-l-2 border-primary/60 pl-6 font-sans text-base leading-relaxed text-white/80 md:col-span-7 md:text-lg">
          <p>
            Homes &amp; Land Goa is a property dealer in Goa. We help people
            explore property for rent in Goa options, from first enquiry to
            property visit.
          </p>
          <div>
            <h3 className="font-serif text-2xl font-normal text-fg">
              How We Help
            </h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-primary">
              {help.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <p>
            We believe in clear communication and practical advice, so you know
            what to expect before you decide.
          </p>
          <div className="flex flex-col items-stretch gap-4 pt-2 sm:flex-row sm:items-center">
            <ButtonLink href={BUSINESS.telephoneHref}>Call Us</ButtonLink>
            <ButtonLink href="/contacts" variant="outline">
              Enquiry Form
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
