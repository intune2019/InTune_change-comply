import { Link } from "react-router-dom";

export default function AcceptableUse() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">
          Legal — Acceptable Use (POL-AUP-002)
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">
          Acceptable Use Policy
        </h1>
        <p className="mt-3 text-white/70">
          Defines permitted and prohibited activities for all users of In.Tune
          services to protect the platform, customers, and operations.
        </p>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Scope</h2>
          <p className="mt-2 text-white/70">
            Applies to customers, users, contractors, and third parties
            accessing In.Tune systems or services, including API and integration
            endpoints.
          </p>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Prohibited Activities</h2>
          <ul className="mt-2 list-disc pl-6 text-white/70">
            <li>
              Illegal conduct, including money laundering, fraud, or activity
              that violates AML/KYC obligations.
            </li>
            <li>
              Unauthorized access, vulnerability scanning, exploitation, or
              attempts to bypass security controls.
            </li>
            <li>
              Distribution, deployment, or facilitation of malware, ransomware,
              phishing, or other harmful software.
            </li>
            <li>
              Mass unsolicited messaging, scraping, automated abuse, or actions
              that degrade service availability.
            </li>
            <li>
              Sharing privileged credentials, privilege escalation attempts, or
              tampering with audit/logging mechanisms.
            </li>
          </ul>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Enforcement</h2>
          <p className="mt-2 text-white/70">
            Incidents are investigated by security. Remediation may include
            warnings, suspension, termination, or legal action. Evidence and
            forensic artifacts are preserved for audits and law enforcement when
            required.
          </p>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Reporting</h2>
          <p className="mt-2 text-white/70">
            Report abuse to{" "}
            <a
              className="text-accent underline"
              href="mailto:security@trustintune.com"
            >
              security@trustintune.com
            </a>{" "}
            with relevant details. The IRT will triage and respond according to
            PRC-SEC-010.
          </p>
        </section>

        <div className="mt-8">
          <Link
            to="/legal/overview"
            className="rounded-md border border-white/20 px-4 py-2 text-sm font-semibold text-white/80"
          >
            Back to Legal
          </Link>
        </div>
      </div>
    </div>
  );
}
