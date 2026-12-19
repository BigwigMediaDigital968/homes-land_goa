import type { Metadata } from "next";
import FAQClient, { FAQ } from "./FAQClient";

const SITE_URL = "https://www.homesandlandgoa.com"; // Replace with your actual production domain
const PAGE_URL = `${SITE_URL}/faq`; // Replace with your actual route path

export const metadata: Metadata = {
  title: "Goa Real Estate FAQs: Buying, Selling & Renting | Homes & Land Goa",
  description:
    "Find answers to common questions about buying, selling and renting property in Goa. Explore real estate guidance from Homes & Land Goa.",
  keywords: [
    "Goa real estate FAQs",
    "buy property in Goa",
    "sell property in Goa",
    "rent villa in Goa",
    "NRI property investment Goa",
    "luxury villas Goa",
    "Homes & Land Goa",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "Goa Real Estate FAQs: Buying, Selling & Renting | Homes & Land Goa",
    description:
      "Find answers to common questions about buying, selling and renting property in Goa. Explore real estate guidance from Homes & Land Goa.",
    url: PAGE_URL,
    siteName: "Homes & Land Goa",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/og-faq.jpg`, // Replace with your actual OG image path
        width: 1200,
        height: 630,
        alt: "Homes & Land Goa - Real Estate FAQs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Goa Real Estate FAQs: Buying, Selling & Renting | Homes & Land Goa",
    description:
      "Find answers to common questions about buying, selling and renting property in Goa. Explore real estate guidance from Homes & Land Goa.",
    images: [`${SITE_URL}/og-faq.jpg`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const faqs: FAQ[] = [
  {
    question: "Who is Homes and Land Goa?",
    answer:
      "We are a Goa-based real estate service helping people buy, sell, and rent flats, villas, plots, and land.",
  },
  {
    question: "Do you help NRIs and overseas buyers?",
    answer:
      "Yes. We can guide NRIs and OCIs through eligible property types, power of attorney, payments, and registration.",
  },
  {
    question: "Can you help me sell my property?",
    answer:
      "Yes. We value your property, list it, handle enquiries and site visits, and support the paperwork through to registration.",
  },
  {
    question: "How do I book a visit or contact you?",
    answer:
      "Call, WhatsApp or fill in the enquiry form on our website.",
  },
  {
    question: "Which is the best place to buy property in Goa?",
    answer:
      "It depends on your goal:\n- **Living:** Porvorim, Panaji, Mapusa\n- **Holiday home or rental income:** Assagao, Siolim, Anjuna, Morjim, Candolim\n- **Budget:** Bicholim, Margao, Ponda\n- **Quiet South Goa:** Dabolim, Margao, Sancoale",
  },
  {
    question: "Is it worth buying property in Goa?",
    answer:
      "Yes, for long-term holding or personal use. Demand is steady, but rental yields are modest (about 3.6% in North Goa), and price trends differ by source. Always get a legal title check.",
  },
  {
    question: "How much does a 2 BHK cost in Goa?",
    answer:
      "Most 2 BHKs cost ₹80 lakh to ₹1.5 Cr. Budget areas like Bicholim start near ₹46 lakh. Premium spots like Verem can reach ₹2.5 Cr.",
  },
  {
    question: "Can anyone buy property in Goa?",
    answer:
      "Mostly yes. Any Indian citizen can buy a flat, villa, or converted plot. Agricultural land is restricted for non-agriculturists. NRIs and OCIs cannot buy agricultural land, plantations or farmhouses. Foreign nationals (non-OCI) generally cannot buy, except by inheritance.",
  },
  {
    question: "What is the fastest way to sell a property?",
    answer:
      "Price it to match recent local sales, keep the documents ready, and list it widely. Target buyers with loan approval or cash, and stay open to a small discount for a quick close.",
  },
  {
    question: "What documents are required for the sale of a property in Goa?",
    answer:
      "- Sale deed and earlier title deeds\n- Form I & XIV and survey plan\n- Sanad (for converted land)\n- Encumbrance certificate\n- Approved plans and completion certificate\n- House tax and utility bills\n- Society or builder NOC (for flats)\n- PAN and ID of buyer and seller\n- Loan closure letter, if mortgaged\n\nExact requirements vary, so confirm with a local advocate.",
  },
  {
    question: "How to sell a property easily?",
    answer:
      "Clear any title issues or loans first. Hire an advocate for the agreement, agree the dealer's commission in writing, accept bank payments only, and register the deed promptly.",
  },
  {
    question: "Can an NRI buy property in Goa?",
    answer:
      "Yes, for flats, villas, commercial property and converted plots, without RBI permission. A power of attorney executed abroad can be used if they cannot visit. Agricultural land is not allowed.",
  },
  {
    question: "What is a sanad, and why does it matter?",
    answer:
      "A sanad is the permission that converts land to non-agricultural use. Check it before paying, because a villa on unconverted land may count as agricultural.",
  },
  {
    question: "Are there coastal restrictions on buying land in Goa?",
    answer:
      "Yes. Coastal Regulation Zone rules apply within 500 m of the high-tide line and limit what you can build.",
  },
  {
    question: "What are the stamp duty and registration charges in Goa?",
    answer:
      "They depend on property value and category, and rates change. Check the current schedule with the Goa Directorate of Registration before budgeting.",
  },
  {
    question: "Is North Goa or South Goa better for investment?",
    answer:
      "North Goa has stronger tourist and holiday-home demand but costs more. South Goa is quieter and cheaper, with steadier local demand.",
  },
  {
    question: "How long does it take to buy or sell a property in Goa?",
    answer:
      "A flat with a clear title can close in a few weeks. Land or villas needing conversion or approvals can take months.",
  },
];

export default function FAQPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}#faq`,
        url: PAGE_URL,
        name: "Goa Real Estate FAQs: Buying, Selling & Renting | Homes & Land Goa",
        description:
          "Find answers to common questions about buying, selling and renting property in Goa. Explore real estate guidance from Homes & Land Goa.",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer.replace(/\*\*/g, "").replace(/^- /gm, "• "),
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "FAQs",
            item: PAGE_URL,
          },
        ],
      },
      {
        "@type": "RealEstateAgent",
        "@id": `${SITE_URL}#organization`,
        name: "Homes & Land Goa",
        url: SITE_URL,
        areaServed: {
          "@type": "State",
          name: "Goa",
          containedInPlace: {
            "@type": "Country",
            name: "India",
          },
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <FAQClient faqs={faqs} />
    </>
  );
}
