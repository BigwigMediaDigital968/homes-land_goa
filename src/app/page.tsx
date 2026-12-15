import type { Metadata } from "next";
import Hero from "../../components/Home/Hero";
import ScrollToTopButton from "../../components/ScrollToTopButton";
import WhatsAppButton from "../../components/floatingBtn";
import About from "../../components/Home/About";
import WhyChooseUs from "../../components/Home/WhyChooseUs";
import Services from "../../components/Home/Services";
import Testimonials from "../../components/Home/Testimonials";
import FeaturedProperties from "../../components/Home/FeaturedProperties";
import Blogs from "../../components/Home/Blogs";
import CallToAction from "../../components/Home/CallToAction";
import UpcomingProjectsPreview from "../../components/Home/UpcomingProjectsPreview";
import AreasWeCover from "../../components/Home/AreasWeCover";
import HowItWorks from "../../components/Home/HowItWorks";
import PropertyTypes from "../../components/Home/PropertyTypes";
import FAQ from "../../components/ui/FAQ";
import { getProperties } from "@/lib/properties";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const TITLE = "Real Estate Agents in Goa | Homes & Land Goa";
const DESCRIPTION =
  "Looking for real estate agents in Goa? Homes & Land Goa is a property dealer with 12+ years' experience. Talk to our team today.";
const KEYWORDS = [
  "real estate agents in Goa",
  "property dealer in Goa",
  "real estate company in Goa",
  "real estate brokers in North Goa",
  "real estate brokers in South Goa",
  "property for sale in Goa",
  "property for rent in Goa",
  "flats for sale in Goa",
  "villas for sale in Goa",
  "plots for sale in Goa",
  "shops and offices in Goa",
  "Homes & Land Goa",
];
const OG_ALT = "Luxury villa in Goa listed by Homes & Land Goa";
// Stable file in /public, not a hashed _next/static asset
const OG_IMAGE = `${SITE_URL}/sell-img.jpg`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: KEYWORDS,
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE_NAME,
    url: SITE_URL,
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: OG_IMAGE,
        width: 1280,
        height: 854,
        alt: OG_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

// Rendered in the FAQ accordion and in the FAQPage schema, so the two stay in sync
const homeFaqs = [
  {
    question: "Which is the best place to buy property in Goa?",
    answer:
      "It depends on your goal. Porvorim, Siolim and Dona Paula suit rental income, Assagao and Anjuna suit lifestyle and appreciation, and Pernem and Nuvem suit lower budgets. Tell us your budget and purpose and we will shortlist areas.",
  },
  {
    question: "Is it safe to buy property in Goa?",
    answer:
      "Yes, if you do the checks first: verify the title, confirm RERA registration for projects, review approvals and use a property lawyer. Most problems come from skipping those steps, not from the market itself.",
  },
  {
    question: "Can I claim for defects after I move in?",
    answer:
      "Structural or workmanship defects reported within five years of possession must be fixed by the promoter within 30 days at no charge. Otherwise, you may be entitled to compensation.",
  },
  {
    question: "Should I buy a ready-to-move or under-construction property?",
    answer:
      "Ready-to-move lets you inspect what you buy and move in sooner. Under-construction is often cheaper and offers payment plans, but carries delay risk, so check RERA registration and the approvals.",
  },
  {
    question: "Can someone from another state buy property in Goa?",
    answer:
      "Indian citizens can generally buy residential property in Goa. Agricultural land and some zones have extra rules, so get legal advice before paying an advance.",
  },
  {
    question: "Can I buy a property near the beach?",
    answer:
      "Yes, but coastal regulation rules can restrict building near the shore. Have the coastal zone status and approvals verified before you commit.",
  },
  {
    question: "Does RERA cover rental agreements?",
    answer:
      "Leave and licence deals and leases of up to five years aren't covered, while long-term leases are. We help with the agreement, tenant verification and society NOC, and a lawyer should review it.",
  },
  {
    question: "Can I get a home loan for a property in Goa?",
    answer:
      "Most banks finance Goa properties, but they check title and approvals first. A clean title and the correct documents speed up approval, and our team can help you prepare them.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homeFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Homes and Land Goa",
  alternateName: "Homes and Land Goa",
  url: "https://www.homesandlandgoa.com/",
  logo: "https://www.homesandlandgoa.com/_next/static/media/logo.0f88f77d.png",
  image: "https://www.homesandlandgoa.com/_next/static/media/logo.0f88f77d.png",
  description:
    "Homes and Land Goa is a real estate agency in Goa helping buyers, sellers, and renters with villas, apartments, and plots across North and South Goa.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Casa Lotus, H/No. 4/213 A, Porba Vaddo",
    addressLocality: "Calangute",
    addressRegion: "Goa",
    postalCode: "403516",
    addressCountry: "IN",
  },
  telephone: "+91-9623858108",
  email: "info@homesandlandgoa.com",
  sameAs: [
    "https://www.instagram.com/homes.land.goa",
    "https://facebook.com/yourprofile",
  ],
  areaServed: {
    "@type": "Place",
    name: "Goa, India",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-9623858108",
    contactType: "customer service",
    email: "info@homesandlandgoa.com",
    areaServed: "IN",
    availableLanguage: ["English", "Hindi"],
  },
};

