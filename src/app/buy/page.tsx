import type { Metadata } from "next";
import banner from "../../../assets/buy-banner.jpg";
import ContactInfo from "../../../components/ContactInfo";
import PageHero from "../../../components/ui/PageHero";
import PropertyListings from "../../../components/listings/PropertyListings";
import JsonLd from "../../../components/ui/JsonLd";
import PropertyTypes from "../../../components/buy/PropertyTypes";
import BuyLocations from "../../../components/buy/BuyLocations";
import BuyAbout from "../../../components/buy/BuyAbout";
import BuyWhyChooseUs from "../../../components/buy/BuyWhyChooseUs";
import BuyCta from "../../../components/buy/BuyCta";
import { buyFaqs } from "../../../components/buy/buyFaqs";
import FAQ from "../../../components/ui/FAQ";
import { getProperties } from "@/lib/properties";
import {
  faqSchema,
  listingPageSchema,
  realEstateAgentSchema,
} from "@/lib/schema";
import { BUSINESS, SITE_NAME, SITE_URL } from "@/lib/site";

const TITLE =
  "Property for Sale in Goa: Villas & Flats | Homes & Land Goa";
const DESCRIPTION =
  "Browse property for sale in Goa, including villas, apartments and plots. Explore available properties with Homes & Land Goa.";
const HERO_ALT = "Villa for sale in North Goa listed by Homes & Land Goa";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // ?type=villa etc. show the same page, so they all point back to /buy
  alternates: { canonical: `${SITE_URL}/buy` },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE_NAME,
    url: `${SITE_URL}/buy`,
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

const GOA_LOCATIONS = [
  "All Locations",
  "Panaji",
  "Mapusa",
  "Calangute",
  "Tiswadi Taluka",
  "Candolim",
  "Baga",
];

// Listings are fetched on the server and refreshed every 5 minutes
export const revalidate = 300;

export default async function BuyPage() {
  const properties = await getProperties("buy");

  return (
    <main className="flex min-h-screen w-full flex-col bg-bg">
      {/* The breadcrumb schema is emitted by PageHero */}
      <JsonLd
        data={[
          listingPageSchema({
            properties: properties ?? [],
            path: "/buy",
            title: TITLE,
            description: DESCRIPTION,
            listName: `Property for Sale in Goa - ${SITE_NAME}`,
          }),
          faqSchema(buyFaqs),
          realEstateAgentSchema(`${SITE_URL}/buy`),
        ]}
      />

      {/* 1. HERO */}
      <PageHero
        eyebrow="Buy Property in Goa"
        title="Property for Sale in Goa That Feels Like Home"
        description="Find apartments, villas, houses and plots with Homes and Land Goa. Whether you are planning a family home, a holiday retreat or a long-term investment, we help you buy property in Goa with clear advice, local knowledge and support from the first site visit to registration."
        primaryCta={{ label: "Call Us", href: BUSINESS.telephoneHref }}
        secondaryCta={{ label: "Enquiry Form", href: "/contacts" }}
        breadcrumbs={[{ label: "Buy" }]}
        path="/buy"
        image={{ src: banner, alt: HERO_ALT }}
      />

      {/* 2 + 3. FILTERS AND LISTINGS (interactive) */}
      <PropertyListings
        initialProperties={properties ?? []}
        fetchFailed={properties === null}
        purpose="buy"
        basePath="/buy"
        listingLabel="for sale"
        locations={GOA_LOCATIONS}
        discovery={{ heading: "Browse by Type" }}
        listings={{
          eyebrow: "Current Listings",
          heading: "Available Properties in Goa",
          paragraph:
            "Explore a selection of property for sale in Goa. Availability and prices change often, so contact us for the latest details.",
        }}
      />

      {/* 4. PROPERTY TYPES */}
      <PropertyTypes />

      {/* 5. ABOUT H&L GOA */}
      <BuyAbout />

      {/* 6. POPULAR PLACES */}
      <BuyLocations />

      {/* 7. WHY BUY PROPERTY IN GOA */}
      <BuyWhyChooseUs />

      {/* 8. FAQ */}
      <FAQ
        faqs={buyFaqs}
        subtitle="Buyer Questions"
        title={
          <>
            Frequently Asked{" "}
            <span className="italic text-rosegold-500 font-normal">
              Questions
            </span>
          </>
        }
        ctaLabel="Enquire Now"
        ctaHref="/contacts"
      />

      {/* 9. CTA */}
      <BuyCta />
    </main>
  );
}
