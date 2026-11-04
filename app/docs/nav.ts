/** Sidebar structure for the public developer docs (/docs). Order = reading order. */
export type DocLink = { href: string; title: string };
export type DocSection = { title: string; links: DocLink[] };

export const DOCS_NAV: DocSection[] = [
  {
    title: "Get started",
    links: [
      { href: "/docs", title: "Introduction" },
      { href: "/docs/quickstart", title: "Quickstart" },
      { href: "/docs/authentication", title: "Authentication" },
      { href: "/docs/concepts", title: "How a screening works" },
    ],
  },
  {
    title: "API reference",
    links: [
      { href: "/docs/orders", title: "Orders" },
      { href: "/docs/invitations", title: "Invitations" },
      { href: "/docs/reports", title: "Reports" },
      { href: "/docs/packages", title: "Packages & add-ons" },
      { href: "/docs/webhooks", title: "Webhooks" },
      { href: "/docs/errors", title: "Errors & rate limits" },
    ],
  },
  {
    title: "Build on Atlas",
    links: [
      { href: "/docs/ui-kit", title: "Front-end UI kit" },
      { href: "/docs/white-label", title: "White-label & partners" },
      { href: "/docs/compliance", title: "Compliance (FCRA)" },
      { href: "/docs/changelog", title: "Changelog" },
    ],
  },
];

export const ALL_DOC_LINKS: DocLink[] = DOCS_NAV.flatMap((s) => s.links);

/** Base URL partners call. */
export const API_BASE = "https://app.atlasscreening.com/api/v1/business";
