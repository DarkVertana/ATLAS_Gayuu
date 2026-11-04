/**
 * Sample payloads for the public docs. Shapes mirror the real response
 * allow-list in app/api/v1/business/orders/order-shape.ts (toApiOrder) —
 * update both together. All people and companies are fictitious.
 */
import { API_BASE } from "./nav";

const j = (v: unknown) => JSON.stringify(v, null, 2);

export const SAMPLE_ORDER_IN_PROGRESS = {
  id: "cm3k9x2fa0001atl4s8e2b7qd",
  code: "BGC-2026-1042",
  status: "IN_PROGRESS",
  dispatchState: "DISPATCHED",
  reason: "EMPLOYMENT",
  subjectName: "Jane Marie Doe",
  subjectEmail: "jane.doe@example.com",
  subjectPhone: "+15550101234",
  eta: "2026-11-06T17:00:00.000Z",
  createdAt: "2026-11-04T14:02:11.000Z",
  updatedAt: "2026-11-04T14:09:47.000Z",
  package: { id: "cm1pkgstd0000atl4", key: "STANDARD", name: "Standard" },
  addOns: [{ type: "EMPLOYMENT_VERIFICATION", price: 1999 }],
  checks: [
    { id: "chk_01", category: "NATCRIM", label: "National Criminal", providerStatus: "IN_REVIEW", providerSubstatus: null, completedAt: null },
    { id: "chk_02", category: "SSN_TRACE", label: "SSN Trace", providerStatus: "IN_PROGRESS", providerSubstatus: null, completedAt: null },
    { id: "chk_03", category: "SEX_OFFENDER", label: "Sex Offender Registry", providerStatus: "IN_PROGRESS", providerSubstatus: null, completedAt: null },
    { id: "chk_04", category: "EMPLOYMENT_VERIFICATION", label: "Employment Verification", providerStatus: "IN_PROGRESS", providerSubstatus: null, completedAt: null },
  ],
  released: false,
  releasedAt: null,
  report: null,
  reportUrl: null,
  subjectSsnLast4: "6789",
};

export const SAMPLE_ORDER_RELEASED = {
  ...SAMPLE_ORDER_IN_PROGRESS,
  status: "COMPLETED",
  updatedAt: "2026-11-06T15:31:02.000Z",
  checks: [
    { id: "chk_01", category: "NATCRIM", label: "National Criminal", providerStatus: "COMPLETE", providerSubstatus: "CLEAR", completedAt: "2026-11-04T14:09:47.000Z" },
    { id: "chk_02", category: "SSN_TRACE", label: "SSN Trace", providerStatus: "COMPLETE", providerSubstatus: "CLEAR", completedAt: "2026-11-05T10:12:30.000Z" },
    { id: "chk_03", category: "SEX_OFFENDER", label: "Sex Offender Registry", providerStatus: "COMPLETE", providerSubstatus: "CLEAR", completedAt: "2026-11-04T16:40:05.000Z" },
    { id: "chk_04", category: "EMPLOYMENT_VERIFICATION", label: "Employment Verification", providerStatus: "COMPLETE", providerSubstatus: "VERIFIED_SUCCESS", completedAt: "2026-11-06T11:03:44.000Z" },
  ],
  released: true,
  releasedAt: "2026-11-06T15:31:02.000Z",
  report: { id: "cm3rpt7aa0009atl4" },
  reportUrl: "/api/v1/business/orders/cm3k9x2fa0001atl4s8e2b7qd/report",
};

export const SAMPLE_CREATE_ORDER_BODY = {
  consentCertified: true,
  subjectName: "Jane Marie Doe",
  subjectEmail: "jane.doe@example.com",
  subjectPhone: "+1 555 010 1234",
  subjectDob: "1990-05-15",
  subjectSsn: "123456789",
  packageKey: "STANDARD",
  reason: "EMPLOYMENT",
  currentAddress: { street: "1 Main St", city: "Miami", state: "FL", zipCode: "33101" },
  consent: { fcraDisclosure: true, backgroundCheckAuth: true, privacyPolicy: true, electronicConsent: true },
  addons: ["employment-verification"],
};

export const SAMPLE_CREATE_ORDER_RESPONSE = {
  order: {
    ...SAMPLE_ORDER_IN_PROGRESS,
    status: "PENDING",
    dispatchState: "AWAITING_APPROVAL",
    eta: null,
    updatedAt: "2026-11-04T14:02:11.000Z",
    checks: [],
  },
};

