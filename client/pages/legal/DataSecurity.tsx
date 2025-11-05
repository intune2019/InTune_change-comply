import { Link } from "react-router-dom";

export default function DataSecurity() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">
          Legal — Data Security (POL-ALL-001)
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">
          Data Security & Cryptography Policy
        </h1>
        <p className="mt-3 text-white/70">
          Defines technical, administrative, and physical controls for
          protecting information assets across In.Tune, aligned with ISO
          27001:2022, NIST CSF, and CIS Controls.
        </p>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Scope</h2>
          <p className="mt-2 text-white/70">
            Covers all data, systems, personnel, and third parties processing
            data for In.Tune including ERP, PKI RA operations, client financial
            records, and development environments.
          </p>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Encryption & Key Management</h2>
          <p className="mt-2 text-white/70">
            We enforce TLS 1.2+/1.3 in transit and AES-256 at rest.
            Cryptographic keys used for PKI and sensitive systems are generated
            and stored in FIPS 140-2 Level 3 HSMs with dual-control,
            split-knowledge, and audited key lifecycle procedures. Key material
            backups are encrypted and stored in secure escrow with access
            controls and retention aligned to regulatory needs.
          </p>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Access Controls & Identity</h2>
          <p className="mt-2 text-white/70">
            RBAC and least-privilege principles apply. Administrative and RA
            roles require MFA, JIT elevation for sensitive tasks, quarterly
            access reviews, and strict separation of duties for certificate
            issuance and escrow operations.
          </p>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">
            Monitoring, Logging & Detection
          </h2>
          <p className="mt-2 text-white/70">
            Critical systems forward logs to a centralized SIEM for detection
            and correlation. Alerts are triaged by the SOC and IRT. Audit logs
            for PKI and financial systems are retained per policy and made
            available for audits and regulatory requests.
          </p>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">
            Data Classification, Minimization & Retention
          </h2>
          <p className="mt-2 text-white/70">
            Data is classified by sensitivity and handled accordingly. We
            collect the minimum data necessary and enforce retention schedules
            (e.g., AML/KYC for 7 years, PKI logs 7 years) with secure disposal
            practices based on NIST 800-88.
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
