import Link from "next/link";
import { DocPage, H2, P, C, UL, Callout, Table } from "@/app/docs/_components/Prose";
import { CodeBlock } from "@/app/docs/_components/Code";
import { API_BASE } from "./nav";

export const metadata = { title: "Introduction" };

const CARDS = [
  { href: "/docs/quickstart", title: "Quickstart", body: "Make your first API call and invite your first candidate." },
  { href: "/docs/orders", title: "API reference", body: "Every endpoint, field, status and error, with live-shaped samples." },
  { href: "/docs/ui-kit", title: "Front-end UI kit", body: "Drop-in order form, status tracker and report viewer you can copy." },
  { href: "/docs/white-label", title: "White-label", body: "Offer Atlas screening under your own brand to your own customers." },
];

export default function DocsHome() {
  return (
    <DocPage
      path="/docs"
      title="Atlas Screening API"
      lede="Order background checks, invite candidates to authorize their own screening, track the status of every check and download the finished, reviewed report — all from your own product."
      toc={["What you can build", "Base URL", "Services", "Design principles"]}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {CARDS.map((c) => (
          <Link key={c.href} href={c.href} className="rounded-lg border border-[#D7E0DB] p-4 transition-colors hover:border-[#01463A] hover:bg-[#F5F8F6]">
            <p className="font-semibold text-[#0F2A24]">{c.title} →</p>
            <p className="mt-1 text-sm text-[#5B6B66]">{c.body}</p>
          </Link>
        ))}
      </div>

      <H2>What you can build</H2>
      <UL>
        <li><b>Applicant tracking / HR systems</b> — add a “Run background check” button to a candidate profile.</li>
        <li><b>Property-management software</b> — screen tenants with criminal, credit and eviction history in one call.</li>
        <li><b>Staffing marketplaces</b> — invite hundreds of workers at once and get a webhook when each report is ready.</li>
        <li><b>White-label resellers</b> — sell screening to your own customers under your brand, fulfilled end-to-end by Atlas.</li>
      </UL>

      <H2>Base URL</H2>
      <P>All endpoints are served over HTTPS and return JSON (reports return PDF).</P>
      <CodeBlock code={API_BASE} title="Base URL" />

      <H2>Services</H2>
      <P>
        Every check is performed by Atlas Screening, a Consumer Reporting Agency, in accordance with the FCRA and
        applicable state laws. Results are reviewed by Atlas staff before a report is released to you. Atlas provides
        reports; your organization makes its own decisions.
      </P>
      <Table
        head={["Service", "What it covers"]}
        rows={[
          ["National Criminal Search", "Nationwide criminal records database search"],
          ["County & Federal Criminal", "Court-level searches in the subject's counties and federal districts"],
          ["SSN Trace", "Confirms the SSN and surfaces address history used to target searches"],
          ["Sex Offender Registry", "National and state registries"],
          ["Identity / Document Verification", "Government ID + live selfie match"],
          ["Global Watchlist (OFAC / PEP / sanctions)", "International sanctions and politically exposed persons lists"],
          ["Credit Check", "Employment- or tenant-purpose credit report (several states restrict credit checks for employment)"],
          ["Eviction / Civil", "Civil court and eviction history"],
          ["Employment & Education Verification", "Confirms employers, dates, titles, degrees"],
          ["Motor Vehicle Records", "Driving record by license state"],
        ]}
      />

      <H2>Design principles</H2>
      <UL>
        <li><b>Reviewed before released.</b> Raw results are never exposed. Until Atlas releases a report, checks read <C>IN_PROGRESS</C> or <C>IN_REVIEW</C>.</li>
        <li><b>Least data out.</b> Responses use an explicit allow-list: an SSN is only ever returned as its last four digits.</li>
        <li><b>Scoped keys.</b> Each API key carries only the scopes it needs and belongs to exactly one business account.</li>
        <li><b>Signed webhooks.</b> Every event is HMAC-SHA256 signed so you can trust it came from Atlas.</li>
      </UL>
      <Callout kind="tip" title="Need access?">
        API keys are issued to approved business accounts. Create one in your Atlas business dashboard under{" "}
        <b>Developers → API keys</b>, or email <a className="underline" href="mailto:support@atlasscreening.com">support@atlasscreening.com</a>.
      </Callout>
    </DocPage>
  );
}
