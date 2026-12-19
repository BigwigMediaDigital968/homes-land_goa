import { BUSINESS } from "@/lib/site";
import ButtonLink from "../ui/ButtonLink";
import SectionHeading from "../ui/SectionHeading";

export default function RentCta() {
  return (
    <section
      aria-labelledby="rent-cta-heading"
      className="relative overflow-hidden border-t border-border bg-black-900 py-16 md:py-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(206,156,129,0.12)_0%,transparent_65%)]"
      />

      <div className="relative mx-auto w-full max-w-3xl px-4 text-center">
        <SectionHeading id="rent-cta-heading" align="center">
          Ready to Rent Property in Goa?
        </SectionHeading>
        <p className="mt-4 font-sans text-base leading-relaxed text-white/80 md:text-lg">
          Tell us your preferred area, budget and move-in date, and we will help
          you find a suitable rental.
        </p>

        <div className="mt-8 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
          <ButtonLink href="/contacts">Enquire Now</ButtonLink>
          <ButtonLink href={BUSINESS.telephoneHref} variant="outline">
            Call Us
          </ButtonLink>
          <ButtonLink href={BUSINESS.whatsappHref} variant="outline">
            WhatsApp Us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
