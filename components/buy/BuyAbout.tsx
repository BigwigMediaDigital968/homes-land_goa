import Image from "next/image";
import SectionHeading from "../ui/SectionHeading";
import aboutImage from "../../assets/aboutus.jpg";

const help = [
  "Shortlist homes and plots that fit your needs and budget",
  "Arrange site visits and compare locations",
  "Collect title, approval and tax documents for legal review",
  "Negotiate with sellers and developers",
  "Coordinate the agreement, sale deed and registration",
];

export default function BuyAbout() {
  return (
    <section
      aria-labelledby="about-heading"
      className="border-t border-border bg-bg py-14 md:py-20"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-5">
          <SectionHeading id="about-heading">About H&amp;L Goa</SectionHeading>
          <div className="relative mt-8 aspect-[4/3] w-full overflow-hidden border border-border">
            <Image
              src={aboutImage}
              alt="Homes and Land Goa team helping buyers with property in Goa"
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="space-y-5 border-l-2 border-primary/60 pl-6 font-sans text-base leading-relaxed text-white/80 md:col-span-7 md:text-lg">
          <p>
            Homes and Land Goa (H&amp;L Goa) is a real estate brokerage that
            helps buyers make informed decisions. When you buy property in Goa,
            the paperwork matters as much as the view. Our team helps you:
          </p>
          <ul className="list-disc space-y-2 pl-5 marker:text-primary">
            {help.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>
            We recommend that every buyer appoints an independent property
            lawyer to verify documents before paying a significant amount. This
            simple step can help you avoid disputes, delays and unexpected costs
            after you buy property in Goa.
          </p>
        </div>
      </div>
    </section>
  );
}
