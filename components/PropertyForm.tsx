"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import { LISTING_TYPES } from "@/constants/propertyTypes";

interface PropertyFormProps {
  property?: PropertyData;
  onClose: () => void;
  onSuccess: () => void;
}

interface PropertyData {
  title: string;
  slug: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  type: string;
  purpose: string;
  location: string;
  price: number | string;
  bedrooms: number | string;
  bathrooms: number | string;
  areaSqft: number | string;
  highlights: string[];
  featuresAmenities: string[];
  nearby: string[];
  extraHighlights: string[];
  googleMapUrl: string;
  videoLink: string;
  images: string[];
}

type ArrayFields =
  | "highlights"
  | "featuresAmenities"
  | "nearby"
  | "extraHighlights";

// Same rules as the backend's slugify, so the preview matches what is saved
const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

const URL_PREFIX: Record<string, string> = {
  Buy: "/buy/",
  Rent: "/rent/",
  Upcoming: "/upcoming-projects/",
};

// 🔹 Map technical field names → human labels
const fieldLabels: Record<ArrayFields, string> = {
  highlights: "Highlights",
  featuresAmenities: "Features & Amenities",
  nearby: "Nearby",
  extraHighlights: "Extra Highlights",
};

export default function PropertyForm({
  property,
  onClose,
  onSuccess,
}: PropertyFormProps) {
  const [formData, setFormData] = useState<Partial<PropertyData>>({
    title: "",
    slug: "",
    description: "",
    metaTitle: "",
    metaDescription: "",
    type: "",
    purpose: "",
    location: "",
    price: "",
    bedrooms: "",
    bathrooms: "",
    areaSqft: "",
    googleMapUrl: "",
    videoLink: "",
  });

  const [arrayInputs, setArrayInputs] = useState<Record<ArrayFields, string>>({
    highlights: "",
    featuresAmenities: "",
    nearby: "",
    extraHighlights: "",
  });

  const [existingImages, setExistingImages] = useState<string[]>([]);
  const [newImages, setNewImages] = useState<File[]>([]);
  const [loading, setLoading] = useState(false); // 🔹 loader
  const [error, setError] = useState("");
  // New property: the URL follows the title until the admin edits it.
  // Existing property: the URL never changes unless edited by hand.
  const [slugEdited, setSlugEdited] = useState(Boolean(property));

  useEffect(() => {
    if (property) {
      setFormData({
        title: property.title,
        slug: property.slug,
        description: property.description,
        metaTitle: property.metaTitle,
        metaDescription: property.metaDescription,
        type: property.type,
        purpose: property.purpose,
        location: property.location,
        price: property.price,
        bedrooms: property.bedrooms,
        bathrooms: property.bathrooms,
        areaSqft: property.areaSqft,
        googleMapUrl: property.googleMapUrl,
        videoLink: property.videoLink,
      });

      setArrayInputs({
        highlights: property.highlights.join(", "),
        featuresAmenities: property.featuresAmenities.join(", "),
        nearby: property.nearby.join(", "),
        extraHighlights: property.extraHighlights.join(", "),
      });

      setExistingImages(property.images || []);
    }
  }, [property]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "title" && !slugEdited && { slug: slugify(value) }),
    }));
  };

  const handleSlugChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSlugEdited(true);
    // Keep typing natural (allow a trailing "-"); clean fully on blur
    const value = e.target.value.toLowerCase().replace(/[^a-z0-9-]+/g, "-");
    setFormData((prev) => ({ ...prev, slug: value }));
  };

  const handleArrayChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setArrayInputs((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    setNewImages((prev) => [...prev, ...Array.from(files)]);
  };

  const handleRemoveExistingImage = (url: string) => {
    setExistingImages((prev) => prev.filter((img) => img !== url));
  };

  const handleRemoveNewImage = (index: number) => {
    setNewImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); // 🔹 start loader
    setError("");
    try {
      const data = new FormData();

      // Send empty fields too: on edit, a cleared field (e.g. price → "On
      // request") must reach the API, or it keeps the old value.
      Object.entries(formData).forEach(([key, value]) => {
        data.append(key, value == null ? "" : value.toString());
      });

      (Object.keys(arrayInputs) as ArrayFields[]).forEach((key) => {
        const arr = arrayInputs[key]
          .split(",")
          .map((i) => i.trim())
          .filter(Boolean);
        data.append(key, JSON.stringify(arr));
      });

      newImages.forEach((file) => data.append("images", file));
      data.append("existingImages", JSON.stringify(existingImages));

      if (property) {
        await axios.patch(
          `${process.env.NEXT_PUBLIC_API_BASE}/property/${property.slug}`,
          data,
          { headers: { "Content-Type": "multipart/form-data" } }
        );
      } else {
        await axios.post(`${process.env.NEXT_PUBLIC_API_BASE}/property`, data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }

      onSuccess();
      onClose();
    } catch (error) {
      console.error("Failed to submit property", error);
      setError(
        axios.isAxiosError(error) && error.response?.data?.message
          ? error.response.data.message
          : "Failed to save property",
      );
    } finally {
      setLoading(false); // 🔹 stop loader
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 rounded-lg shadow p-6 ">
      {/* Title & Description */}
      <div className="space-y-3">
        <InputField
          label="Title"
          name="title"
          value={formData.title || ""}
          onChange={handleChange}
          required
        />

        <div>
          <label className="block font-medium mb-1">URL (slug)</label>
          <div className="flex items-center rounded-lg border border-gray-300 focus-within:ring focus-within:ring-green-200">
            <span className="pl-3 text-gray-500 whitespace-nowrap">
              {URL_PREFIX[formData.purpose || ""] ?? "/"}
            </span>
            <input
              type="text"
              name="slug"
              value={formData.slug || ""}
              onChange={handleSlugChange}
              onBlur={() =>
                setFormData((prev) => ({ ...prev, slug: slugify(prev.slug || "") }))
              }
              className="w-full p-3 pl-1 rounded-lg outline-none"
              required
            />
          </div>
          {property && formData.slug !== property.slug && (
            <p className="text-sm text-amber-600 mt-1">
              The old URL {URL_PREFIX[property.purpose] ?? "/"}{property.slug} will redirect to the new one.
            </p>
          )}
        </div>

        <div>
          <label className="block font-medium mb-1">Description</label>
          <textarea
            name="description"
            value={formData.description || ""}
            onChange={handleChange}
            className="w-full rounded-lg p-3 border border-gray-300 focus:ring focus:ring-green-200"
            rows={4}
            required
          />
        </div>
      </div>

      {/* Basic Info */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block font-medium mb-1">Type</label>
          <select
            name="type"
            value={formData.type || ""}
            onChange={handleChange}
            className="w-full rounded-lg p-3 bg-[#1e2939] text-black border border-gray-300 focus:ring focus:ring-green-200"
            required
          >
            <option value="">Select type</option>
            {LISTING_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* 🔹 Purpose dropdown (light background so options visible) */}
        <div>
          <label className="block font-medium mb-1">Purpose</label>
          <select
            name="purpose"
            value={formData.purpose || ""}
            onChange={handleChange}
            className="w-full rounded-lg p-3 bg-[#1e2939] text-black border border-gray-300 focus:ring focus:ring-green-200"
          >
            <option value="">Select purpose</option>
            <option value="Buy">Buy</option>
            <option value="Rent">Rent</option>
            <option value="Upcoming">Upcoming</option>
          </select>
        </div>

        <InputField
          label="Location"
          name="location"
          placeholder="Location"
          value={formData.location || ""}
          onChange={handleChange}
        />
        <InputField
          label="Price"
          name="price"
          type="number"
          placeholder="Price"
          value={formData.price || ""}
          onChange={handleChange}
        />
        <InputField
          label="Bedrooms"
          name="bedrooms"
          type="number"
          placeholder="Bedrooms"
          value={formData.bedrooms || ""}
          onChange={handleChange}
        />
        <InputField
          label="Bathrooms"
          name="bathrooms"
          type="number"
          placeholder="Bathrooms"
          value={formData.bathrooms || ""}
          onChange={handleChange}
        />
        <InputField
          label="Area (sqft)"
          name="areaSqft"
          type="number"
          placeholder="Area (sqft)"
          value={formData.areaSqft || ""}
          onChange={handleChange}
        />
      </div>

      {/* Images */}
      <div>
        {existingImages.length > 0 && (
          <>
            <label className="block font-medium mb-2">Existing Images</label>
            <div className="grid grid-cols-4 gap-3">
              {existingImages.map((url, idx) => (
                <div key={idx} className="relative group">
                  <img
                    src={url}
                    alt="existing"
                    className="w-full h-24 object-cover rounded-lg shadow"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveExistingImage(url)}
                    className="absolute top-1 right-1 bg-red-600 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

        <label className="block font-medium mt-4">Upload New Images</label>
        <input
          type="file"
          multiple
          onChange={handleFileChange}
          className="mt-2"
        />
        <div className="grid grid-cols-4 gap-3 mt-3">
          {newImages.map((file, idx) => (
            <div key={idx} className="relative group">
              <img
                src={URL.createObjectURL(file)}
                alt="preview"
                className="w-full h-24 object-cover rounded-lg shadow"
              />
              <button
                type="button"
                onClick={() => handleRemoveNewImage(idx)}
                className="absolute top-1 right-1 bg-red-600 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Array fields */}
      <div className="grid grid-cols-2 gap-4">
        {(Object.keys(arrayInputs) as ArrayFields[]).map((field) => (
          <div key={field}>
            <label className="block font-medium mb-1 capitalize">
              {fieldLabels[field]}
            </label>
            <input
              type="text"
              name={field}
              value={arrayInputs[field]}
              onChange={handleArrayChange}
              placeholder={`Enter ${fieldLabels[field]} (comma separated)`}
              className="w-full rounded-lg p-3 border border-gray-300 focus:ring focus:ring-green-200"
            />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <InputField
          label="Video Link"
          name="videoLink"
          type="text"
          placeholder="video link"
          value={formData.videoLink || ""}
          onChange={handleChange}
        />
        <InputField
          label="Google Map URL"
          name="googleMapUrl"
          type="text"
          placeholder="googleMapUrl"
          value={formData.googleMapUrl || ""}
          onChange={handleChange}
        />
      </div>

       {/* Meta Title & Meta Description */}
      <div className="space-y-3">
        <InputField
          label="Meta Title"
          name="metaTitle"
          value={formData.metaTitle || ""}
          onChange={handleChange}
          required
        />

        <InputField
          label="Meta Description"
          name="metaDescription"
          value={formData.metaDescription || ""}
          onChange={handleChange}
          required
        />

      </div>

      {error && <p className="text-red-600 text-sm">{error}</p>}

      {/* Buttons */}
      <div className="flex justify-end gap-4 mt-6">
        <button
          type="button"
          onClick={onClose}
          className="px-5 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition"
          disabled={loading}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center justify-center gap-2"
          disabled={loading}
        >
          {loading && (
            <svg
              className="animate-spin h-5 w-5 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              ></path>
            </svg>
          )}
          {property ? "Update Property" : "Add Property"}
        </button>
      </div>
    </form>
  );
}

/* 🔹 Reusable Input Component */
function InputField({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  required = false,
}: {
  label?: string;
  name: string;
  type?: string;
  value: string | number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      {label && <label className="block font-medium mb-1">{label}</label>}
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full rounded-lg p-3 border border-gray-300 focus:ring focus:ring-green-200"
        required={required}
      />
    </div>
  );
}
