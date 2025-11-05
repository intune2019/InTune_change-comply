import { Link } from "react-router-dom";

export default function KYC() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">
          Legal — Compliance
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">
          KYC / KYB / AML Policy
        </h1>
        <p className="mt-3 text-white/70">
          This document describes our Know Your Customer (KYC), Know Your
          Business (KYB), and Anti‑Money Laundering (AML) procedures, including
          onboarding checks, ongoing monitoring, escalation, and recordkeeping.
        </p>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Scope</h2>
          <p className="mt-2 text-white/70">
            Applies to all customers, partners, and business relationships that
            create or process financial transactions or access regulated
            services.
          </p>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Onboarding Checks</h2>
          <ul className="mt-2 list-disc pl-6 text-white/70">
            <li>
              Identity verification for individuals (government ID, selfie
              verification where required).
            </li>
            <li>
              Business verification for entities (registration documents,
              beneficial ownership).
            </li>
            <li>Sanctions and PEP screening using approved providers.</li>
          </ul>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Ongoing Monitoring</h2>
          <p className="mt-2 text-white/70">
            Transaction monitoring thresholds, periodic re‑screening, and
            automated alerts for anomalous behavior. All alerts are triaged and
            escalated according to severity.
          </p>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Recordkeeping & Reporting</h2>
          <p className="mt-2 text-white/70">
            Records are retained per regulatory requirements. Suspicious
            activity reports (SARs) are filed with competent authorities when
            required.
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
