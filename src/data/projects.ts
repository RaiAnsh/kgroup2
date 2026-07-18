// Real completed-work media supplied by the client (photos/videos from
// Instagram). Narrative fields (goals/challenges/solutions) are left out
// wherever we don't have confirmed specifics from the client — only scope,
// category, and materials that are directly visible in the media are
// described. Location is kept at "Canada" rather than a specific city or
// province, per the client's preference not to be tied to one place;
// completion dates are marked as not provided.

export type ProjectCategory =
  | "Residential"
  | "Commercial"
  | "Hospitality"
  | "Kitchen"
  | "Bathroom"
  | "Basement";

export type ProjectMedia = {
  type: "image" | "video";
  src: string;
  poster?: string;
};

export type Project = {
  slug: string;
  name: string;
  location: string;
  categories: ProjectCategory[];
  clientType: string;
  scope: string;
  goals?: string;
  challenges?: string;
  solutions?: string;
  materials?: string[];
  completionDate: string;
  testimonialAuthor?: string;
  media: ProjectMedia[];
  featured?: boolean;
  isPlaceholder?: boolean;
  placeholderNote?: string;
};

export const projects: Project[] = [
  {
    slug: "kitchen-renovation",
    name: "Kitchen Renovation",
    location: "Canada",
    categories: ["Residential", "Kitchen"],
    clientType: "Homeowner",
    scope:
      "Full kitchen renovation with white cabinetry, quartz countertops, and a built-in cooktop.",
    materials: ["White cabinetry", "Quartz countertops", "Stainless steel range hood"],
    completionDate: "Completion date not provided",
    testimonialAuthor: "Alex Garcia",
    media: [
      { type: "video", src: "/videos/residential-kitchen.mp4", poster: "/videos/residential-kitchen-poster.jpg" },
    ],
  },
  {
    slug: "freestanding-tub-bathroom",
    name: "Freestanding Tub Bathroom",
    location: "Canada",
    categories: ["Residential", "Bathroom"],
    clientType: "Homeowner",
    scope:
      "Primary bathroom renovation with a freestanding soaker tub, large-format floor tile, and a glass shower enclosure.",
    materials: ["Freestanding soaker tub", "Large-format porcelain tile", "Frameless glass shower"],
    completionDate: "Completion date not provided",
    featured: true,
    media: [{ type: "image", src: "/portfolio/residential-bathroom-freestanding-tub.jpg" }],
  },
  {
    slug: "hotel-bathroom-renovation",
    name: "Hotel Bathroom Renovation",
    location: "Canada",
    categories: ["Hospitality", "Bathroom"],
    clientType: "Hotel Operator",
    scope: "Guest bathroom renovation completed for a hotel property.",
    completionDate: "Completion date not provided",
    media: [
      { type: "video", src: "/videos/hotel-bathroom.mp4", poster: "/videos/hotel-bathroom-poster.jpg" },
    ],
  },
  {
    slug: "arched-mirror-bathroom",
    name: "Arched Mirror Bathroom",
    location: "Canada",
    categories: ["Hospitality", "Bathroom"],
    clientType: "Hospitality Client",
    scope: "Bathroom renovation with a custom vanity, arched mirror, and bold geometric floor tile.",
    materials: ["Custom vanity", "Arched mirror", "Geometric patterned floor tile"],
    completionDate: "Completion date not provided",
    featured: true,
    media: [{ type: "image", src: "/portfolio/bathroom-arched-mirror.jpg" }],
  },
  {
    slug: "clover-bar-lounge",
    name: "Clover Bar & Lounge",
    location: "Canada",
    categories: ["Commercial"],
    clientType: "Business Owner",
    scope:
      "Custom bar and lounge build-out for Clover Bar & Lounge, including a waterfall quartz bar counter, backlit glass shelving, and a stone accent wall.",
    materials: [
      "Custom navy millwork",
      "Waterfall quartz countertop",
      "Backlit glass shelving",
      "Stone accent wall",
      "Pendant lighting",
    ],
    completionDate: "Completion date not provided",
    featured: true,
    media: [{ type: "image", src: "/portfolio/commercial-clover-bar-lounge.jpg" }],
  },
  {
    slug: "hotel-room-renovation",
    name: "Hotel Room Renovation",
    location: "Canada",
    categories: ["Hospitality"],
    clientType: "Hotel Operator",
    scope: "Guest room renovation for a hotel property, including bedroom and bathroom updates.",
    completionDate: "Completion date not provided",
    media: [{ type: "video", src: "/videos/hotel-room.mp4", poster: "/videos/hotel-room-poster.jpg" }],
  },
  {
    slug: "bathroom-renovation-marble-vanity",
    name: "Bathroom Renovation",
    location: "Canada",
    categories: ["Residential", "Bathroom"],
    clientType: "Homeowner",
    scope: "Bathroom renovation with a marble-look vanity countertop and updated fixtures.",
    completionDate: "Completion date not provided",
    media: [
      { type: "video", src: "/videos/residential-bathroom.mp4", poster: "/videos/residential-bathroom-poster.jpg" },
    ],
  },
  {
    slug: "glass-shower-bathroom",
    name: "Glass Shower Bathroom",
    location: "Canada",
    categories: ["Residential", "Bathroom"],
    clientType: "Homeowner",
    scope:
      "Bathroom renovation with a frameless glass shower, full-height stone-look tile, and a dark wood vanity.",
    materials: ["Frameless glass shower", "Stone-look porcelain tile", "Dark wood vanity"],
    completionDate: "Completion date not provided",
    media: [{ type: "image", src: "/portfolio/residential-bathroom-glass-shower.jpg" }],
  },
  {
    slug: "marble-gold-bathroom",
    name: "Marble & Gold Bathroom",
    location: "Canada",
    categories: ["Residential", "Bathroom"],
    clientType: "Homeowner",
    scope:
      "Bathroom renovation with marble-look tile, brushed gold fixtures, and a hexagon mosaic shower floor.",
    materials: ["Marble-look porcelain tile", "Brushed gold fixtures", "Hexagon mosaic shower floor"],
    completionDate: "Completion date not provided",
    media: [{ type: "image", src: "/portfolio/residential-bathroom-marble-gold.jpg" }],
  },
  {
    slug: "custom-dark-bathroom",
    name: "Custom Dark Bathroom",
    location: "Canada",
    categories: ["Residential", "Bathroom"],
    clientType: "Homeowner",
    scope:
      "Fully custom bathroom with dark patterned tile, a black vessel-sink vanity, and an ornate mirror.",
    materials: ["Patterned porcelain tile", "Black vessel-sink vanity", "Custom-framed mirror"],
    completionDate: "Completion date not provided",
    media: [{ type: "image", src: "/portfolio/residential-bathroom-dark-custom.jpg" }],
  },
  {
    slug: "marble-tub-shower-bathroom",
    name: "Marble Tub & Shower Bathroom",
    location: "Canada",
    categories: ["Residential", "Bathroom"],
    clientType: "Homeowner",
    scope:
      "Bathroom renovation with a tub/shower combo, marble-look wall tile, and geometric floor tile.",
    materials: ["Marble-look wall tile", "Geometric patterned floor tile"],
    completionDate: "Completion date not provided",
    media: [{ type: "image", src: "/portfolio/residential-bathroom-marble-tub.jpg" }],
  },
  {
    slug: "custom-wall-unit",
    name: "Custom Wall Unit",
    location: "Canada",
    categories: ["Residential"],
    clientType: "Homeowner",
    scope: "Custom-built wall unit with an integrated desk, open shelving, and tall storage cabinetry.",
    materials: ["Painted custom millwork"],
    completionDate: "Completion date not provided",
    media: [{ type: "image", src: "/portfolio/residential-custom-wall-unit.jpg" }],
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export const allCategories: ProjectCategory[] = [
  "Residential",
  "Commercial",
  "Hospitality",
  "Kitchen",
  "Bathroom",
  "Basement",
];
