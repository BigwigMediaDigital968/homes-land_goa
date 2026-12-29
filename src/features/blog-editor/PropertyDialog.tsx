"use client";

import { useEffect, useState } from "react";
import type { Editor } from "@tiptap/react";
import { X } from "lucide-react";
import { MAX_BLOG_PROPERTIES, type BlogProperties } from "@/lib/properties";

/** Pick 1 to 3 properties for a new block, or change an existing one. */
export default function PropertyDialog({
  editor, properties, failed, editing, onClose,
}: {
  editor: Editor;
  /** null until loaded */
  properties: BlogProperties | null;
  failed: boolean;
  /** The block being changed; leave out to insert a new one. */
  editing?: { pos: number; ids: string[] };
  onClose: () => void;
}) {
  const [picked, setPicked] = useState<string[]>(editing?.ids ?? []);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [onClose]);

  const q = query.trim().toLowerCase();
  const matches = properties && Object.values(properties).filter(({ property: p }) =>
    `${p.title} ${p.location ?? ""} ${p.purpose ?? ""}`.toLowerCase().includes(q),
  );
  // Properties deleted since the block was saved don't take up a place
  const ids = properties ? picked.filter((id) => properties[id]) : picked;
  const full = ids.length >= MAX_BLOG_PROPERTIES;

  const toggle = (id: string) =>
    setPicked(ids.includes(id) ? ids.filter((v) => v !== id) : [...ids, id]);

  const apply = () => {
    if (!ids.length) return;
    if (editing) {
      editor
        .chain()
        .command(({ tr }) => {
          tr.setNodeMarkup(editing.pos, undefined, { ids });
          return true;
        })
        .run();
    } else {
      const { $to } = editor.state.selection;
      const onEmptyLine = $to.depth === 1 && $to.parent.content.size === 0;
      // Always between top-level blocks, never inside a list, quote or table
      const after = $to.depth ? $to.after(1) : $to.pos;
      editor
        .chain()
        .focus()
        .insertContentAt(
          { from: onEmptyLine ? $to.before(1) : after, to: after },
          { type: "property", attrs: { ids } },
        )
        .run();
    }
    onClose();
  };

  const count = `${ids.length} ${ids.length === 1 ? "property" : "properties"}`;

  return (
    <div className="rte-dlg-back" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="rte-dlg rte-sm" role="dialog" aria-modal="true" aria-label={editing ? "Change properties" : "Insert properties"}>
        <div className="rte-dlg-head">
          <h2>{editing ? "Change properties" : "Insert properties"}</h2>
          <button type="button" className="rte-btn" aria-label="Close" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="rte-dlg-body">
          <div className="rte-field">
            <label htmlFor="rte-property-search">Search</label>
            <input
              id="rte-property-search"
              className="rte-input"
              autoFocus
              value={query}
              placeholder="Name, location, buy or rent"
              onChange={(e) => setQuery(e.target.value)}
              // Enter must not submit or close anything around the editor
              onKeyDown={(e) => e.key === "Enter" && e.preventDefault()}
            />
            <small aria-live="polite">
              {full
                ? `${MAX_BLOG_PROPERTIES} selected, the maximum. Untick one to swap it.`
                : `Pick up to ${MAX_BLOG_PROPERTIES}. They show side by side in the order you tick them.`}
            </small>
          </div>

          {!matches ? (
            <p role={failed ? "alert" : undefined} className={failed ? "rte-error" : "rte-hint"}>
              {failed ? "Could not load properties. Close this and try again." : "Loading properties…"}
            </p>
          ) : matches.length === 0 ? (
            <p className="rte-hint">{q ? "No property matches your search." : "No properties listed yet."}</p>
          ) : (
            <ul className="rte-proplist">
              {matches.map(({ property: p }) => (
                <li key={p._id}>
                  <label>
                    <input
                      type="checkbox"
                      checked={ids.includes(p._id)}
                      disabled={full && !ids.includes(p._id)}
                      onChange={() => toggle(p._id)}
                    />
                    {p.images[0] ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.images[0]} alt="" loading="lazy" />
                    ) : (
                      <span className="rte-noimg" />
                    )}
                    <span>
                      <strong>{p.title}</strong>
                      <small>{[p.purpose, p.location].filter(Boolean).join(", ")}</small>
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rte-dlg-foot">
          <button type="button" className="rte-btn" style={{ padding: "0 16px" }} onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className="rte-primary-btn"
            style={{ height: 40, padding: "0 20px" }}
            disabled={!ids.length}
            onClick={apply}
          >
            {editing ? "Save changes" : ids.length ? `Insert ${count}` : "Insert"}
          </button>
        </div>
      </div>
    </div>
  );
}
