import { DocPage, H2, P, C, UL, Callout, Endpoint, Table } from "@/app/docs/_components/Prose";
import { CodeBlock, CodeTabs } from "@/app/docs/_components/Code";
import { tabs, json, SAMPLE_WEBHOOK_EVENT } from "../samples";

export const metadata = { title: "Webhooks" };

const NODE_VERIFY = `import crypto from "node:crypto";
import express from "express";

const app = express();

// Use the RAW body — the signature covers the exact bytes Atlas sent.
app.post("/webhooks/atlas", express.raw({ type: "application/json" }), (req, res) => {
  const raw = req.body.toString("utf8");
  const signature = req.get("x-atlas-signature") ?? "";
  const expected = crypto
    .createHmac("sha256", process.env.ATLAS_WEBHOOK_SECRET)
    .update(raw, "utf8")
    .digest("hex");

  const ok =
    signature.length === expected.length &&
    crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected));
  if (!ok) return res.status(401).end();

  const event = JSON.parse(raw);
  // Reject replays older than 5 minutes.
  if (Math.abs(Date.now() - Date.parse(event.timestamp)) > 5 * 60_000) return res.status(400).end();
  // De-duplicate on event.id (retries reuse it), then handle:
  if (event.event === "report.ready") queueReportDownload(event.payload.orderId);

  res.status(200).end(); // respond fast; do slow work in a queue
});`;

const PY_VERIFY = `import hashlib, hmac, json, os, time
from datetime import datetime
from flask import Flask, request, abort

app = Flask(__name__)

@app.post("/webhooks/atlas")
def atlas_webhook():
    raw = request.get_data()  # raw bytes
    expected = hmac.new(os.environ["ATLAS_WEBHOOK_SECRET"].encode(), raw, hashlib.sha256).hexdigest()
    if not hmac.compare_digest(request.headers.get("x-atlas-signature", ""), expected):
        abort(401)
    event = json.loads(raw)
    sent = datetime.fromisoformat(event["timestamp"].replace("Z", "+00:00")).timestamp()
    if abs(time.time() - sent) > 300:
        abort(400)
    if event["event"] == "report.ready":
        queue_report_download(event["payload"]["orderId"])
    return "", 200`;

export default function Webhooks() {
  return (
    <DocPage
      path="/docs/webhooks"
      title="Webhooks"
      lede="Atlas POSTs a signed JSON event to your HTTPS endpoint when a report is released — no polling needed."
      toc={["Events", "Event payload", "Verify signatures", "Delivery & retries", "Manage endpoints"]}
    >
      <H2>Events</H2>
      <Table
        head={["Event", "Fires when"]}
        rows={[
          [<C key="1">order.completed</C>, "Every check finished and Atlas released the reviewed report"],
          [<C key="2">report.ready</C>, "The released report can be downloaded from payload.reportUrl"],
          [<C key="3">test.ping</C>, "You call POST /webhooks/test"],
        ]}
      />
      <P>Both production events fire exactly once per order, at release — never on unreviewed results.</P>

      <H2>Event payload</H2>
      <CodeBlock title="POST to your endpoint" lang="json" code={json(SAMPLE_WEBHOOK_EVENT)} />
      <Table
        head={["Header", "Value"]}
        rows={[
          [<C key="1">x-atlas-signature</C>, "Hex HMAC-SHA256 of the raw body, keyed with your endpoint secret"],
          [<C key="2">x-atlas-event</C>, "The event name"],
          [<C key="3">x-atlas-timestamp</C>, "The body's timestamp, as Unix seconds"],
          [<C key="4">x-atlas-delivery</C>, "The body's id"],
        ]}
      />

      <H2>Verify signatures</H2>
      <UL>
        <li>Compute HMAC-SHA256 over the <b>exact raw bytes</b> — not re-serialized JSON.</li>
        <li>Compare in constant time.</li>
        <li>Reject events whose <C>timestamp</C> is more than 5 minutes old.</li>
        <li>Ignore an <C>id</C> you have already processed.</li>
      </UL>
      <CodeTabs tabs={[{ label: "Node.js (Express)", code: NODE_VERIFY }, { label: "Python (Flask)", code: PY_VERIFY }]} />

      <H2>Delivery &amp; retries</H2>
      <UL>
        <li>Your endpoint must use <b>HTTPS</b> and answer within <b>10 seconds</b>.</li>
        <li>Any <C>2xx</C> is success. Otherwise Atlas retries up to 3 attempts in total, backing off 1s, then 5s.</li>
        <li>Retries resend the identical body (same <C>id</C> and <C>timestamp</C>).</li>
      </UL>
      <Callout kind="tip">Webhooks are a signal, not the source of truth — on receipt, fetch <C>GET /orders/&#123;id&#125;</C> for the current state.</Callout>

      <H2>Manage endpoints</H2>
      <Endpoint method="POST" path="/webhooks" scope="webhooks:manage" />
      <P>The response includes a <C>secret</C> — shown once. Store it as <C>ATLAS_WEBHOOK_SECRET</C>.</P>
      <CodeTabs tabs={tabs("POST", "/webhooks", { url: "https://yourapp.com/webhooks/atlas", events: ["report.ready", "order.completed"] })} />
      <CodeBlock
        title="Response · 201"
        lang="json"
        code={json({
          endpoint: { id: "cm3wh01atl4", url: "https://yourapp.com/webhooks/atlas", events: ["report.ready", "order.completed"], active: true, createdAt: "2026-11-04T14:00:00.000Z" },
          secret: "whsec_9c1d…",
        })}
      />
      <Endpoint method="GET" path="/webhooks" scope="webhooks:manage" />
      <Endpoint method="DELETE" path="/webhooks/{id}" scope="webhooks:manage" />
      <Endpoint method="POST" path="/webhooks/test" scope="webhooks:manage" />
      <CodeBlock title="POST /webhooks/test · 200" lang="json" code={json({ delivered: 1, failed: 0, attempts: [{ endpointId: "cm3wh01atl4", ok: true }] })} />
    </DocPage>
  );
}
