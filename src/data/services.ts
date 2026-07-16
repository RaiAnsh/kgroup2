export type ServiceCategory =
  | "residential"
  | "commercial"
  | "hospitality"
  | "kitchens"
  | "bathrooms"
  | "basements";

export type Service = {
  slug: ServiceCategory;
  name: string;
  shortName: string;
  eyebrow: string;
  summary: string;
  description: string[];
  scope: string[];
  seoTitle: string;
  seoDescription: string;
  relatedPortfolioCategory: string;
  /** Real project photo, when available — omitted services fall back to a placeholder panel. */
  image?: string;
};

export const services: Service[] = [
  {
    slug: "residential",
    name: "Residential Renovations",
    shortName: "Residential",
    eyebrow: "Homes",
    summary:
      "Full-scope home renovations for owners who want the work done properly the first time — from single rooms to whole-house transformations.",
    description: [
      "K Group works directly with homeowners across Ontario on renovations of every scale, from a single kitchen or bathroom to a complete interior remodel. Every project is treated as a long-term relationship, not a one-off job — clients are kept informed at each stage and involved in decisions on materials and finishes.",
      "Job sites are kept clean and organized throughout the build, with care taken to protect the rest of the home while work is underway.",
    ],
    scope: [
      "Kitchens",
      "Bathrooms",
      "Basements",
      "Flooring",
      "Full interior remodels",
      "Multi-room and whole-home renovations",
    ],
    seoTitle: "Residential Renovations Ontario | K Group & Co Ltd",
    seoDescription:
      "Residential renovation contractor serving Ontario and select projects across Canada — kitchens, bathrooms, basements, and full home remodels.",
    relatedPortfolioCategory: "Residential",
    image: "/portfolio/residential-bathroom-glass-shower.jpg",
  },
  {
    slug: "commercial",
    name: "Commercial Renovations",
    shortName: "Commercial",
    eyebrow: "Business",
    summary:
      "Renovation and build-out work for commercial property owners and operators who need reliable scheduling and minimal disruption to business.",
    description: [
      "K Group supports commercial property owners, landlords, and business operators through office, retail, and multi-unit renovation projects. Scheduling, communication, and site cleanliness are treated with the same care as any occupied residential job — because commercial spaces often stay in use during the work.",
      "Every commercial project starts with a clear scope and plan, so property owners know what to expect before work begins.",
    ],
    scope: [
      "Office renovations",
      "Retail and commercial build-outs",
      "Multi-unit and apartment renovations",
      "Flooring and finishes",
      "Tenant improvement projects",
    ],
    seoTitle: "Commercial Renovation Contractor Ontario | K Group & Co Ltd",
    seoDescription:
      "Commercial renovation contractor for offices, retail, and multi-unit properties across Ontario, with select projects taken on across Canada.",
    relatedPortfolioCategory: "Commercial",
    image: "/portfolio/commercial-clover-bar-lounge.jpg",
  },
  {
    slug: "hospitality",
    name: "Hospitality & Hotel Renovations",
    shortName: "Hospitality",
    eyebrow: "Hospitality",
    summary:
      "Renovation work for hotels, restaurants, and studios, where guest experience and tight turnaround windows matter as much as finish quality.",
    description: [
      "Hospitality projects come with pressures residential work doesn't: guest-facing finishes, compressed timelines, and the need to keep other areas of the property operating. K Group brings the same organized, communicative approach to hotel, restaurant, and studio renovations, working around operating hours where required.",
      "From guest bathrooms to full-space remodels, the goal is a finish that holds up to daily commercial use without losing the design intent.",
    ],
    scope: [
      "Hotel renovations",
      "Restaurant renovations",
      "Studio renovations",
      "Guest bathroom and room refreshes",
      "Front-of-house and back-of-house upgrades",
    ],
    seoTitle: "Hotel & Restaurant Renovation Contractor Canada | K Group & Co Ltd",
    seoDescription:
      "Hospitality renovation contractor for hotels, restaurants, and studios across Ontario and Canada, built for tight timelines and guest-ready finishes.",
    relatedPortfolioCategory: "Hospitality",
    image: "/portfolio/bathroom-arched-mirror.jpg",
  },
  {
    slug: "kitchens",
    name: "Kitchen Renovations",
    shortName: "Kitchens",
    eyebrow: "Kitchens",
    summary:
      "Kitchen renovations from layout and cabinetry through countertops, islands, and finishes — for homes, rentals, and commercial kitchens.",
    description: [
      "The kitchen is usually the most-used and most-visible room in a renovation. K Group works through layout, cabinetry, countertops, islands, lighting, and finish selection with clients directly, so the final result fits how the space is actually used.",
      "Suitable for full kitchen replacements or targeted updates to cabinetry, counters, and islands.",
    ],
    scope: [
      "Layout and cabinetry",
      "Countertops and islands",
      "Backsplash and finishes",
      "Lighting and electrical coordination",
      "Appliance integration",
    ],
    seoTitle: "Kitchen Renovation Ontario | K Group & Co Ltd",
    seoDescription:
      "Kitchen renovation contractor in Ontario — cabinetry, countertops, islands, and full kitchen remodels for homes and businesses.",
    relatedPortfolioCategory: "Kitchen",
    image: "/videos/residential-kitchen-poster.jpg",
  },
  {
    slug: "bathrooms",
    name: "Bathroom Renovations",
    shortName: "Bathrooms",
    eyebrow: "Bathrooms",
    summary:
      "Bathroom renovations covering tiling, vanities, fixtures, and layout, from single-bathroom updates to multi-bathroom projects.",
    description: [
      "Bathroom renovations involve some of the most detail-sensitive work in a home — tile lines, waterproofing, fixture placement, and finish selection all have to be right. K Group involves clients in the choice of tile, vanity, and fixtures throughout the project.",
      "Projects range from a single main-bathroom refresh to multi-bathroom renovations across a home.",
    ],
    scope: [
      "Tiling and waterproofing",
      "Vanities and storage",
      "Fixtures and finishes",
      "Layout changes",
      "Multi-bathroom projects",
    ],
    seoTitle: "Bathroom Renovation Ontario | K Group & Co Ltd",
    seoDescription:
      "Bathroom renovation contractor in Ontario — tiling, vanities, fixtures, and full bathroom remodels for homes and hospitality properties.",
    relatedPortfolioCategory: "Bathroom",
    image: "/portfolio/residential-bathroom-marble-gold.jpg",
  },
  {
    slug: "basements",
    name: "Basement Renovations",
    shortName: "Basements",
    eyebrow: "Basements",
    summary:
      "Basement finishing and renovation, from unfinished space to livable, code-appropriate rooms — including basement bathrooms.",
    description: [
      "Basement projects turn unused or unfinished space into functional living area — whether that's a second bathroom, a rec room, or a fully finished lower level. K Group maps out the plan with the client before work begins, so the layout matches how the space will actually be used.",
      "Work is coordinated to account for the plumbing, electrical, and moisture considerations specific to below-grade renovations.",
    ],
    scope: [
      "Basement finishing",
      "Basement bathrooms",
      "Flooring suited to below-grade spaces",
      "Framing and layout",
      "Rec rooms and secondary living space",
    ],
    seoTitle: "Basement Renovation Ontario | K Group & Co Ltd",
    seoDescription:
      "Basement renovation and finishing contractor in Ontario — basement bathrooms, flooring, and full lower-level renovations.",
    relatedPortfolioCategory: "Basement",
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}
