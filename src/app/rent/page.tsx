import type { Metadata } from "next";
import banner from "../../../assets/rent-banner.jpg";
import PageHero from "../../../components/ui/PageHero";
import PropertyListings from "../../../components/listings/PropertyListings";
import JsonLd from "../../../components/ui/JsonLd";
import RentPropertyTypes from "../../../components/rent/RentPropertyTypes";
import RentLifestyle from "../../../components/rent/RentLifestyle";
import RentAbout from "../../../components/rent/RentAbout";
import RentLocations from "../../../components/rent/RentLocations";
import RentWhyChooseUs from "../../../components/rent/RentWhyChooseUs";
import RentCta from "../../../components/rent/RentCta";
import { rentFaqs } from "../../../components/rent/rentFaqs";
import Testimonials from "../../../components/Home/Testimonials";
import FAQ from "../../../components/ui/FAQ";
import { getProperties } from "@/lib/properties";
import {
  faqSchema,
  listingPageSchema,
  realEstateAgentSchema,
} from "@/lib/schema";
import { BUSINESS, SITE_NAME, SITE_URL } from "@/lib/site";

const TITLE =
  "Property for Rent in Goa | Homes & Land Goa";
const DESCRIPTION =
  "Find property for rent in Goa with Homes & Land Goa. Browse apartments, villas and houses, explore suitable options, and arrange a viewing with local support.";
const HERO_ALT = "Villas for rent in Goa listed by Homes & Land Goa";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // ?type=villa etc. show the same page, so they all point back to /rent
  alternates: { canonical: `${SITE_URL}/rent` },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE_NAME,
    url: `${SITE_URL}/rent`,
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

// Listings are fetched on the server and refreshed every 5 minutes
export const revalidate = 300;

export default async function RentPage() {
  const properties = await getProperties("rent");

  return (
    <main className="flex min-h-screen w-full flex-col bg-bg">
      {/* The breadcrumb schema is emitted by PageHero */}
      <JsonLd
        data={[
          listingPageSchema({
            properties: properties ?? [],
            path: "/rent",
            title: TITLE,
            description: DESCRIPTION,
            listName: `Property for Rent in Goa - ${SITE_NAME}`,
          }),
          faqSchema(rentFaqs),
          realEstateAgentSchema(`${SITE_URL}/rent`),
        ]}
      />

      {/* 1. HERO */}
      <PageHero
        title="Rent Property in Goa: Apartments, Villas and Houses for Every Need"
        description="Whether you want a flat near the beach, a villa for a longer stay or a house close to work, Homes & Land Goa helps you find a suitable rental. Browse available properties, compare locations and tell us what you need. Our team will help you with details and site visits."
        primaryCta={{ label: "Call Us", href: BUSINESS.telephoneHref }}
        secondaryCta={{ label: "Enquiry Form", href: "/contacts" }}
        breadcrumbs={[{ label: "Rent" }]}
        path="/rent"
        image={{ src: banner, alt: HERO_ALT }}
      />

      {/* 2 + 4. SEARCH AND LISTINGS (live listings + filters) */}
      <PropertyListings
        initialProperties={properties ?? []}
        fetchFailed={properties === null}
        purpose="rent"
        basePath="/rent"
        listingLabel="for rent"
        discovery={{
          heading: "Search Property for Rent in Goa by Location, Budget and Type",
        }}
        listings={{
          eyebrow: "Current Listings",
          heading: "Available property for rent in Goa",
        }}
        noListings={{
          heading: "No Rentals Listed Right Now",
          text: "Tell us what you're looking for, and our team will share suitable rental options.",
        }}
      />

      {/* 3. PROPERTY TYPES */}
      <RentPropertyTypes />

      {/* 5. LIFESTYLE */}
      <RentLifestyle />

      {/* 6. ABOUT */}
      <RentAbout />

      {/* 7. POPULAR PLACES */}
      <RentLocations />

      {/* 8. WHY RENT */}
      <RentWhyChooseUs />

      {/* 9. TESTIMONIALS: the PDF gives only the heading, so the reviews stay as they are */}
      <Testimonials
        title="What Our Clients Say About Finding Rental Properties in Goa"
      />

      {/* 10. FAQ */}
      <FAQ
        faqs={rentFaqs}
        subtitle="Renter Questions"
        title="Frequently Asked Questions About Renting Property in Goa"
      />

      {/* 11. FINAL CTA */}
      <RentCta />
    </main>
  );
}
