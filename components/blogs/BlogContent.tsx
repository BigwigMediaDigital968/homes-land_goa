import PropertyCard from "../listings/PropertyCard";
import { normalizeLegacyHtml } from "@/features/blog-editor/legacy";
import {
  MAX_BLOG_PROPERTIES,
  PROPERTY_EMBED,
  type BlogProperties,
} from "@/lib/properties";

/**
 * The property cards inside a post, two a row. A card without a neighbour (a
 * single property, or the third) takes the full row with its photo beside the
 * text. On narrow columns they all stack. Unlisted properties are left out.
 */
export function PropertyRow({
  ids,
  properties,
}: {
  ids: string[];
  properties: BlogProperties;
}) {
  const found = ids
    .filter((id) => properties[id])
    .slice(0, MAX_BLOG_PROPERTIES);
  if (found.length === 0) return null;

  return (
    <div className="@container">
      <div className="grid gap-5 @xl:grid-cols-2">
        {found.map((id, i) => {
          const alone = i % 2 === 0 && i === found.length - 1;
          return (
            <div key={id} className={alone ? "@xl:col-span-2" : undefined}>
              <PropertyCard {...properties[id]} wide={alone} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** A post's body with its property cards. Shared by the blog page and Preview. */
export default function BlogContent({
  html,
  properties,
}: {
  html: string;
  properties: BlogProperties;
}) {
  // Alternates: HTML, property ids, HTML, property ids, … HTML
  const parts = normalizeLegacyHtml(html).split(PROPERTY_EMBED);

  return parts.map((part, i) => {
    if (i % 2 === 0) {
      return part.trim() ? (
        <div
          key={i}
          className="rte-content"
          dangerouslySetInnerHTML={{ __html: part }}
        />
      ) : null;
    }

    const ids = part.split(",");
    return ids.some((id) => properties[id]) ? (
      <aside key={i} aria-label="Recommended properties" className="my-10">
        <PropertyRow ids={ids} properties={properties} />
      </aside>
    ) : null;
  });
}
