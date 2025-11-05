import { Link } from "react-router-dom";

export default function IncidentResponse() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">
          Legal — Incident Response (PRC-SEC-010)
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">
          Incident Detection, Response & Reporting
        </h1>
        <p className="mt-3 text-white/70">
          Describes roles, responsibilities, and procedures for detecting,
          responding to, containing, and reporting security incidents, including
          PKI compromises and data breaches.
        </p>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Detection & Reporting</h2>
          <p className="mt-2 text-white/70">
            Automated telemetry, SIEM detection, IDS/IPS alerts, and user
            reports initiate investigations. Report incidents immediately to{" "}
            <a
              className="text-accent underline"
              href="mailto:security@trustintune.com"
            >
              security@trustintune.com
            </a>{" "}
            or via internal escalation channels.
          </p>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Triage & Classification</h2>
          <p className="mt-2 text-white/70">
            The Incident Response Team (IRT) performs initial triage within 30
            minutes where possible, classifying incidents by severity
            (Critical/High/Medium/Low) and activating appropriate containment
            plans.
          </p>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">
            Containment, Eradication & Recovery
          </h2>
          <ul className="mt-2 list-disc pl-6 text-white/70">
            <li>
              Immediate containment actions to limit impact (network isolation,
              credential revocation, kill-switches).
            </li>
            <li>
              Eradication of root cause (patching, configuration remediation,
              credential resets).
            </li>
            <li>
              Recovery with validated restores and monitoring prior to resuming
              normal operations.
            </li>
          </ul>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">
            Notifications & Regulatory Reporting
          </h2>
          <p className="mt-2 text-white/70">
            Notify executive leadership, affected customers, and regulators per
            legal requirements. For GDPR-relevant breaches we follow 72-hour
            notification timelines where applicable. PKI key compromise
            notifications and certificate revocation are executed within 24
            hours when practical, and coordinated with affected CAs.
          </p>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Post-Incident Review</h2>
          <p className="mt-2 text-white/70">
            Perform root cause analysis, record corrective actions in the CAP
            log, update policies, and conduct retraining. Lessons learned are
            incorporated into playbooks and tested annually.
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
            Open Trust Center
          </Link>
        </div>
      </div>
    </div>
  );
}
