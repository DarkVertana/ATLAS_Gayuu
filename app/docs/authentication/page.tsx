import { DocPage, H2, P, C, UL, Callout, Table } from "@/app/docs/_components/Prose";
import { CodeBlock } from "@/app/docs/_components/Code";

export const metadata = { title: "Authentication" };

export default function Authentication() {
  return (
    <DocPage
      path="/docs/authentication"
      title="Authentication"
      lede="Every request is authenticated with a secret API key sent as a Bearer token. Keys are scoped and belong to exactly one business account."
      toc={["Sending your key", "Scopes", "Account requirements", "Key security"]}
    >
      <H2>Sending your key</H2>
      <CodeBlock lang="http" title="Header" code={`Authorization: Bearer atlas_sk_3f9a…`} />
      <P>
        Atlas stores only a SHA-256 hash of your key, so a lost key cannot be recovered — revoke it and create a new
        one. Requests without a valid key return <C>401</C>.
      </P>

      <H2>Scopes</H2>
      <Table
        head={["Scope", "Allows"]}
        rows={[
          [<C key="a">orders:create</C>, "Create orders directly (POST /orders)"],
          [<C key="b">orders:read</C>, "List and read your orders"],
          [<C key="c">reports:read</C>, "Download released report PDFs"],
          [<C key="d">invitations:create</C>, "Send candidate invitations"],
          [<C key="e">webhooks:manage</C>, "Create, list, delete and test webhook endpoints"],
        ]}
      />
      <P><C>GET /packages</C> needs a valid key but no particular scope. A call outside a key&apos;s scopes returns <C>403</C>.</P>

      <H2>Account requirements</H2>
      <UL>
        <li><C>orders:create</C> and <C>invitations:create</C> require your business account to be <b>approved</b> by Atlas credentialing.</li>
        <li>Direct orders additionally require <b>manual ordering</b> to be enabled for your account. If it isn&apos;t, use invitations.</li>
        <li>A key stops working if the team member who created it is no longer an active owner or admin of the business.</li>
        <li>Read scopes work for any account status, so existing orders and reports stay retrievable.</li>
      </UL>

      <H2>Key security</H2>
      <Callout kind="warning" title="Server-side only">
        Never embed a key in front-end code. Your browser or mobile app should call <b>your</b> backend, which calls Atlas.
        The <a className="underline" href="/docs/ui-kit">UI kit</a> follows this pattern.
      </Callout>
      <UL>
        <li>Create one key per integration and environment so you can revoke one without breaking others.</li>
        <li>Give each key the fewest scopes it needs.</li>
        <li>Rotate keys periodically and whenever someone with access leaves.</li>
      </UL>
    </DocPage>
  );
}
