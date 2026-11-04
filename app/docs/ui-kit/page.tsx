import { DocPage, H2, H3, P, C, UL, Callout } from "../_components/Prose";
import { CodeBlock } from "../_components/Code";
import { SAMPLE_ORDER_IN_PROGRESS, SAMPLE_ORDER_RELEASED } from "../samples";

export const metadata = { title: "Front-end UI kit" };

const PROXY = `// app/api/screening/[...path]/route.ts — YOUR backend (Next.js example)
// The browser calls /api/screening/*; only your server holds the Atlas key.
const ATLAS = "https://app.atlasscreening.com/api/v1/business";

async function forward(req: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params;
  // 1. Authenticate YOUR user here and check they may see this data.
  const res = await fetch(\`\${ATLAS}/\${path.join("/")}\`, {
    method: req.method,
    headers: {
      Authorization: \`Bearer \${process.env.ATLAS_API_KEY}\`,
      "Content-Type": "application/json",
    },
    body: req.method === "GET" ? undefined : await req.text(),
  });
  return new Response(res.body, {
    status: res.status,
    headers: { "Content-Type": res.headers.get("Content-Type") ?? "application/json" },
  });
}
export { forward as GET, forward as POST };`;

const INVITE_FORM = `"use client";
import { useState } from "react";

export function InviteCandidate({ packages }: { packages: { key: string; name: string }[] }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("sending");
    const res = await fetch("/api/screening/invitations", {
      method: "POST",
      body: JSON.stringify({
        packageKey: f.get("packageKey"),
        reason: "EMPLOYMENT",
        candidates: [{ name: f.get("name"), email: f.get("email") }],
      }),
    });
    const data = await res.json();
    if (!res.ok || data.errors?.length) {
      setState("error");
      setMessage(data.error ?? data.errors[0].error);
      return;
    }
    setState("sent");
  }

  if (state === "sent") return <p role="status">Invitation sent. We'll email the candidate to authorize the check.</p>;
  return (
    <form onSubmit={submit}>
      <label>Candidate name <input name="name" required /></label>
      <label>Candidate email <input name="email" type="email" required /></label>
      <label>Package
        <select name="packageKey">
          {packages.map((p) => <option key={p.key} value={p.key}>{p.name}</option>)}
        </select>
      </label>
      {state === "error" && <p role="alert">{message}</p>}
      <button disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send invitation"}</button>
    </form>
  );
}`;

const TRACKER = `type Check = { id: string; label: string; providerStatus: string | null; providerSubstatus: string | null };

const LABEL: Record<string, string> = {
  IN_PROGRESS: "In progress",
  IN_REVIEW: "In review",
  COMPLETE: "Complete",
};

export function StatusTracker({ order }: { order: { id: string; code: string; released: boolean; checks: Check[] } }) {
  return (
    <section aria-label={\`Screening \${order.code}\`}>
      <h3>{order.released ? "Report ready" : "Screening in progress"}</h3>
      <ul>
        {order.checks.map((c) => (
          <li key={c.id}>
            <span>{c.label}</span>
            <span>{LABEL[c.providerStatus ?? ""] ?? "Pending"}</span>
          </li>
        ))}
      </ul>
      {order.released && <a href={\`/api/screening/orders/\${order.id}/report\`}>Download report (PDF)</a>}
    </section>
  );
}`;

const pill = (s: string | null) =>
  s === "COMPLETE"
    ? "bg-[#E7F0ED] text-[#0E7C5A]"
    : s === "IN_REVIEW"
      ? "bg-[#EAF1F7] text-[#2C5F8A]"
      : "bg-[#F6EFDD] text-[#7A5410]";
const word = (s: string | null) => (s === "COMPLETE" ? "Complete" : s === "IN_REVIEW" ? "In review" : "In progress");

type PreviewOrder = {
  code: string;
  released: boolean;
  package: { name: string };
  checks: { id: string; label: string; providerStatus: string | null }[];
};