const realEstateAgentSchema = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "@id": "https://www.homesandlandgoa.com/#organization",
  name: "Homes and Land Goa",
  alternateName: "Homes and Land Goa",
  url: "https://www.homesandlandgoa.com/",
  logo: "https://www.homesandlandgoa.com/_next/static/media/logo.0f88f77d.png",
  image: "https://www.homesandlandgoa.com/_next/static/media/logo.0f88f77d.png",
  description:
    "Homes and Land Goa is a real estate agency based in Calangute, Goa, helping buyers, sellers, and renters with villas, apartments, and plots across North and South Goa.",
  telephone: "+91-9623858108",
  email: "info@homesandlandgoa.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Casa Lotus, H/No. 4/213 A, Porba Vaddo",
    addressLocality: "Calangute",
    addressRegion: "Goa",
    postalCode: "403516",
    addressCountry: "IN",
  },
  areaServed: [
    {
      "@type": "Place",
      name: "North Goa",
    },
    {
      "@type": "Place",
      name: "South Goa",
    },
  ],
  sameAs: [
    "https://www.instagram.com/homes.land.goa",
    "https://facebook.com/yourprofile",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-9623858108",
    contactType: "customer service",
    email: "info@homesandlandgoa.com",
    areaServed: "IN",
    availableLanguage: ["English", "Hindi"],
  },
  makesOffer: [
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Property Buying Assistance in Goa",
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Property Selling Assistance in Goa",
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Property Rental Assistance in Goa",
      },
    },
  ],
};

// Featured listings are fetched on the server and refreshed every 5 minutes
export const revalidate = 300;

const FEATURED_COUNT = 3;

async function Landing() {
  const properties = await getProperties("buy");

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(realEstateAgentSchema),
        }}
      />
      <Hero />
      {/* <HeroSection/> */}
      <About />
      <Services />
      <PropertyTypes />
      <WhyChooseUs />
      <FeaturedProperties
        properties={(properties ?? []).slice(0, FEATURED_COUNT)}
      />
      <AreasWeCover />
      <UpcomingProjectsPreview />
      <CallToAction />
      <Testimonials />
      <HowItWorks />
      {/* <Blogs /> */}
      <div className="-mt-12">
        <FAQ faqs={homeFaqs} />
      </div>
      {/* 
      <PopularResidences />
      <Stats />

      <ReviewSection />
      <TopBlogs />
      <ContactInfo />
      {/* <HelpSection /> */}
      {/* <FAQPage />  */}
      <WhatsAppButton />
      <ScrollToTopButton />
    </div>
  );
}

export default Landing;
