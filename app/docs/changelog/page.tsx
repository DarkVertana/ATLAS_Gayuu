import { DocPage, H2, UL, C } from "../_components/Prose";

export const metadata = { title: "Changelog" };

export default function Changelog() {
  return (
    <DocPage path="/docs/changelog" title="Changelog" lede="Changes to the Atlas Screening API v1. Additive changes ship without notice; breaking changes get a new version." toc={["v1"]}>
      <H2>v1</H2>
      <UL>
        <li><b>2026-11</b> — Public developer documentation published.</li>
        <li>Endpoints: <C>/orders</C>, <C>/orders/&#123;id&#125;</C>, <C>/orders/&#123;id&#125;/report</C>, <C>/invitations</C>, <C>/packages</C>, <C>/webhooks</C>.</li>
        <li>Webhook events <C>order.completed</C> and <C>report.ready</C>, HMAC-SHA256 signed.</li>
      </UL>
    </DocPage>
  );
}
