import Image from "next/image";
import { Globe2, MessageCircle, PenLine } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";

/**
 * Photo left, text right — mirrors the Documents section above so the two
 * don't stack the same way. Icons mark the three paragraphs' topics.
 */
const paragraphs = [
  {
    Icon: MessageCircle,
    text: "Living abroad does not stop you from selling. We can coordinate your listing, photos, visits, and offers remotely, with updates by phone and WhatsApp. Owners overseas can also list your property for rent through the same remote process.",
  },
  {
    Icon: PenLine,
    text: "So you can sell your property in Goa without flying in for every step. A trusted person can sign for you under a properly drafted power of attorney. A document signed abroad usually needs consular attestation or an apostille, followed by stamping in India.",
  },
  {
    Icon: Globe2,
    text: "Tax is deducted at source from payments to NRI sellers, often at much higher rates than for residents. Ask a chartered accountant early about a lower deduction certificate and the rules for sending money abroad.",
  },
];

export default function SellNri() {
  return (
    <section
      aria-labelledby="sell-nri-heading"
      className="border-t border-border bg-black-900"
    >
      <div className="grid lg:grid-cols-2">
        <div className="relative min-h-[320px] lg:min-h-full">
          <Image
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1400&q=80"
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="px-4 py-14 sm:px-10 md:py-24 lg:px-16">
          <SectionHeading eyebrow="For NRI Owners" id="sell-nri-heading">
            Selling Your Goa Property as an NRI
          </SectionHeading>

          <ul className="mt-8 space-y-7">
            {paragraphs.map(({ Icon, text }) => (
              <li key={text.slice(0, 20)} className="flex gap-5">
                <Icon
                  aria-hidden
                  strokeWidth={1.25}
                  className="mt-1 h-6 w-6 shrink-0 text-primary"
                />
                <p className="font-sans text-base leading-relaxed text-white/80 md:text-lg">
                  {text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
