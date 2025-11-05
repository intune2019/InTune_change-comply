import { Link } from "react-router-dom";

export default function BackupRetention() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-3xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">
          Legal — Backup & Retention (POL-IT-008)
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">
          Backup, Retention & Restore Policy
        </h1>
        <p className="mt-3 text-white/70">
          Specifies backup schedules, retention classes, encryption and secure
          disposal procedures to ensure recoverability and regulatory
          compliance.
        </p>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Backup Frequency & Scope</h2>
          <p className="mt-2 text-white/70">
            Critical systems (ERP, PKI, core services) are protected with daily
            full backups and hourly incremental or transaction log capture as
            applicable. Non-critical systems follow a risk-based backup cadence.
          </p>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">
            Retention & Legal Requirements
          </h2>
          <p className="mt-2 text-white/70">
            Retention periods are mapped to data classification and legal
            obligations. Examples: AML/KYC records minimum 7 years; PKI issuance
            logs and audit trails retained 7 years; operational backups retained
            per agreed SLAs and contracts.
          </p>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">
            Encryption, Storage & Disposal
          </h2>
          <p className="mt-2 text-white/70">
            Backups are encrypted in transit and at rest (AES-256). Backups are
            stored in geographically separated, access-controlled repositories
            with offline/offsite copies for disaster recovery. Secure disposal
            follows NIST 800-88 guidelines when retention expires.
          </p>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">
            Restore Testing & Verification
          </h2>
          <p className="mt-2 text-white/70">
            Quarterly restore tests validate backup integrity and recovery
            procedures. Restore tests are documented and include RTO and RPO
            verification. Failures trigger corrective action and escalation.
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
