import { DocPage, H2, P, C, Endpoint, Table } from "@/app/docs/_components/Prose";
import { CodeBlock, CodeTabs } from "@/app/docs/_components/Code";
import { tabs, json, SAMPLE_PACKAGES } from "../samples";

export const metadata = { title: "Packages & add-ons" };

export default function Packages() {
  return (
    <DocPage
      path="/docs/packages"
      title="Packages & add-ons"
      lede="A package is the base screening. Add-ons extend it with extra checks. Prices are in US cents."
      toc={["List packages", "Add-ons"]}
    >
      <H2>List packages</H2>
      <Endpoint method="GET" path="/packages" />
      <P>Returns active packages in display order. Use <C>key</C> as <C>packageKey</C> when ordering.</P>
      <CodeTabs tabs={tabs("GET", "/packages")} />
      <CodeBlock title="Response · 200" lang="json" code={json(SAMPLE_PACKAGES)} />

      <H2>Add-ons</H2>
      <P>Pass slugs in <C>addons</C> (orders) or <C>addOnTypes</C> (invitations). Unknown slugs are ignored, duplicates are removed, and add-ons the package already includes are not charged.</P>
      <Table
        head={["Slug", "Adds", "Price"]}
        rows={[
          [<C key="1">document-verification</C>, "Government ID + live selfie verification", "$9.99"],
          [<C key="2">mvr-check</C>, "Motor vehicle record (needs licenseNumber + licenseState)", "$9.99"],
          [<C key="3">employment-verification</C>, "Confirms employer, title and dates", "$19.99"],
          [<C key="4">education-verification</C>, "Confirms school, degree and dates", "$19.99"],
          [<C key="5">credit-check</C>, "Employment-purpose credit report", "$19.99"],
          [<C key="6">international-check</C>, "Global sanctions, OFAC and PEP lists", "from $29.99"],
        ]}
      />
    </DocPage>
  );
}
