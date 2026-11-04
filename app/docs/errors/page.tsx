import { DocPage, H2, P, C, UL, Table } from "@/app/docs/_components/Prose";
import { CodeBlock } from "@/app/docs/_components/Code";

export const metadata = { title: "Errors & rate limits" };

export default function Errors() {
  return (
    <DocPage
      path="/docs/errors"
      title="Errors & rate limits"
      lede="Errors use standard HTTP status codes and a JSON body with a human-readable error message."
      toc={["Error format", "Status codes", "Rate limits", "Retry guidance"]}
    >
      <H2>Error format</H2>
      <CodeBlock title="Response · 400" lang="json" code={`{\n  "error": "A valid date of birth is required for background checks"\n}`} />

      <H2>Status codes</H2>
      <Table
        head={["Code", "Meaning", "Typical cause"]}
        rows={[
          [<C key="1">400</C>, "Bad request", "Missing/invalid field, consentCertified not true, unknown package"],
          [<C key="2">401</C>, "Unauthorized", "Missing, invalid, revoked or expired key"],
          [<C key="3">403</C>, "Forbidden", "Key lacks the scope, account not approved, or manual ordering not enabled"],
          [<C key="4">404</C>, "Not found", "The id doesn't exist or belongs to another business"],
          [<C key="5">409</C>, "Conflict", "Report requested before release"],
          [<C key="6">429</C>, "Too many requests", "Rate limit exceeded — see Retry-After"],
          [<C key="7">5xx</C>, "Server error", "Temporary problem on our side — retry with backoff"],
        ]}
      />

      <H2>Rate limits</H2>
      <P>Each API key may make <b>60 requests per minute</b>. Over the limit, Atlas returns <C>429</C> with <C>Retry-After: 60</C>.</P>

      <H2>Retry guidance</H2>
      <UL>
        <li>Retry <C>429</C> and <C>5xx</C> with exponential backoff and jitter.</li>
        <li>Don&apos;t retry <C>400</C>, <C>401</C>, <C>403</C> or <C>404</C> — fix the request.</li>
        <li><C>POST /orders</C> is not idempotent: before retrying a create that timed out, list orders to check it wasn&apos;t created.</li>
        <li>Prefer webhooks over polling; if you must poll, once every few minutes per order is plenty.</li>
      </UL>
    </DocPage>
  );
}