export const SAMPLE_INVITE_BODY = {
  packageKey: "STANDARD",
  reason: "EMPLOYMENT",
  addOnTypes: ["employment-verification"],
  workLocation: { country: "US", state: "FL", city: "Miami" },
  candidates: [
    { email: "jane.doe@example.com", name: "Jane Marie Doe", phone: "+1 555 010 1234" },
    { email: "not-an-email", name: "Typo Candidate" },
  ],
};

export const SAMPLE_INVITE_RESPONSE = {
  created: [
    { id: "cm3inv001atl4", email: "jane.doe@example.com", name: "Jane Marie Doe", code: "INV-2026-0311", status: "SENT", expiresAt: "2026-11-11T14:02:11.000Z" },
  ],
  errors: [{ email: "not-an-email", error: "Invalid email address." }],
};

export const SAMPLE_PACKAGES = {
  packages: [
    { id: "cm1pkgbas0000atl4", key: "STARTER", name: "Basic", priceCents: 2499, cadence: "per check", checks: ["National Criminal Search", "SSN Trace", "Sex Offender Registry", "Global Watchlist Search"] },
    { id: "cm1pkgstd0000atl4", key: "STANDARD", name: "Standard", priceCents: 4499, cadence: "per check", checks: ["Identity Verification", "National Criminal Search", "SSN Trace", "Sex Offender Registry", "Global Watchlist Search"] },
    { id: "cm1pkgprm0000atl4", key: "PREMIUM", name: "Premium", priceCents: 7499, cadence: "per check", checks: ["Identity Verification", "Federal Criminal Search", "National Criminal Search", "SSN Trace", "Sex Offender Registry", "Global Watchlist Search"] },
    { id: "cm1pkgten0000atl4", key: "TENANT", name: "Tenant Screening", priceCents: 4499, cadence: "per applicant", checks: ["Criminal History", "Credit Report", "Eviction History"] },
  ],
};

export const SAMPLE_WEBHOOK_EVENT = {
  id: "6f1c2b8e-4d1a-4b8e-9a51-3f2c7d9e0a14",
  event: "report.ready",
  payload: {
    orderId: "cm3k9x2fa0001atl4s8e2b7qd",
    orderCode: "BGC-2026-1042",
    status: "COMPLETED",
    releasedAt: "2026-11-06T15:31:02.000Z",
    reportUrl: "/api/v1/business/orders/cm3k9x2fa0001atl4s8e2b7qd/report",
  },
  timestamp: "2026-11-06T15:31:03.000Z",
};

export const json = j;

export const curl = (method: string, path: string, body?: unknown) =>
  [
    `curl -X ${method} ${API_BASE}${path} \\`,
    `  -H "Authorization: Bearer $ATLAS_API_KEY"${body ? " \\" : ""}`,
    ...(body ? [`  -H "Content-Type: application/json" \\`, `  -d '${j(body).replace(/\n/g, "\n  ")}'`] : []),
  ].join("\n");

export const node = (method: string, path: string, body?: unknown) =>
  [
    `const res = await fetch("${API_BASE}${path}", {`,
    `  method: "${method}",`,
    `  headers: {`,
    `    Authorization: \`Bearer \${process.env.ATLAS_API_KEY}\`,`,
    ...(body ? [`    "Content-Type": "application/json",`] : []),
    `  },`,
    ...(body ? [`  body: JSON.stringify(${j(body).replace(/\n/g, "\n  ")}),`] : []),
    `});`,
    `if (!res.ok) throw new Error((await res.json()).error);`,
    `const data = await res.json();`,
  ].join("\n");

export const python = (method: string, path: string, body?: unknown) =>
  [
    `import os, requests`,
    ``,
    `res = requests.${method.toLowerCase()}(`,
    `    "${API_BASE}${path}",`,
    `    headers={"Authorization": f"Bearer {os.environ['ATLAS_API_KEY']}"},`,
    ...(body ? [`    json=${j(body).replace(/true/g, "True").replace(/false/g, "False").replace(/null/g, "None").replace(/\n/g, "\n    ")},`] : []),
    `    timeout=30,`,
    `)`,
    `res.raise_for_status()`,
    `data = res.json()`,
  ].join("\n");

export const tabs = (method: string, path: string, body?: unknown) => [
  { label: "curl", code: curl(method, path, body) },
  { label: "Node.js", code: node(method, path, body) },
  { label: "Python", code: python(method, path, body) },
];