function TrackerPreview({ order }: { order: PreviewOrder }) {
  return (
    <div className="rounded-lg border border-[#D7E0DB] bg-white p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-[#5B6B66]">{order.code} · {order.package.name}</p>
          <p className="font-semibold text-[#0F2A24]">{order.released ? "Report ready" : "Screening in progress"}</p>
        </div>
        <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${order.released ? "bg-[#E7F0ED] text-[#0E7C5A]" : "bg-[#EAF1F7] text-[#2C5F8A]"}`}>
          {order.released ? "Released" : "In progress"}
        </span>
      </div>
      <ul className="mt-4 divide-y divide-[#EAEFEC]">
        {order.checks.map((c) => (
          <li key={c.id} className="flex items-center justify-between py-2.5 text-sm">
            <span className="text-[#0F2A24]">{c.label}</span>
            <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${pill(c.providerStatus)}`}>{word(c.providerStatus)}</span>
          </li>
        ))}
      </ul>
      {order.released && (
        <a href="/docs/sample-report.pdf" className="mt-4 inline-flex rounded-lg bg-[#01463A] px-4 py-2 text-sm font-semibold text-white hover:bg-[#013329]">
          Download report (PDF)
        </a>
      )}
    </div>
  );
}

function InvitePreview() {
  return (
    <div className="rounded-lg border border-[#D7E0DB] bg-white p-5">
      <p className="font-semibold text-[#0F2A24]">Run a background check</p>
      <p className="mt-0.5 text-sm text-[#5B6B66]">We&apos;ll email the candidate to review their rights and authorize the check.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {["Candidate name", "Candidate email"].map((l) => (
          <label key={l} className="text-xs font-medium text-[#3C4C47]">
            {l}
            <div className="mt-1 h-9 rounded-md border border-[#C4D1CA] bg-[#FCFDFC]" />
          </label>
        ))}
        <label className="text-xs font-medium text-[#3C4C47] sm:col-span-2">
          Package
          <div className="mt-1 flex h-9 items-center rounded-md border border-[#C4D1CA] bg-[#FCFDFC] px-3 text-sm text-[#0F2A24]">Standard</div>
        </label>
      </div>
      <span className="mt-4 inline-flex rounded-lg bg-[#01463A] px-4 py-2 text-sm font-semibold text-white">Send invitation</span>
    </div>
  );
}

export default function UiKit() {
  return (
    <DocPage
      path="/docs/ui-kit"
      title="Front-end UI kit"
      lede="Copy-paste React components for the three screens every integration needs: start a screening, track it, and open the report. Style them with your own design system."
      toc={["Architecture", "1. Server proxy", "2. Invite form", "3. Status tracker", "Accessibility checklist"]}
    >
      <H2>Architecture</H2>
      <div className="my-5 grid items-center gap-2 text-center text-sm sm:grid-cols-[1fr_auto_1fr_auto_1fr]">
        {[["Your front end", "Browser / mobile app"], ["Your backend", "Holds ATLAS_API_KEY"], ["Atlas API", "app.atlasscreening.com"]].map(([t, d], i) => (
          <div key={t} className="contents">
            {i > 0 && <span className="text-[#B7C5BF]" aria-hidden>→</span>}
            <div className="rounded-lg border border-[#D7E0DB] bg-[#FCFDFC] px-4 py-3">
              <p className="font-semibold text-[#0F2A24]">{t}</p>
              <p className="text-xs text-[#5B6B66]">{d}</p>
            </div>
          </div>
        ))}
      </div>
      <Callout kind="warning">The API key never reaches the browser. Components call your backend; your backend calls Atlas after checking your own user&apos;s permissions.</Callout>

      <H2>1. Server proxy</H2>
      <CodeBlock title="app/api/screening/[...path]/route.ts" lang="ts" code={PROXY} />

      <H2>2. Invite form</H2>
      <H3>Preview</H3>
      <InvitePreview />
      <CodeBlock title="InviteCandidate.tsx" lang="tsx" code={INVITE_FORM} />

      <H2>3. Status tracker</H2>
      <H3>Preview — in progress, then released</H3>
      <div className="grid gap-4 lg:grid-cols-2">
        <TrackerPreview order={SAMPLE_ORDER_IN_PROGRESS} />
        <TrackerPreview order={SAMPLE_ORDER_RELEASED} />
      </div>
      <P>Feed it <C>GET /orders/&#123;id&#125;</C>. Refresh when your <C>report.ready</C> webhook fires instead of polling.</P>
      <CodeBlock title="StatusTracker.tsx" lang="tsx" code={TRACKER} />

      <H2>Accessibility checklist</H2>
      <UL>
        <li>Every input has a visible label; errors use <C>role=&quot;alert&quot;</C>, confirmations <C>role=&quot;status&quot;</C>.</li>
        <li>Status is conveyed by text, not colour alone.</li>
        <li>Disable the submit button while sending to prevent duplicate invitations.</li>
        <li>Only show report links to users your system has authorized to view consumer reports.</li>
      </UL>
    </DocPage>
  );
}
