import { Camera, FileCheck, IndianRupee, Megaphone, UserCheck } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";

const reasons = [
  {
    heading: "Pricing advice",
    description:
      "We study location, size, condition, access, title status, and demand before suggesting a price range. This matters when you want to sell your property in Goa.",
    Icon: IndianRupee,
  },
  {
    heading: "Professional photos",
    description:
      "Clear, honest photos show light, space and setting, so enquiries are better informed.",
    Icon: Camera,
  },
  {
    heading: "Focused marketing",
    description:
      "If you want to sell your property in Goa, we present it to suitable buyers in Goa, across India and overseas.",
    Icon: Megaphone,
  },
  {
    heading: "Screened buyers",
    description:
      "Too many casual calls and visits waste your time. We screen enquiries before arranging site visits, including tenant enquiries when you list your property for rent.",
    note: "Before arranging a visit, we speak with each buyer to confirm their budget, requirements, source of funds, and buying timeline.",
    Icon: UserCheck,
  },
  {
    heading: "Paperwork help",
    description:
      "We help you spot missing documents early and coordinate next steps. Use a lawyer and chartered accountant for legal and tax advice.",
    Icon: FileCheck,
  },
];

export default function SellWhyChooseUs() {
  return (
    <section
      aria-labelledby="sell-why-heading"
      className="border-t border-border bg-black-900 py-14 md:py-20"
    >
      <div className="mx-auto w-full max-w-7xl px-4">
        <div className="max-w-3xl">
          <SectionHeading eyebrow="Why Sell With Us" id="sell-why-heading">
            Why list your property with us
          </SectionHeading>
          <p className="mt-4 font-sans text-base leading-relaxed text-white/80 md:text-lg">
            Every Goan property attracts a different buyer. Here is what you
            get when you list your property with us.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map(({ heading, description, note, Icon }) => (
            <article
              key={heading}
              className="border border-border bg-surface p-6 sm:p-8"
            >
              <Icon
                aria-hidden
                strokeWidth={1.25}
                className="h-10 w-10 text-primary"
              />
              <h3 className="mt-5 font-serif text-2xl font-normal leading-snug text-fg">
                {heading}
              </h3>
              <p className="mt-3 font-sans text-base leading-relaxed text-white/80">
                {description}
              </p>
              {note && (
                <p className="mt-4 border-l-2 border-primary/60 pl-4 font-sans text-sm leading-relaxed text-white/70">
                  <strong className="font-semibold text-fg">
                    Our screening process:
                  </strong>{" "}
                  {note}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
