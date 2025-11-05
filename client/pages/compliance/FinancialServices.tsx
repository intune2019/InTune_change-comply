import { Link } from "react-router-dom";

export default function FinancialServices() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">
          Compliance — Financial Services
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">
          Financial Services Compliance
        </h1>
        <p className="mt-3 text-white/70">
          Guidance for banks, payments, lending platforms, and fintechs:
          required controls, attestations, and recommended evidence packages.
        </p>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Overview</h2>
          <p className="mt-2 text-white/70">
            Financial services require strong operational controls, segregation
            of duties, audit readiness, and regulatory reporting. This section
            helps prepare evidence for auditors and compliance teams.
          </p>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Typical Controls</h2>
          <ul className="mt-2 list-disc pl-6 text-white/70">
            <li>Access controls and MFA for all administrative accounts.</li>
            <li>
              Segregation of duties and approval workflows for payments and
              disbursements.
            </li>
            <li>
              Encryption of sensitive financial data at rest and in transit.
            </li>
            <li>Transaction logging and immutable audit trails.</li>
            <li>Regular reconciliation and integrity checks.</li>
          </ul>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Evidence & Artifacts</h2>
          <p className="mt-2 text-white/70">Suggested artifacts to collect:</p>
          <ul className="mt-2 list-disc pl-6 text-white/70">
            <li>Policy documents (Payments, AML, Access Control).</li>
            <li>Logs and retention policy exports.</li>
            <li>Encryption key management documentation.</li>
            <li>Third‑party vendor risk assessments.</li>
            <li>
              Audit reports and control evidence (SOC2, PCI if applicable).
            </li>
          </ul>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">
            Recommended Policies & Templates
          </h2>
          <ul className="mt-2 list-disc pl-6 text-white/70">
            <li>Acceptable Use & Data Handling template</li>
            <li>Payment Processing & Reconciliation SOP</li>
            <li>Transaction Monitoring / AML playbook</li>
            <li>Incident Response template for financial incidents</li>
          </ul>
        </section>

        <div className="mt-8 flex gap-3">
          <Link
            to="/trust"
            className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
          >
            Request Evidence
          </Link>
          <Link
            to="/compliance"
            className="rounded-md border border-white/20 px-4 py-2 text-sm font-semibold text-white/80"
          >
            Back to Compliance Hub
          </Link>
        </div>
      </div>
    </div>
  );
}
