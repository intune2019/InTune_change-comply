import { Link } from "react-router-dom";

export default function CustomerCommunicationProcedures() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">
          Legal — Procedure (PRC-COM-051)
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">
          Customer Communication Procedures and Disclosures
        </h1>
        <p className="mt-3 text-white/70">
          Step-by-step playbooks for inbound/outbound communications, consent
          capture, disclosures, identity verification, documentation, and
          retention.
        </p>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Procedure Steps</h2>

          <div className="mt-4 space-y-4">
            <div className="border-l-4 border-accent pl-4">
              <h3 className="font-semibold">1. Pre-Call Setup</h3>
              <p className="text-white/70">
                Agent confirms script version; recording setting defaults per
                jurisdiction matrix; secure workspace and headset check.
              </p>
            </div>

            <div className="border-l-4 border-accent pl-4">
              <h3 className="font-semibold">2. Greeting & Consent</h3>
              <p className="text-white/70">
                Provide identity, company name, and location; state purpose;
                obtain and document consent for recording when required. If
                declined, disable recording and note reason or route to
                non-recorded queue if permitted.
              </p>
            </div>

            <div className="border-l-4 border-accent pl-4">
              <h3 className="font-semibold">3. Identity Verification</h3>
              <p className="text-white/70">
                Use tiered verification appropriate to the topic. For
                account-specific or funds movement topics, perform enhanced
                verification and callback if risk flags are present.
              </p>
            </div>

            <div className="border-l-4 border-accent pl-4">
              <h3 className="font-semibold">4. Required Disclosures</h3>
              <p className="text-white/70">
                Deliver applicable financial, privacy, and data rights
                disclosures tied to the topic (fees, rates, repayment
                characteristics; privacy rights; data use and retention).
                Confirm customer understanding.
              </p>
            </div>

            <div className="border-l-4 border-accent pl-4">
              <h3 className="font-semibold">5. Discussion Boundaries</h3>
              <p className="text-white/70">
                Use only approved statements for rates, fees, modeling
                assumptions, or tax topics. Defer to licensed or credentialed
                staff when beyond scope.
              </p>
            </div>

            <div className="border-l-4 border-accent pl-4">
              <h3 className="font-semibold">6. Commitments</h3>
              <p className="text-white/70">
                Summarize any next steps, send written follow-up via secure
                channel, and avoid binding commitments unless authorized. All
                commitments captured in CRM with owner and due date.
              </p>
            </div>

            <div className="border-l-4 border-accent pl-4">
              <h3 className="font-semibold">
                7. Payment or Treasury Instructions
              </h3>
              <p className="text-white/70">
                Never accept verbal instructions that deviate from registered
                parameters without dual approval and callback verification.
                Document and route through treasury workflow.
              </p>
            </div>

            <div className="border-l-4 border-accent pl-4">
              <h3 className="font-semibold">8. Wrap-Up</h3>
              <p className="text-white/70">
                Restate disclosures as needed, provide complaint process, and
                recap DSAR and privacy contact options.
              </p>
            </div>

            <div className="border-l-4 border-accent pl-4">
              <h3 className="font-semibold">9. Documentation</h3>
              <p className="text-white/70">
                Tag call with disposition, disclosures delivered, verification
                level, and any commitments. Attach recording or note
                non-recording consent outcome.
              </p>
            </div>

            <div className="border-l-4 border-accent pl-4">
              <h3 className="font-semibold">10. Escalations</h3>
              <p className="text-white/70">
                If customer expresses dissatisfaction or dispute, initiate
                PRC-COM-053 workflow.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Required Artifacts</h2>
          <ul className="mt-2 list-disc pl-6 text-white/70">
            <li>Consent checklist</li>
            <li>Jurisdiction consent matrix</li>
            <li>Disclosure library</li>
            <li>Identity verification tiers</li>
            <li>Treasury callback template</li>
            <li>Follow-up email templates aligned to privacy commitments</li>
          </ul>
        </section>

        <div className="mt-8 flex gap-3">
          <Link
            to="/legal/overview"
            className="rounded-md border border-white/20 px-4 py-2 text-sm font-semibold text-white/80"
          >
            Back to Legal
          </Link>
          <Link
            to="/trust"
            className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
          >
            Request access
          </Link>
        </div>
      </div>
    </div>
  );
}
