/**
 * Places offered by the listing pages' location filter.
 *
 * A property's location is free text in the admin ("Khorlim, Mapusa, North
 * Goa"), so the filter looks for these names inside it. Only places that match
 * a listing are shown; to support a new area, add it under its district.
 */
const GOA_AREAS: Record<string, string[]> = {
  "North Goa": [
    "Aldona", "Anjuna", "Arambol", "Arpora", "Ashwem", "Assagao", "Assonora",
    "Baga", "Bambolim", "Bastora", "Bicholim", "Calangute", "Candolim",
    "Chapora", "Colvale", "Dona Paula", "Goa Velha", "Guirim", "Khorlim",
    "Mandrem", "Mapusa", "Merces", "Miramar", "Moira", "Morjim", "Nachinola",
    "Nerul", "Old Goa", "Panaji", "Parra", "Pernem", "Pilerne", "Porvorim",
    "Reis Magos", "Ribandar", "Saligao", "Sangolda", "Sinquerim", "Siolim",
    "Socorro", "Taleigao", "Tiswadi", "Tivim", "Ucassaim", "Vagator",
    "Valpoi", "Verla",
  ],
  "South Goa": [
    "Agonda", "Benaulim", "Betalbatim", "Bogmalo", "Canacona", "Cansaulim",
    "Cavelossim", "Chandor", "Chicalim", "Colva", "Cortalim", "Curchorem",
    "Curtorim", "Dabolim", "Fatorda", "Loutolim", "Majorda", "Margao",
    "Mormugao", "Navelim", "Nuvem", "Palolem", "Patnem", "Ponda", "Quepem",
    "Raia", "Sanguem", "Utorda", "Varca", "Vasco", "Verna",
  ],
};

/** Other spellings the admin may type for the same place. */
const ALIASES: Record<string, string[]> = {
  Panaji: ["Panjim"],
  Margao: ["Madgaon"],
};

/** First option of the location filter: no location filter applied. */
export const ALL_LOCATIONS = "All Locations";

const GOA_LOCATIONS = [
  ...Object.keys(GOA_AREAS),
  ...Object.values(GOA_AREAS).flat().sort(),
];

/**
 * True when the location text names the place. A district also matches through
 * its areas, so "Benaulim, Goa" counts as South Goa. Whole words only, so
 * "Colva" doesn't match "Colvale".
 */
export const matchesLocation = (
  text: string | undefined,
  place: string,
): boolean =>
  [place, ...(ALIASES[place] ?? [])].some((name) =>
    new RegExp(`\\b${name}\\b`, "i").test(text ?? ""),
  ) || (GOA_AREAS[place] ?? []).some((area) => matchesLocation(text, area));

/** The places that match at least one of the given location texts. */
export const locationsIn = (texts: (string | undefined)[]) =>
  GOA_LOCATIONS.filter((place) =>
    texts.some((text) => matchesLocation(text, place)),
  );
