// Deep-link helpers into the Atlas Screening software (the `/order/new` flow).
//
// The marketing site and the app live on separate origins. `NEXT_PUBLIC_APP_URL`
// points at the app; it is read at build time and inlined into the client bundle,
// so it must be prefixed `NEXT_PUBLIC_`. A production fallback keeps links working
// even if the env var is not set in a given environment.

export const APP_URL = (
  process.env.NEXT_PUBLIC_APP_URL || "https://app.atlasscreening.com"
).replace(/\/+$/, "");

// Pre-launch switch. Until `NEXT_PUBLIC_APP_LAUNCHED=true` is set (build time),
// every link into the app — Start screening, Get Started, Login, Sign up — goes
// to the site's own /coming-soon page instead, so nobody can reach the app.
export const APP_LAUNCHED = process.env.NEXT_PUBLIC_APP_LAUNCHED === "true";
const COMING_SOON_HREF = "/coming-soon";

/** Plan names the app's order form accepts in `?plan=` (Enterprise is sales-led). */
export type AppPlan = "basic" | "standard" | "premium" | "tenant";

/** Add-on ids the app's order form accepts in `?addons=` (comma-separated). */
export type AppAddOn =
  | "mvr-check"
  | "document-verification"
  | "employment-verification"
  | "education-verification"
  | "credit-check"
  | "international-check";

/** Params understood by the app's `/order/new` deep-link (see order/new preselect). */
export type StartParams = {
  /** Service slug — the app maps this to a preselected package + add-ons. */
  service?: string;
  /** Optional permissible-purpose hint (e.g. "tenant", "employment", "personal"). */
  reason?: string;
  /** Preselect a plan (pricing-page buttons). */
  plan?: AppPlan;
  /** Preselect add-ons on top of the plan (package recommender). */
  addons?: AppAddOn[];
};

/**
 * Build a "Start screening" link into the app's order flow. When logged out the
 * app's auth guard bounces to sign-in/up and returns here afterwards.
 */
export function startScreeningHref(params: StartParams = {}): string {
  if (!APP_LAUNCHED) return COMING_SOON_HREF;
  const qs = new URLSearchParams();
  if (params.plan) qs.set("plan", params.plan);
  if (params.service) qs.set("service", params.service);
  if (params.reason) qs.set("reason", params.reason);
  if (params.addons?.length) qs.set("addons", params.addons.join(","));
  const query = qs.toString();
  return `${APP_URL}/order/new${query ? `?${query}` : ""}`;
}

/** The app's account sign-up page. */
export const signUpHref = APP_LAUNCHED ? `${APP_URL}/signup` : COMING_SOON_HREF;

/** The app's sign-in page (header Login button). */
export const loginHref = APP_LAUNCHED ? `${APP_URL}/login` : COMING_SOON_HREF;
