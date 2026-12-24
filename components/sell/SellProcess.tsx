import ProcessSteps from "../ui/ProcessSteps";

const steps = [
  {
    heading: "Share your details",
    text: "Send us the property type, location, size, and whether you plan to sell or rent. That is all we need to begin to list your property.",
  },
  {
    heading: "Valuation",
    text: "We study the property and the local market, then suggest a realistic price or rent. You make the final decision.",
  },
  {
    heading: "Verification",
    text: "We review ownership and approval documents and flag gaps early. A lawyer should confirm the title.",
  },
  {
    heading: "Photos and listing",
    text: "We photograph the property and prepare the details. You approve them when you list your property with us.",
  },
  {
    heading: "Site visits",
    text: "We arrange visits with screened buyers or tenants and share their feedback with you.",
  },
  {
    heading: "Negotiation and sale deed",
    text: "We help both sides agree on price and payment terms. Lawyers prepare the agreement and sale deed, which is registered before the Sub-Registrar.",
  },
];

export default function SellProcess() {
  return (
    <ProcessSteps
      eyebrow="The Process"
      id="sell-process-heading"
      heading="How selling your property in Goa works"
      intro="We keep the process simple, so you always know what comes next. Here is the path once you decide to list your property."
      steps={steps}
      note="For rentals, the final step is a written agreement covering rent, deposit, duration, and responsibilities. It helps to decide these points before you list your property for rent."
    />
  );
}
