import { DocPage, H2, P, C, Callout, Endpoint, Params } from "@/app/docs/_components/Prose";
import { CodeBlock, CodeTabs } from "@/app/docs/_components/Code";
import {
  tabs,
  json,
  SAMPLE_CREATE_ORDER_BODY,
  SAMPLE_CREATE_ORDER_RESPONSE,
  SAMPLE_ORDER_IN_PROGRESS,
  SAMPLE_ORDER_RELEASED,
} from "../samples";

export const metadata = { title: "Orders" };

export default function Orders() {
  return (
    <DocPage
      path="/docs/orders"
      title="Orders"
      lede="An order screens one subject with one package plus optional add-ons. Create orders directly, or let invitations create them for you."
      toc={["The order object", "Create an order", "List orders", "Retrieve an order"]}
    >
      <H2>The order object</H2>
      <Params
        title="Field"
        rows={[
          { name: "id", type: "string", desc: "Unique order id. Use it in every other call." },
          { name: "code", type: "string", desc: "Human-friendly reference, e.g. BGC-2026-1042. Shown on the report." },
          { name: "status", type: "enum", desc: <>PENDING · IN_PROGRESS · IN_REVIEW · COMPLETED · FLAGGED · CANCELLED. See <a className="text-[#01463A] underline" href="/docs/concepts">lifecycle</a>.</> },
          { name: "dispatchState", type: "enum", desc: "AWAITING_APPROVAL · APPROVED · DISPATCHED · HELD · REJECTED · FAILED" },
          { name: "reason", type: "enum", desc: "EMPLOYMENT · TENANT · PERSONAL · OTHER" },
          { name: "subjectName / subjectEmail / subjectPhone", type: "string", desc: "Who is being screened." },
          { name: "subjectSsnLast4", type: "string | null", desc: "Last four digits only. The full SSN is never returned." },
          { name: "package", type: "object", desc: "{ id, key, name }" },
          { name: "addOns", type: "array", desc: "[{ type, price }] — price in cents." },
          { name: "checks", type: "array", desc: "[{ id, category, label, providerStatus, providerSubstatus, completedAt }] — one per search." },
          { name: "eta", type: "datetime | null", desc: "Estimated completion." },
          { name: "released / releasedAt", type: "boolean / datetime", desc: "True once Atlas has reviewed and released the report." },
          { name: "reportUrl", type: "string | null", desc: "Where to download the PDF. Null until released." },
          { name: "createdAt / updatedAt", type: "datetime", desc: "ISO 8601, UTC." },
        ]}
      />
      <CodeBlock title="Order · in progress" lang="json" code={json(SAMPLE_ORDER_IN_PROGRESS)} />

      <H2>Create an order</H2>
      <Endpoint method="POST" path="/orders" scope="orders:create" />
      <P>
        Creates an order for a subject whose signed FCRA authorization <b>you</b> already hold. The order starts in{" "}
        <C>PENDING</C> / <C>AWAITING_APPROVAL</C> and is billed to your monthly statement.
      </P>
      <Callout kind="warning" title="Consent certification is mandatory">
        <C>consentCertified: true</C> is your legal attestation that the subject received the FCRA disclosure and signed an authorization outside Atlas. If you don&apos;t collect consent yourself, use <a className="underline" href="/docs/invitations">invitations</a>.
      </Callout>
      <Params
        title="Body"
        rows={[
          { name: "consentCertified", type: "boolean", required: true, desc: "Must be true." },
          { name: "subjectName", type: "string", required: true, desc: "Full legal name." },
          { name: "subjectDob", type: "date", required: true, desc: "YYYY-MM-DD. Must be a real past date." },
          { name: "packageKey", type: "enum", required: true, desc: <>STARTER · STANDARD · PREMIUM. (TENANT is available through invitations.)</> },
          { name: "consent", type: "object", required: true, desc: "{ fcraDisclosure, backgroundCheckAuth, privacyPolicy, electronicConsent } — all true." },
          { name: "subjectSsn", type: "string", desc: "Exactly 9 digits (dashes allowed). Strongly improves match accuracy." },
          { name: "subjectEmail", type: "string", desc: "Valid email." },
          { name: "subjectPhone", type: "string", desc: "10–15 digits, any formatting." },
          { name: "reason", type: "enum", desc: "Defaults to EMPLOYMENT." },
          { name: "currentAddress / previousAddress", type: "object", desc: "{ street, city, state, zipCode } — targets county searches." },
          { name: "licenseNumber / licenseState", type: "string", desc: "Required for Motor Vehicle Records." },
          { name: "addons", type: "string[]", desc: <>Add-on slugs, see <a className="text-[#01463A] underline" href="/docs/packages">Packages &amp; add-ons</a>. Add-ons already in the package are never billed twice.</> },
          { name: "verificationInputs", type: "object", desc: "Extra inputs for verification add-ons (employer, school, license), keyed by check." },
        ]}
      />
      <CodeTabs tabs={tabs("POST", "/orders", SAMPLE_CREATE_ORDER_BODY)} />
      <CodeBlock title="Response · 201" lang="json" code={json(SAMPLE_CREATE_ORDER_RESPONSE)} />

      <H2>List orders</H2>
      <Endpoint method="GET" path="/orders" scope="orders:read" />
      <P>Returns your 200 most recent orders, newest first.</P>
      <CodeTabs tabs={tabs("GET", "/orders")} />
      <CodeBlock title="Response · 200" lang="json" code={json({ orders: [SAMPLE_ORDER_RELEASED] })} />

      <H2>Retrieve an order</H2>
      <Endpoint method="GET" path="/orders/{id}" scope="orders:read" />
      <P>Returns <C>404</C> for an id that doesn&apos;t belong to your business.</P>
      <CodeTabs tabs={tabs("GET", "/orders/{id}")} />
      <CodeBlock title="Response · 200 (released)" lang="json" code={json({ order: SAMPLE_ORDER_RELEASED })} />
    </DocPage>
  );
}
