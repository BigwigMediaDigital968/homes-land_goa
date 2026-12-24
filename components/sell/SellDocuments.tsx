import Image from "next/image";
import { Check } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";

/** A checklist, not a sequence — which items apply depends on the property. */
const documents = [
  "Sale deed, gift deed, partition deed or other title document",
  "Form I & XIV, or Form D (property card), as applicable",
  "Mutation records and survey plan",
  "Conversion sanad for converted land",
  "Approved building plan and construction licence",
  "Occupancy certificate",
  "Latest house tax, water and electricity receipts",
  "Nil encumbrance certificate",
  "Society or builder no-objection certificate, if required",
  "PAN and identity proof of all owners",
  "Marriage, succession or inventory records, where relevant",
  "Power of attorney, if someone is signing for an owner",
];

export default function SellDocuments() {
  return (
    <section
      aria-labelledby="sell-documents-heading"
      className="border-t border-border bg-bg py-14 md:py-24"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 md:grid-cols-12 lg:gap-16">
        <div className="md:col-span-5">
          <SectionHeading eyebrow="What You'll Need" id="sell-documents-heading">
            Documents needed to sell your property in Goa
          </SectionHeading>

          <p className="mt-5 font-sans text-base leading-relaxed text-white/80 md:text-lg">
            You do not need a perfect file to contact us. To list your property
            for sale, start by gathering whichever of these apply.
          </p>

          <div className="relative mt-10 aspect-[4/3] w-full overflow-hidden">
            <Image
              src="/sell-img.jpg"
              alt="Whitewashed Goan villas along a paved lane"
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover"
            />
          </div>

          <p className="mt-8 border-l-2 border-primary/60 pl-4 font-sans text-base leading-relaxed text-white/80">
            Requirements differ by property. An older family home may need more
            checks than a newer apartment. Missing something? You can still
            talk to us before you list your property.
          </p>
        </div>

        <ul className="divide-y divide-border border border-border bg-surface md:col-span-7 md:self-start">
          {documents.map((document) => (
            <li key={document} className="flex items-start gap-4 px-5 py-4 sm:px-8">
              <Check
                aria-hidden
                strokeWidth={1.75}
                className="mt-1 h-4 w-4 shrink-0 text-primary"
              />
              <span className="font-sans text-base leading-relaxed text-fg">
                {document}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
