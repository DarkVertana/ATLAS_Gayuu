import { DocPage, H2, P, C, Callout } from "@/app/docs/_components/Prose";
import { CodeBlock, CodeTabs } from "@/app/docs/_components/Code";
import { tabs, json, SAMPLE_PACKAGES, SAMPLE_INVITE_RESPONSE, SAMPLE_ORDER_RELEASED } from "../samples";

export const metadata = { title: "Quickstart" };

export default function Quickstart() {
  const invite = {
    packageKey: "STANDARD",
    reason: "EMPLOYMENT",
    candidates: [{ email: "jane.doe@example.com", name: "Jane Marie Doe" }],
  };
  return (
    <DocPage
      path="/docs/quickstart"
      title="Quickstart"
      lede="From API key to a finished report in four steps. The fastest path is an invitation: Atlas emails the candidate, collects their FCRA consent and signature, and runs the screening."
      toc={["1. Create an API key", "2. List packages", "3. Invite a candidate", "4. Get notified and download the report"]}
    >
      <H2>1. Create an API key</H2>
      <P>
        In your Atlas business dashboard open <b>Developers → API keys</b>, choose the scopes you need and copy the
        key. It starts with <C>atlas_sk_</C> and is shown <b>once</b>.
      </P>
      <CodeBlock lang="bash" title="Terminal" code={`export ATLAS_API_KEY="atlas_sk_..."`} />
      <Callout kind="warning">Treat the key like a password. Keep it on your server — never ship it to a browser or mobile app.</Callout>

      <H2>2. List packages</H2>
      <CodeTabs tabs={tabs("GET", "/packages")} />
      <CodeBlock title="Response · 200" lang="json" code={json({ packages: SAMPLE_PACKAGES.packages.slice(0, 2) })} />

      <H2>3. Invite a candidate</H2>
      <P>The candidate receives a branded email, reviews the disclosures, signs, and the order starts automatically.</P>
      <CodeTabs tabs={tabs("POST", "/invitations", invite)} />
      <CodeBlock title="Response · 201" lang="json" code={json({ created: SAMPLE_INVITE_RESPONSE.created, errors: [] })} />

      <H2>4. Get notified and download the report</H2>
      <P>
        Register a webhook for <C>report.ready</C> (see <a className="text-[#01463A] underline" href="/docs/webhooks">Webhooks</a>). When it
        fires, fetch the order and download the PDF:
      </P>
      <CodeTabs tabs={tabs("GET", "/orders/{id}")} />
      <CodeBlock title="Response · 200 (released)" lang="json" code={json({ order: SAMPLE_ORDER_RELEASED })} />
      <CodeBlock
        lang="bash"
        title="Download the PDF"
        code={`curl https://app.atlasscreening.com/api/v1/business/orders/{id}/report \\\n  -H "Authorization: Bearer $ATLAS_API_KEY" \\\n  -o report.pdf`}
      />
      <Callout kind="tip" title="That's it">
        You&apos;ve run a full screening. Next, read <a className="underline" href="/docs/concepts">How a screening works</a> to understand every status you&apos;ll see.
      </Callout>
    </DocPage>
  );
}
