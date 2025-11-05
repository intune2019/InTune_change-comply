import { Link } from "react-router-dom";

export default function CommunicationsQAPolicy() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">
          Legal — Policy (POL-QA-054)
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">
          Communications Quality Assurance and Monitoring Policy
        </h1>
        <p className="mt-3 text-white/70">
          Ensure client-facing communications meet disclosure, privacy,
          security, and conduct standards through structured monitoring and
          coaching.
        </p>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Scope</h2>
          <p className="mt-2 text-white/70">
            All voice and digital channels; applies to agents, advisors, tax
            personnel, and treasury staff.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Policy Statements</h2>

          <h3 className="mt-4 text-lg font-medium">Sampling</h3>
          <p className="mt-2 text-white/70">
            Random sampling of at least a defined percentage of interactions per
            agent monthly; targeted sampling for new hires and high-risk topics.
          </p>

          <h3 className="mt-4 text-lg font-medium">Scorecards</h3>
          <p className="mt-2 text-white/70">
            Standardized compliance scorecards covering consent, verification,
            disclosures, prohibited practices, accuracy, and documentation.
          </p>

          <h3 className="mt-4 text-lg font-medium">Calibration</h3>
          <p className="mt-2 text-white/70">
            Monthly calibrations among QA, Compliance, and Supervisors to ensure
            scoring consistency.
          </p>

          <h3 className="mt-4 text-lg font-medium">Coaching</h3>
          <p className="mt-2 text-white/70">
            Individual coaching plans for substandard scores; mandatory
            retraining for repeat gaps.
          </p>

          <h3 className="mt-4 text-lg font-medium">Issue Escalation</h3>
          <p className="mt-2 text-white/70">
            High-severity findings trigger incident review or complaint
            workflow; potential misconduct escalated to HR.
          </p>

          <h3 className="mt-4 text-lg font-medium">Reporting</h3>
          <p className="mt-2 text-white/70">
            QA metrics reported to management and included in internal audits
            and board reviews.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Required Artifacts</h2>
          <ul className="mt-2 list-disc pl-6 text-white/70">
            <li>QA checklist</li>
            <li>Coaching template</li>
            <li>Calibration minutes</li>
            <li>Remediation tracker</li>
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Scorecard Elements</h2>
          <ul className="mt-2 list-disc pl-6 text-white/70">
            <li>Jurisdictional consent</li>
            <li>Identity verification level</li>
            <li>Disclosure delivery</li>
            <li>Financial statement accuracy</li>
            <li>Prohibited phrases</li>
            <li>Privacy alignment</li>
            <li>Secure handling of sensitive data</li>
            <li>Escalation usage</li>
            <li>Documentation completeness</li>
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
