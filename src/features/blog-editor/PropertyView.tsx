"use client";

import { createContext, useContext } from "react";
import { NodeViewWrapper, type NodeViewProps } from "@tiptap/react";
import { Pencil, Trash2 } from "lucide-react";
import { PropertyRow } from "../../../components/blogs/BlogContent";
import type { BlogProperties } from "@/lib/properties";

/** What the property blocks need from the form around the editor. */
export const PropertyContext = createContext<{
  /** null until loaded */
  properties: BlogProperties | null;
  failed: boolean;
  onEdit: (pos: number, ids: string[]) => void;
}>({ properties: null, failed: false, onEdit: () => {} });

/** Live property cards inside the editor, with change / remove buttons. */
export default function PropertyView({ node, getPos, deleteNode }: NodeViewProps) {
  const { properties, failed, onEdit } = useContext(PropertyContext);
  const ids: string[] = node.attrs.ids;
  const missing = properties ? ids.filter((id) => !properties[id]).length : 0;

  return (
    <NodeViewWrapper className="rte-props" contentEditable={false}>
      <div className="rte-props-bar">
        <button
          type="button"
          className="rte-btn"
          onClick={() => {
            const pos = getPos();
            if (pos !== undefined) onEdit(pos, ids);
          }}
        >
          <Pencil size={14} /> Change
        </button>
        <button type="button" className="rte-btn" onClick={() => deleteNode()}>
          <Trash2 size={14} /> Remove
        </button>
      </div>

      {properties ? (
        // inert: the cards' links must not open while editing
        <div className="rte-props-cards font-sans" inert>
          <PropertyRow ids={ids} properties={properties} />
        </div>
      ) : (
        <p className="rte-hint">
          {failed ? "Could not load the property cards. They are still saved in this post." : "Loading property cards…"}
        </p>
      )}
      {missing > 0 && (
        <p className="rte-hint">
          {missing} {missing === 1 ? "property is" : "properties are"} no longer listed and won&apos;t show on the blog.
        </p>
      )}
    </NodeViewWrapper>
  );
}
