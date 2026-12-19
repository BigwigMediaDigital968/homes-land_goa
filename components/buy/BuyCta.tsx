import { BUSINESS } from "@/lib/site";
import ButtonLink from "../ui/ButtonLink";
import SectionHeading from "../ui/SectionHeading";

export default function BuyCta() {
  return (
    <section
      aria-labelledby="buy-cta-heading"
      className="relative overflow-hidden border-t border-border bg-black-900 py-16 md:py-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(206,156,129,0.12)_0%,transparent_65%)]"
      />

      <div className="relative mx-auto w-full max-w-3xl px-4 text-center">
        <SectionHeading id="buy-cta-heading" align="center">
          Find Your Place in Goa
        </SectionHeading>
        <p className="mt-4 font-sans text-base leading-relaxed text-white/80 md:text-lg">
          The right property in Goa starts with the right questions. If you are
          ready to buy property in Goa, speak with Homes and Land Goa. We will
          help you shortlist, visit and verify before you decide.
        </p>

        <div className="mt-8 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
          <ButtonLink href={BUSINESS.telephoneHref}>Call Us</ButtonLink>
          <ButtonLink href="/contacts" variant="outline">
            Enquiry Form
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
