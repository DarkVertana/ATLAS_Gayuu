import Link from "next/link";
import Reveal from "./Reveal";
import FcraComplianceNote from "./FcraComplianceNote";
import { featureIcon } from "../lib/featureIcon";
import { startScreeningHref } from "../lib/appUrl";

export type ServiceTier = {
  name: string;
  tagline: string;
  price: string;
  unit?: string;
  features: string[];
  highlight?: boolean;
  href?: string;
  cta?: string;
};

export const defaultTiers: ServiceTier[] = [
  {
    name: "Basic",
    tagline: "Essential identity & criminal.",
    price: "$24.99",
    unit: "per check",
    features: [
      "National Criminal Search",
      "SSN trace",
      "Sex offender registry",
      "Global watchlist search",
      "Branded PDF report",
      "Standard support",
    ],
    href: startScreeningHref({ plan: "basic" }),
    cta: "Get started",
  },
  {
    name: "Standard",
    tagline: "Most teams start here.",
    price: "$44.99",
    unit: "per check",
    features: [
      "Identity verification",
      "National Criminal Search",
      "SSN trace",
      "Sex offender registry",
      "Global watchlist search",
      "Priority applicant support",
    ],
    highlight: true,
    href: startScreeningHref({ plan: "standard" }),
    cta: "Get started",
  },
  {
    name: "Premium",
    tagline: "Full verification suite.",
    price: "$74.99",
    unit: "per check",
    features: [
      "Identity verification",
      "Federal Criminal Search",
      "National Criminal Search",
      "SSN trace",
      "Sex offender registry",
      "Global watchlist search",
      "Dedicated account manager",
    ],
    href: startScreeningHref({ plan: "premium" }),
    cta: "Get started",
  },
];

type Props = {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  tiers?: ServiceTier[];
  footnote?: string;
};

export default function ServicePricing({
  eyebrow = "Pricing tiers",
  heading = "Plans and pricing",
  subheading = "Every tier is pay-as-you-go. Switch at any time; the applicant flow stays the same.",
  tiers = defaultTiers,
  footnote = "All prices in USD. Applicants pay nothing; charges apply to the requesting customer only.",
}: Props) {
  return (
    <section className="bg-white py-14 sm:py-20 px-6">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl mb-14">
          <Reveal as="p" className="text-xs font-semibold tracking-widest uppercase text-[#058B74] mb-3">
            {eyebrow}
          </Reveal>
          <Reveal as="h2" delay={80} className="text-3xl md:text-4xl font-bold text-[#01463A] leading-tight">
            {heading}
          </Reveal>
          <Reveal as="p" delay={160} className="mt-5 text-gray-600 text-sm leading-relaxed">
            {subheading}
          </Reveal>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tiers.map((t, i) => (
            <Reveal
              key={t.name}
              delay={i * 100}
              variant="up"
              className={`relative rounded-3xl p-6 sm:p-8 flex flex-col transition-all duration-300 ${
                t.highlight
                  ? "bg-[#01463A] text-white shadow-xl shadow-[#058B74]/25 border border-[#058B74]/50"
                  : "bg-white border border-gray-200 hover:border-[#058B74]/40 hover:shadow-lg hover:shadow-[#058B74]/10"
              }`}
            >
              {t.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center bg-[#0aa88a] text-[#01463A] text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                    Most popular
                  </span>
                </div>
              )}

              <p
                className={`text-xs font-semibold tracking-widest uppercase ${
                  t.highlight ? "text-[#0aa88a]" : "text-[#058B74]"
                }`}
              >
                {t.name}
              </p>
              <h3
                className={`mt-2 flex min-h-[3.25rem] items-start text-xl font-bold leading-tight ${
                  t.highlight ? "text-white" : "text-[#01463A]"
                }`}
              >
                {t.tagline}
              </h3>

              <div className="mt-6 flex min-h-[4.25rem] flex-col justify-start">
                <div className="flex items-baseline gap-2">
                  <span
                    className={`text-4xl font-extrabold ${
                      t.highlight ? "text-white" : "text-[#01463A]"
                    }`}
                  >
                    {t.price}
                  </span>
                  <span
                    className={`text-xs ${
                      t.highlight ? "text-white/70" : "text-gray-600"
                    }`}
                  >
                    {t.unit ?? "per check"}
                  </span>
                </div>
              </div>

              <ul
                className={`mt-2 space-y-3.5 flex-1 border-t pt-6 ${
                  t.highlight ? "border-white/15" : "border-gray-100"
                }`}
              >
                {t.features.map((f) => (
                  <li
                    key={f}
                    className={`flex items-start gap-3 text-sm ${
                      t.highlight ? "text-white/90" : "text-[#01463A]"
                    }`}
                  >
                    <span className={`mt-0.5 flex-shrink-0 ${t.highlight ? "text-[#0aa88a]" : "text-[#058B74]"}`}>
                      {featureIcon(f, "h-4 w-4")}
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                href={t.href ?? `/contact?plan=${t.name.toLowerCase()}`}
                className={`mt-8 inline-flex items-center justify-center w-full px-6 py-3 min-h-[44px] rounded-xl text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                  t.highlight
                    ? "bg-white text-[#01463A] hover:bg-white/90 focus-visible:ring-white focus-visible:ring-offset-[#01463A]"
                    : "bg-[#01463A] text-white hover:bg-[#058B74] focus-visible:ring-[#058B74] focus-visible:ring-offset-white"
                }`}
              >
                {t.cta ?? "Get started"}
              </Link>
            </Reveal>
          ))}
        </div>

        {footnote && (
          <p className="mt-8 text-xs text-gray-600">{footnote}</p>
        )}
      </div>
      {/* FCRA compliance framing */}
      <FcraComplianceNote />
    </section>
  );
}
