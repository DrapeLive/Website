export const services = [
  {
    slug: "custom-software",
    name: "Custom software",
    heading: "Custom software for business operations",
    description:
      "Build software around the way your team handles orders, inventory, billing, or other day-to-day work.",
    audience:
      "For operations teams, retailers, and distributors who need a clearer view of their work across people, locations, or systems.",
    capabilities: [
      {
        title: "Orders and stock",
        text: "Connect order entry, stock checks, packing, and dispatch so sales and warehouse teams can see where each order stands.",
      },
      {
        title: "Billing and records",
        text: "Create bills, track payment status, and give staff one place to look up customer or transaction records.",
      },
      {
        title: "Internal tools and dashboards",
        text: "Build role-based tools for the people doing the work and dashboards for the people who need an overview.",
      },
    ],
    examples: [
      { name: "StockFlow", href: "/projects/stockflow", text: "B2B ordering and inventory for apparel distributors." },
      { name: "Omni Ledger", href: "/projects/omniledger", text: "Digital billing and payment tracking for small shops." },
    ],
  },
  {
    slug: "website-development",
    name: "Website development",
    heading: "Website development for growing businesses",
    description:
      "Give buyers a clear way to understand your offer, see your work, and get in touch from any device.",
    audience:
      "For service businesses and small teams launching a site, rebuilding an outdated one, or creating a landing page for a specific offer.",
    capabilities: [
      {
        title: "Business and service websites",
        text: "Explain what you do with dedicated service pages, relevant examples, and a clear path to contact your team.",
      },
      {
        title: "Campaign landing pages",
        text: "Build a focused page for a launch, offer, or referral campaign, with a clear action for visitors to take.",
      },
      {
        title: "Responsive design and search foundations",
        text: "Make pages easy to read and navigate on phones and desktops, with descriptive page titles and crawlable links.",
      },
    ],
    examples: [
      { name: "Drape website", href: "/", text: "Explore our own service pages, portfolio, and inquiry flow." },
    ],
  },
  {
    slug: "mobile-app-development",
    name: "Mobile app development",
    heading: "Mobile app development for iOS and Android",
    description:
      "Build a mobile app that makes a specific task easier for your customers or the people doing the work.",
    audience:
      "For businesses launching a customer-facing app or giving staff a tool they can use away from a desk.",
    capabilities: [
      {
        title: "Customer-facing apps",
        text: "Scope the essential tasks your customers need, from signing in to finding and managing their own records.",
      },
      {
        title: "Mobile tools for staff",
        text: "Help a team take an order, scan a product, or enter details while working in the field.",
      },
      {
        title: "Cross-platform development",
        text: "Use Flutter to build for iOS and Android from a shared codebase, with a backend where accounts or synced data are needed.",
      },
    ],
    examples: [
      { name: "Omni Ledger", href: "/projects/omniledger", text: "An app for creating bills and tracking their status." },
      { name: "Paisa Book", href: "/projects/paisabook", text: "A Flutter app for tracking income and expenses." },
    ],
  },
] as const;

export type Service = (typeof services)[number];

export function findService(slug: unknown) {
  return services.find((service) => service.slug === slug);
}
