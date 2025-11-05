import { Link } from "react-router-dom";

export default function ConsumerComplaintPolicy() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">
          Legal — Policy (POL-COM-052)
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">
          Consumer Complaint & Dispute Resolution Policy
        </h1>
        <p className="mt-3 text-white/70">
          Provide a consistent framework to intake, classify, investigate,
          resolve, and report complaints and disputes arising from services,
          communications, billing, treasury transactions, tax services, or
          advisory engagements.
        </p>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Scope</h2>
          <p className="mt-2 text-white/70">
            All written, verbal, or digital complaints from prospects,
            consumers, and clients; applies to internal and third-party service
            channels.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Roles</h2>
          <ul className="mt-2 list-disc pl-6 text-white/70">
            <li>
              <strong>Complaint Officer:</strong> Owns policy, reporting, and
              systemic remediation
            </li>
            <li>
              <strong>Case Manager:</strong> Assigned per complaint; ensures
              timely response and documentation
            </li>
            <li>
              <strong>Business Owner:</strong> Provides subject-matter input and
              implements corrective action
            </li>
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Policy Statements</h2>

          <h3 className="mt-4 text-lg font-medium">Accessibility</h3>
          <p className="mt-2 text-white/70">
            Accept complaints via phone, email, portal, or mail; publish contact
            options consistently across website and call scripts.
          </p>

          <h3 className="mt-4 text-lg font-medium">Timelines</h3>
          <p className="mt-2 text-white/70">
            Acknowledge within 2 business days; provide substantive response
            within defined timelines based on severity.
          </p>

          <h3 className="mt-4 text-lg font-medium">Classification</h3>
          <p className="mt-2 text-white/70">
            Track complaint type, root cause, severity, potential customer harm,
            and regulatory topic.
          </p>

          <h3 className="mt-4 text-lg font-medium">Impartial Review</h3>
          <p className="mt-2 text-white/70">
            A supervisor not involved in the incident reviews the case; escalate
            potential regulatory breaches to Compliance.
          </p>

          <h3 className="mt-4 text-lg font-medium">Remediation</h3>
          <p className="mt-2 text-white/70">
            Provide remedy or explanation; document customer acceptance; ensure
            no retaliation.
          </p>

          <h3 className="mt-4 text-lg font-medium">Reporting</h3>
          <p className="mt-2 text-white/70">
            Maintain complaint register; produce monthly metrics for management
            review and include in Board Risk & Compliance Review.
          </p>

          <h3 className="mt-4 text-lg font-medium">Retention</h3>
          <p className="mt-2 text-white/70">
            Maintain complaint files and communications per retention schedule.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Process Linkages</h2>
          <p className="mt-2 text-white/70">
            Feed confirmed issues to Change Management, Training, and Control
            remediation.
          </p>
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
