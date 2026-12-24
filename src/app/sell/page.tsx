import type { Metadata } from "next";
import banner from "../../../assets/sell-banner.jpg";
import PageHero from "../../../components/ui/PageHero";
import JsonLd from "../../../components/ui/JsonLd";
import FAQ from "../../../components/ui/FAQ";
import SellHeroActions from "../../../components/sell/SellHeroActions";
import CallToAction from "../../../components/Home/CallToAction";
import SellProcess from "../../../components/sell/SellProcess";
import SellWhyChooseUs from "../../../components/sell/SellWhyChooseUs";
import SellDocuments from "../../../components/sell/SellDocuments";
import SellAreas from "../../../components/sell/SellAreas";
import SellPropertyTypes from "../../../components/sell/SellPropertyTypes";
import SellNri from "../../../components/sell/SellNri";
import { sellFaqs } from "../../../components/sell/sellFaqs";
import {
  faqSchema,
  realEstateAgentSchema,
  servicePageSchema,
} from "@/lib/schema";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const TITLE = "List Your Property in Goa for Sale or Rent | Homes and Land";
const DESCRIPTION =
  "List your property in Goa for sale or rent. Free listing, screened buyers, and NRI support. Get a free valuation.";
const HERO_ALT = "Villa listed for sale by Homes & Land Goa in Goa";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/sell` },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE_NAME,
    url: `${SITE_URL}/sell`,
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: `${SITE_URL}${banner.src}`,
        width: banner.width,
        height: banner.height,
        alt: HERO_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${SITE_URL}${banner.src}`],
  },
};

export default function SellPage() {
  return (
    <main className="flex min-h-screen w-full flex-col bg-bg">
      {/* The breadcrumb schema is emitted by PageHero */}
      <JsonLd
        data={[
          servicePageSchema({
            path: "/sell",
            title: TITLE,
            description: DESCRIPTION,
            serviceName: "Property Listing for Sale or Rent in Goa",
            serviceType: "Real estate listing, selling and property valuation",
          }),
          faqSchema(sellFaqs),
          realEstateAgentSchema(`${SITE_URL}/sell`, `${SITE_URL}${banner.src}`),
        ]}
      />

      {/* 1. HERO */}
      <PageHero
        eyebrow="Sell or Rent in Goa"
        title="List Your Property in Goa, the Smart Way"
        description={[
          "Your property deserves more than a quick post and a long wait. When you list your property with Homes and Land Goa, you get practical advice, strong presentation, and help from the first call to the final signature.",
          "From a family house in Siolim to a plot near Assagao, you can list your property for sale or find the right tenant.",
          "Share a few details to find out what it is worth.",
        ]}
        breadcrumbs={[{ label: "Sell" }]}
        path="/sell"
        image={{ src: banner, alt: HERO_ALT }}
        actions={<SellHeroActions />}
      />

      {/* 2. WHY LIST WITH US */}
      <SellWhyChooseUs />

      {/* 3. PROPERTY TYPES YOU CAN SELL */}
      <SellPropertyTypes />

      {/* 4. HOW SELLING WORKS */}
      <SellProcess />

      {/* 5. DOCUMENTS NEEDED */}
      <SellDocuments />

      {/* 6. SELLING AS AN NRI */}
      <SellNri />

      {/* 7. AREAS WE COVER */}
      <SellAreas />

      {/* 8. FREQUENTLY ASKED QUESTIONS */}
      <FAQ
        faqs={sellFaqs}
        subtitle="Seller Questions"
        title={
          <>
            Frequently Asked{" "}
            <span className="italic text-rosegold-500 font-normal">
              Questions
            </span>
          </>
        }
        ctaText="Our team is available to walk you through the process."
        ctaLabel="Browse our FAQ"
        ctaHref="/faq"
        layout="split"
      />

      {/* 9. FINAL CTA */}
      <CallToAction
        eyebrow="Next Step"
        title="Ready to get started?"
        description="Whether you plan to sell your property in Goa now or later, a valuation is a useful first step. If you have a second home that sits empty, you can list your property for rent. If you are ready to move on from it, you can list your property for sale. Not sure which suits you? Talk to us about both."
        actions={<SellHeroActions />}
      />
    </main>
  );
}
