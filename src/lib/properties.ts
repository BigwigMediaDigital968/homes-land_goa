import type { ListingProperty } from "../../components/listings/PropertyCard";

export type ListingPurpose = "buy" | "rent" | "upcoming";

/** Options for the "property type" dropdowns (sell form, lead form). */
export const PROPERTY_TYPES = [
  "Villa",
  "House",
  "Apartment",
  "Plot / Land",
  "Commercial",
  "Other",
];

/** Options for the lead form's "size" dropdown. */
export const BHK_SIZES = ["1 BHK", "2 BHK", "3 BHK", "4 BHK", "5+ BHK"];

/** Lead form budget ranges; rent is monthly, everything else is a sale price. */
export const BUDGET_RANGES = {
  sale: [
    "Under ₹50 Lakh",
    "₹50 Lakh – ₹1 Cr",
    "₹1 Cr – ₹2 Cr",
    "₹2 Cr – ₹5 Cr",
    "₹5 Cr+",
  ],
  rent: [
    "Under ₹25K / month",
    "₹25K – ₹50K / month",
    "₹50K – ₹1 Lakh / month",
    "₹1 Lakh+ / month",
  ],
};

/** "3 BHK" from a property's bedrooms field, matching BHK_SIZES. */
export const toBhkSize = (bedrooms: number | string | null | undefined) => {
  const count = toRoomCount(bedrooms);
  if (!count) return undefined;
  return count >= 5 ? "5+ BHK" : `${count} BHK`;
};

/** Full property record as the detail pages (/buy/[slug], /rent/[slug]) use it. */
export interface Property {
  _id: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  slug: string;
  type?: string;
  videoLink?: string;
  location?: string;
  price?: number | string | null;
  bedrooms?: number | string | null;
  bathrooms?: number | string | null;
  areaSqft?: number | string | null;
  images?: string[];
  highlights?: string[];
  nearby?: string[];
  featuresAmenities?: string[];
  extraHighlights?: string[];
  description?: string;
  googleMapUrl?: string;
  createdAt?: string;
  updatedAt?: string;
}

const DESCRIPTION_MAX_CHARS = 200;

/**
 * Positive number, or null when the field is empty, zero or not a number.
 * Price, bedrooms and area all arrive as `number | string | null`.
 */
export const toPositiveNumber = (value: number | string | null | undefined) => {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : null;
};

/**
 * Bedroom / bathroom count out of whatever the field happens to hold.
 *
 * These are Numbers in the schema but reach us as free text often enough
 * ("2 BHK", "2 bhk", " 3 ") that Number() just returns NaN. Reading the first
 * number out ignores the surrounding text, while still keeping 2 and 12 apart
 * — which a plain substring check would not, since "12 BHK" contains "2".
 *
 * Only safe for small counts: on "5,800" it would read 5, so price and area
 * use toPositiveNumber instead.
 */
export const toRoomCount = (value: number | string | null | undefined) => {
  if (value === null || value === undefined) return null;

  const digits = String(value).match(/\d+/);
  if (!digits) return null;

  const count = Number(digits[0]);
  return Number.isFinite(count) && count > 0 ? count : null;
};

/**
 * Keep only what a listing card needs. The API returns every image and the
 * full description for each property; sending all of that to the browser as
 * page data would bloat the HTML for no visible benefit.
 */
const toListing = (p: ListingProperty): ListingProperty => ({
  _id: p._id,
  title: p.title,
  slug: p.slug,
  type: p.type,
  location: p.location,
  price: p.price,
  purpose: p.purpose,
  bedrooms: p.bedrooms,
  bathrooms: p.bathrooms,
  areaSqft: p.areaSqft,
  images: p.images?.slice(0, 1) ?? [],
  description: p.description?.slice(0, DESCRIPTION_MAX_CHARS),
});

/** Properties of one purpose only, trimmed for listing cards. */
export function normalizeProperties(
  data: unknown,
  purpose: ListingPurpose,
): ListingProperty[] {
  if (!Array.isArray(data)) return [];

  return (data as ListingProperty[])
    .filter((p) => p.purpose?.toLowerCase() === purpose)
    .map(toListing);
}

/** Where each purpose's detail pages live, and its image alt-text wording. */
const PURPOSE_PAGES: Record<string, { basePath: string; listingLabel: string }> = {
  buy: { basePath: "/buy", listingLabel: "for sale" },
  rent: { basePath: "/rent", listingLabel: "for rent" },
  upcoming: { basePath: "/upcoming-projects", listingLabel: "upcoming project" },
};

/** PropertyCard props of the listed properties, keyed by id. */
export type BlogProperties = Record<
  string,
  { property: ListingProperty; basePath: string; listingLabel: string }
>;

/** Most properties one block in a blog post can hold. */
export const MAX_BLOG_PROPERTIES = 3;

/** The div the blog editor saves for a property block; captures its ids ("a,b"). */
export const PROPERTY_EMBED =
  /<div[^>]*\sdata-property-id="([^"]+)"[^>]*>\s*<\/div>/g;

/** Every property that has a public page, ready for its card. */
export function indexProperties(data: unknown): BlogProperties {
  const found: BlogProperties = {};
  if (!Array.isArray(data)) return found;

  for (const p of data as ListingProperty[]) {
    const page = PURPOSE_PAGES[p.purpose?.toLowerCase() ?? ""];
    if (page) found[p._id] = { property: toListing(p), ...page };
  }
  return found;
}

/**
 * Current details for the property blocks in a blog post. Posts without any
 * make no request; on failure the cards are left out.
 */
export async function getBlogProperties(html: string): Promise<BlogProperties> {
  if (html.search(PROPERTY_EMBED) === -1) return {};

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/property`, {
      cache: "no-store",
    });
    return res.ok ? indexProperties(await res.json()) : {};
  } catch {
    return {};
  }
}

/**
 * Server-side fetch, not cached, so admin edits show up immediately.
 * Returns null on any failure so the page can fall back to a client fetch
 * instead of caching an empty listing.
 */
export async function getProperties(
  purpose: ListingPurpose,
): Promise<ListingProperty[] | null> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/property`, {
      cache: "no-store",
    });
    if (!res.ok) return null;

    return normalizeProperties(await res.json(), purpose);
  } catch {
    return null;
  }
}
