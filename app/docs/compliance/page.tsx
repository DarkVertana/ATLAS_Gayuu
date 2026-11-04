import { DocPage, H2, P, UL, Callout } from "../_components/Prose";

export const metadata = { title: "Compliance (FCRA)" };

export default function Compliance() {
  return (
    <DocPage
      path="/docs/compliance"
      title="Compliance (FCRA)"
      lede="Atlas Screening is a Consumer Reporting Agency. Screenings are conducted in accordance with the Fair Credit Reporting Act and applicable state laws. When you integrate, these duties apply to you as the user of the report."
      toc={["Permissible purpose", "Disclosure & authorization", "Adverse action", "Disputes", "State law", "Data accuracy"]}
    >
      <Callout kind="note">This page summarizes common obligations. It is not legal advice — consult your counsel.</Callout>

      <H2>Permissible purpose</H2>
      <P>Order a report only with a lawful permissible purpose, such as employment or tenancy decisions, and only for the purpose you certified to Atlas.</P>

      <H2>Disclosure &amp; authorization</H2>
      <UL>
        <li><b>Invitations:</b> Atlas presents a standalone disclosure and collects the candidate&apos;s written (electronic) authorization for you.</li>
        <li><b>Direct orders:</b> you must provide the standalone disclosure and obtain written authorization yourself before ordering, then certify it with <code>consentCertified: true</code>.</li>
      </UL>

      <H2>Adverse action</H2>
      <P>Atlas provides reports; you make the decision. If you may take adverse action based on a report:</P>
      <UL>
        <li><b>Pre-adverse action notice</b> — give the candidate a copy of the report and the Summary of Consumer Rights.</li>
        <li><b>Waiting period</b> — allow a reasonable time for the candidate to respond or dispute.</li>
        <li><b>Final adverse action notice</b> — only then send the final notice, including Atlas&apos;s contact details and the right to dispute.</li>
      </UL>

      <H2>Disputes</H2>
      <P>
        Consumers may dispute the accuracy or completeness of any information. Direct them to{" "}
        <a className="text-[#01463A] underline" href="mailto:compliance@atlasscreening.com">compliance@atlasscreening.com</a>. Atlas reinvestigates and, if a
        record changes, issues an amended report.
      </P>

      <H2>State law</H2>
      <UL>
        <li>Several states restrict using credit reports for employment decisions.</li>
        <li>Fair-chance / ban-the-box laws limit when and how criminal history may be considered.</li>
        <li>Tenant-screening rules vary by state and city.</li>
      </UL>
      <P>Pass the job&apos;s <code>workLocation</code> on invitations so location-specific disclosures are applied.</P>

      <H2>Data accuracy</H2>
      <P>
        Atlas follows reasonable procedures to assure maximum possible accuracy, including staff review before release. Records
        come from public records and third-party sources; Atlas cannot guarantee that they are complete or error-free.
      </P>
    </DocPage>
  );
}
