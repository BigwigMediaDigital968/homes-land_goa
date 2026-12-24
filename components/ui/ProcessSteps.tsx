import ButtonLink from "./ButtonLink";
import SectionHeading from "./SectionHeading";

interface Step {
  heading: string;
  text: string;
}

interface ProcessStepsProps {
  eyebrow: string;
  /** Matches the section's aria-labelledby. */
  id: string;
  heading: string;
  /** Paragraph under the heading. */
  intro?: string;
  steps: Step[];
  /** Footnote under the steps. */
  note?: string;
  cta?: { label: string; href: string };
}

/** Numbered step cards; 4 steps sit in one row on large screens, otherwise 3 per row. */
export default function ProcessSteps({
  eyebrow,
  id,
  heading,
  intro,
  steps,
  note,
  cta,
}: ProcessStepsProps) {
  const columns = steps.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3";

  return (
    <section
      aria-labelledby={id}
      className="border-t border-border bg-bg py-14 md:py-20"
    >
      <div className="mx-auto w-full max-w-7xl px-4">
        <SectionHeading eyebrow={eyebrow} id={id}>
          {heading}
        </SectionHeading>

        {intro && (
          <p className="mt-4 max-w-3xl font-sans text-base leading-relaxed text-white/80 md:text-lg">
            {intro}
          </p>
        )}

        <ol className={`mt-10 grid gap-4 md:grid-cols-2 ${columns}`}>
          {steps.map(({ heading: stepHeading, text }, index) => (
            <li
              key={stepHeading}
              className="relative overflow-hidden border border-border bg-surface p-5 pb-14 sm:p-6 sm:pb-16"
            >
              {/* Oversized step number, cropped by the card's bottom-right edge */}
              <span
                aria-hidden
                className="pointer-events-none absolute -bottom-6 -right-1 select-none font-sans text-[96px] font-extrabold leading-none text-primary/15"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="relative font-serif text-xl font-normal leading-snug text-fg md:text-2xl">
                {stepHeading}
              </h3>
              <p className="relative mt-2 font-sans text-sm leading-relaxed text-white/80">
                {text}
              </p>
            </li>
          ))}
        </ol>

        {note && (
          <p className="mt-8 max-w-3xl border-l-2 border-primary/60 pl-4 font-sans text-base leading-relaxed text-white/80">
            {note}
          </p>
        )}

        {cta && (
          <div className="mt-10">
            <ButtonLink href={cta.href}>{cta.label}</ButtonLink>
          </div>
        )}
      </div>
    </section>
  );
}
