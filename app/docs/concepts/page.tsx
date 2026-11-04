import { DocPage, H2, H3, P, C, Callout, Table } from "@/app/docs/_components/Prose";

export const metadata = { title: "How a screening works" };

const STEPS = [
  ["Order created", "Your order or the candidate's signed invitation creates an order in PENDING."],
  ["Approval", "Atlas reviews the request (dispatchState AWAITING_APPROVAL → APPROVED)."],
  ["Searches run", "Each check starts and moves through IN_PROGRESS (dispatchState DISPATCHED)."],
  ["Quality review", "Results are in; Atlas staff review them for accuracy. Checks read IN_REVIEW."],
  ["Released", "The reviewed report is released: status COMPLETED, released true, webhooks fire."],
];

export default function Concepts() {
  return (
    <DocPage
      path="/docs/concepts"
      title="How a screening works"
      lede="An order is a container for one package plus optional add-ons. Atlas splits it into individual checks, runs them, reviews the results and releases a single report."
      toc={["Lifecycle", "Order status", "Dispatch state", "Check status", "Direct orders vs invitations"]}
    >
      <H2>Lifecycle</H2>
      <ol className="my-5 space-y-0">
        {STEPS.map(([t, d], i) => (
          <li key={t} className="relative flex gap-4 pb-6 last:pb-0">
            {i < STEPS.length - 1 && <span className="absolute left-[13px] top-7 h-full w-px bg-[#D7E0DB]" aria-hidden />}
            <span className="z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#01463A] text-xs font-bold text-white">{i + 1}</span>
            <div>
              <p className="font-semibold text-[#0F2A24]">{t}</p>
              <p className="text-sm text-[#5B6B66]">{d}</p>
            </div>
          </li>
        ))}
      </ol>

      <H2>Order status</H2>
      <Table
        head={["status", "Meaning"]}
        rows={[
          [<C key="1">PENDING</C>, "Created, not started yet"],
          [<C key="2">IN_PROGRESS</C>, "At least one check is running"],
          [<C key="3">IN_REVIEW</C>, "All results are in; Atlas is reviewing them before release"],
          [<C key="4">COMPLETED</C>, "Report released — download it"],
          [<C key="5">FLAGGED</C>, "A check could not produce a result; Atlas is resolving it (not a finding about the subject)"],
          [<C key="6">CANCELLED</C>, "The order was cancelled"],
        ]}
      />

      <H2>Dispatch state</H2>
      <Table
        head={["dispatchState", "Meaning"]}
        rows={[
          [<C key="1">AWAITING_APPROVAL</C>, "Queued for Atlas review; nothing has started"],
          [<C key="2">APPROVED</C>, "Approved, starting now"],
          [<C key="3">DISPATCHED</C>, "Searches are running"],
          [<C key="4">HELD</C>, "Paused — Atlas needs more information"],
          [<C key="5">REJECTED</C>, "Atlas declined the request"],
          [<C key="6">FAILED</C>, "Starting failed; Atlas will retry"],
        ]}
      />

      <H2>Check status</H2>
      <P>Each item in <C>checks[]</C> has its own <C>providerStatus</C> and, once released, a <C>providerSubstatus</C>:</P>
      <Table
        head={["Before release", "After release"]}
        rows={[
          [<span key="a"><C>IN_PROGRESS</C> — searching</span>, <span key="b"><C>COMPLETE</C> + <C>CLEAR</C> — nothing found</span>],
          [<span key="c"><C>IN_REVIEW</C> — result in, being reviewed</span>, <span key="d"><C>COMPLETE</C> + <C>RECORD</C> — records found (see report)</span>],
          ["", <span key="e"><C>COMPLETE</C> + <C>VERIFIED_SUCCESS</C> — verification confirmed</span>],
        ]}
      />
      <Callout kind="note" title="Why results are hidden until release">
        As a Consumer Reporting Agency, Atlas follows reasonable procedures to assure maximum possible accuracy (FCRA §607(b)).
        You never see an unreviewed result, so you never make a decision on one.
      </Callout>

      <H2>Direct orders vs invitations</H2>
      <H3>Invitations (recommended)</H3>
      <P>You send only the candidate&apos;s email. Atlas collects their details, FCRA disclosure, authorization and e-signature. Works for every package.</P>
      <H3>Direct orders</H3>
      <P>
        You send the full subject details and certify that you already hold the candidate&apos;s signed authorization
        (<C>consentCertified: true</C>). Requires manual ordering to be enabled for your account.
      </P>
    </DocPage>
  );
}
