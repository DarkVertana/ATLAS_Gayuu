import { DocPage, H2, P, C, UL, Callout, Table } from "../_components/Prose";

export const metadata = { title: "White-label & partners" };

export default function WhiteLabel() {
  return (
    <DocPage
      path="/docs/white-label"
      title="White-label & partners"
      lede="Offer background screening inside your own product, under your own brand. Atlas remains the consumer reporting agency that prepares every report, so compliance obligations stay clear."
      toc={["Partner models", "What you can brand", "What stays Atlas", "Reselling to your own customers", "Launch checklist"]}
    >
      <H2>Partner models</H2>
      <Table
        head={["Model", "Best for", "How it works"]}
        rows={[
          ["Embedded", "HR / ATS / property software", "Your users click a button in your product; your backend calls the Atlas API with one business key."],
          ["Reseller", "Agencies and platforms with many end clients", "Each end client gets its own Atlas business account and key, so permissible purpose and billing stay per client."],
          ["Referral", "Consultants, marketplaces", "Send clients to Atlas directly; no integration required."],
        ]}
      />

      <H2>What you can brand</H2>
      <UL>
        <li>Every screen in your product: order forms, status trackers, dashboards — use the <a className="text-[#01463A] underline" href="/docs/ui-kit">UI kit</a> as a starting point.</li>
        <li>Your own notifications to your users (driven by Atlas webhooks).</li>
        <li>Package names and pricing you show your customers.</li>
      </UL>

      <H2>What stays Atlas</H2>
      <P>These are legal requirements for a consumer reporting agency and cannot be rebranded:</P>
      <UL>
        <li>The consumer report itself, which identifies Atlas Screening as the CRA.</li>
        <li>The FCRA disclosure, authorization and Summary of Consumer Rights shown to candidates in invitations.</li>
        <li>The dispute path: consumers contact <a className="text-[#01463A] underline" href="mailto:compliance@atlasscreening.com">compliance@atlasscreening.com</a>.</li>
      </UL>
      <Callout kind="note">Keeping the CRA identity visible protects you: consumers know who prepared the report and where to dispute it, as the FCRA requires.</Callout>

      <H2>Reselling to your own customers</H2>
      <UL>
        <li>Each end user of reports must have a <b>permissible purpose</b> and complete Atlas client credentialing — Atlas does not allow one account to order on behalf of unrelated companies.</li>
        <li>Create one Atlas business account and API key per end client; store the key against that client in your system.</li>
        <li>Your customers make their own decisions using the report — Atlas does not make hiring or leasing decisions — and must follow the <a className="text-[#01463A] underline" href="/docs/compliance">adverse-action process</a>.</li>
        <li>Pricing to your customers is yours to set; Atlas bills each business account on its monthly statement.</li>
      </UL>

      <H2>Launch checklist</H2>
      <UL>
        <li>Partner agreement signed with Atlas.</li>
        <li>Each ordering client credentialed and approved.</li>
        <li>API keys stored server-side, one per client, minimum scopes.</li>
        <li>Webhook endpoint verified with <C>POST /webhooks/test</C>.</li>
        <li>Report access in your product limited to authorized users.</li>
        <li>Your customer-facing copy reviewed: no claims of instant or guaranteed-accurate results.</li>
      </UL>
      <Callout kind="tip" title="Talk to us">
        Partnership questions: <a className="underline" href="mailto:support@atlasscreening.com">support@atlasscreening.com</a>.
      </Callout>
    </DocPage>
  );
}
