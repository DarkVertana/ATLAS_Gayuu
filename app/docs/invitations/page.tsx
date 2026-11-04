import { DocPage, H2, P, C, UL, Endpoint, Params, Table } from "@/app/docs/_components/Prose";
import { CodeBlock, CodeTabs } from "@/app/docs/_components/Code";
import { tabs, json, SAMPLE_INVITE_BODY, SAMPLE_INVITE_RESPONSE } from "../samples";

export const metadata = { title: "Invitations" };

export default function Invitations() {
  return (
    <DocPage
      path="/docs/invitations"
      title="Invitations"
      lede="Invite candidates by email. Atlas collects their details, delivers the FCRA disclosure, captures their e-signature and starts the screening — no consent handling on your side."
      toc={["Send invitations", "Invitation status", "What the candidate sees"]}
    >
      <H2>Send invitations</H2>
      <Endpoint method="POST" path="/invitations" scope="invitations:create" />
      <P>Send up to <b>200</b> candidates per request. Each candidate succeeds or fails independently.</P>
      <Params
        title="Body"
        rows={[
          { name: "candidates", type: "array", required: true, desc: "[{ email, name?, phone? }] — 1 to 200 entries." },
          { name: "packageKey", type: "enum", required: true, desc: "STARTER · STANDARD · PREMIUM · TENANT" },
          { name: "reason", type: "enum", desc: "EMPLOYMENT · TENANT · PERSONAL · OTHER" },
          { name: "addOnTypes", type: "string[]", desc: "Add-on slugs (see Packages & add-ons)." },
          { name: "workLocation", type: "object", desc: "{ country, state, city } — where the job is; drives location-specific disclosures." },
        ]}
      />
      <CodeTabs tabs={tabs("POST", "/invitations", SAMPLE_INVITE_BODY)} />
      <CodeBlock title="Response · 201" lang="json" code={json(SAMPLE_INVITE_RESPONSE)} />
      <P>Check <C>errors[]</C> on every response — a 201 can contain partial failures (for example a malformed email).</P>

      <H2>Invitation status</H2>
      <Table
        head={["status", "Meaning"]}
        rows={[
          [<C key="1">PENDING</C>, "Created, queued to send"],
          [<C key="2">SENT</C>, "Emailed; waiting for the candidate"],
          [<C key="3">COMPLETED</C>, "Candidate signed — an order now exists"],
          [<C key="4">EXPIRED</C>, "Not completed before expiresAt"],
          [<C key="5">CANCELLED</C>, "Cancelled by your team"],
        ]}
      />

      <H2>What the candidate sees</H2>
      <UL>
        <li>An email from Atlas Screening naming your company and the screening requested.</li>
        <li>A secure page to enter their details, read the FCRA Summary of Rights and disclosures, and e-sign.</li>
        <li>For packages with identity verification, a guided ID-and-selfie step on their phone.</li>
        <li>A confirmation, and later access to their own copy of the report.</li>
      </UL>
    </DocPage>
  );
}
