// Definitions for each admin resource (endpoint + fields shown in list/form).
export type FieldType =
  | "text"
  | "textarea"
  | "number"
  | "boolean"
  | "url"
  | "email"
  | "date";

export type ResourceField = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  listVisible?: boolean; // show in table
  placeholder?: string;
};

export type Resource = {
  key: string;
  label: string;
  path: string; // API base path, e.g. /api/packages/
  fields: ResourceField[];
  identifier?: string; // default "id"
};

const commonSlug: ResourceField = {
  name: "slug",
  label: "Slug",
  type: "text",
  required: true,
  listVisible: true,
  placeholder: "url-friendly-id",
};
const priceField: ResourceField = {
  name: "price",
  label: "Price (AED)",
  type: "number",
  listVisible: true,
};
const publishedField: ResourceField = {
  name: "is_published",
  label: "Published",
  type: "boolean",
  listVisible: true,
};
const imageField: ResourceField = {
  name: "image_url",
  label: "Image URL",
  type: "url",
};

export const RESOURCES: Record<string, Resource> = {
  packages: {
    key: "packages",
    label: "Packages",
    path: "/api/packages/",
    fields: [
      { name: "title", label: "Title", type: "text", required: true, listVisible: true },
      commonSlug,
      { name: "destination", label: "Destination", type: "text", listVisible: true },
      { name: "duration", label: "Duration", type: "text", placeholder: "5N/6D" },
      priceField,
      imageField,
      { name: "description", label: "Description", type: "textarea" },
      publishedField,
    ],
  },
  deals: {
    key: "deals",
    label: "Deals",
    path: "/api/deals/",
    fields: [
      { name: "title", label: "Title", type: "text", required: true, listVisible: true },
      commonSlug,
      {
        name: "category",
        label: "Category",
        type: "text",
        placeholder: "package | visa | activity | hotel",
        listVisible: true,
      },
      priceField,
      { name: "discount_percent", label: "Discount %", type: "number", listVisible: true },
      imageField,
      { name: "description", label: "Description", type: "textarea" },
      publishedField,
    ],
  },
  visas: {
    key: "visas",
    label: "Visas",
    path: "/api/visas/",
    fields: [
      { name: "country", label: "Country", type: "text", required: true, listVisible: true },
      commonSlug,
      { name: "visa_type", label: "Visa Type", type: "text", listVisible: true },
      { name: "processing_time", label: "Processing Time", type: "text" },
      priceField,
      { name: "eligibility", label: "Eligibility", type: "textarea" },
      imageField,
      publishedField,
    ],
  },
  hotels: {
    key: "hotels",
    label: "Hotels",
    path: "/api/hotels/",
    fields: [
      { name: "name", label: "Name", type: "text", required: true, listVisible: true },
      commonSlug,
      { name: "city", label: "City", type: "text", listVisible: true },
      { name: "star_rating", label: "Stars", type: "number", listVisible: true },
      { name: "price_per_night", label: "Price/Night (AED)", type: "number", listVisible: true },
      imageField,
      { name: "description", label: "Description", type: "textarea" },
      publishedField,
    ],
  },
  activities: {
    key: "activities",
    label: "Activities",
    path: "/api/activities/",
    fields: [
      { name: "title", label: "Title", type: "text", required: true, listVisible: true },
      commonSlug,
      { name: "location", label: "Location", type: "text", listVisible: true },
      { name: "duration", label: "Duration", type: "text" },
      priceField,
      imageField,
      { name: "description", label: "Description", type: "textarea" },
      publishedField,
    ],
  },
  destinations: {
    key: "destinations",
    label: "Destinations",
    path: "/api/destinations/",
    fields: [
      { name: "name", label: "Name", type: "text", required: true, listVisible: true },
      commonSlug,
      { name: "country", label: "Country", type: "text", listVisible: true },
      imageField,
      { name: "description", label: "Description", type: "textarea" },
      publishedField,
    ],
  },
  bookings: {
    key: "bookings",
    label: "Bookings",
    path: "/api/bookings/",
    fields: [
      { name: "reference", label: "Reference", type: "text", listVisible: true },
      { name: "customer_name", label: "Customer", type: "text", required: true, listVisible: true },
      { name: "customer_email", label: "Email", type: "email", listVisible: true },
      { name: "customer_phone", label: "Phone", type: "text" },
      { name: "item_type", label: "Item Type", type: "text", placeholder: "package | hotel | visa | activity" },
      { name: "item_id", label: "Item ID", type: "text" },
      { name: "amount", label: "Amount (AED)", type: "number", listVisible: true },
      { name: "status", label: "Status", type: "text", listVisible: true, placeholder: "pending | paid | cancelled" },
      { name: "notes", label: "Notes", type: "textarea" },
    ],
  },
  enquiries: {
    key: "enquiries",
    label: "Enquiries",
    path: "/api/enquiries/",
    fields: [
      { name: "name", label: "Name", type: "text", required: true, listVisible: true },
      { name: "email", label: "Email", type: "email", listVisible: true },
      { name: "phone", label: "Phone", type: "text", listVisible: true },
      { name: "subject", label: "Subject", type: "text", listVisible: true },
      { name: "message", label: "Message", type: "textarea" },
      { name: "handled", label: "Handled", type: "boolean", listVisible: true },
    ],
  },
  payments: {
    key: "payments",
    label: "Payments",
    path: "/api/payments/",
    fields: [
      { name: "reference", label: "Reference", type: "text", listVisible: true },
      { name: "customer_name", label: "Customer", type: "text", required: true, listVisible: true },
      { name: "customer_email", label: "Email", type: "email", listVisible: true },
      { name: "amount", label: "Amount (AED)", type: "number", required: true, listVisible: true },
      { name: "currency", label: "Currency", type: "text", placeholder: "AED", listVisible: true },
      { name: "status", label: "Status", type: "text", placeholder: "pending | paid | failed", listVisible: true },
      { name: "payment_link", label: "Adyen Payment Link", type: "url", listVisible: true },
      { name: "invoice_url", label: "Invoice URL", type: "url" },
      { name: "notes", label: "Notes", type: "textarea" },
    ],
  },
  gallery: {
    key: "gallery",
    label: "Gallery",
    path: "/api/gallery/",
    fields: [
      { name: "title", label: "Title", type: "text", required: true, listVisible: true },
      { name: "kind", label: "Kind", type: "text", required: true, listVisible: true, placeholder: "photo | video | poster" },
      { name: "image", label: "Image URL", type: "url", listVisible: true },
      { name: "video_url", label: "Video URL", type: "url", placeholder: "YouTube / MP4 URL" },
      { name: "location", label: "Location", type: "text", listVisible: true },
      { name: "is_featured", label: "Featured", type: "boolean", listVisible: true },
      { name: "order", label: "Order", type: "number" },
    ],
  },
};


