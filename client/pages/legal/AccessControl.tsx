import { Link } from "react-router-dom";

export default function AccessControl() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">
          Legal — Access Control (POL-IT-003)
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">
          Access Control & Identity Policy
        </h1>
        <p className="mt-3 text-white/70">
          This policy establishes requirements for identity, authentication,
          authorization, provisioning, and privileged access across In.Tune
          systems, ERP platforms, PKI RA operations, and service accounts.
        </p>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Scope & Applicability</h2>
          <p className="mt-2 text-white/70">
            Applies to all personnel, contractors, partners, system/service
            accounts, API keys, and third parties that access In.Tune
            information systems or data.
          </p>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Authentication</h2>
          <ul className="mt-2 list-disc pl-6 text-white/70">
            <li>
              Multi-factor authentication (MFA) is mandatory for all interactive
              accounts. Where possible, prefer certificate-based authentication
              for RA and highly privileged access.
            </li>
            <li>
              Password-based authentication must meet organizational complexity
              and rotation standards or be replaced by stronger mechanisms
              (FIDO2, PKI).
            </li>
            <li>
              Service accounts must be justified, tracked, and secrets stored in
              approved vaults with automated rotation where supported.
            </li>
          </ul>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">
            Authorization & Least Privilege
          </h2>
          <p className="mt-2 text-white/70">
            Access is granted using role-based access control (RBAC) and least
            privilege. Privileged roles require segregation of duties, separate
            administrative accounts, and just-in-time (JIT) elevation where
            practical.
          </p>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">
            Provisioning, Deprovisioning & Reviews
          </h2>
          <p className="mt-2 text-white/70">
            Provisioning follows PRC-IT-003: formal request, manager approval,
            documented provisioning, and audit logging. Deprovisioning is
            triggered by termination or role change and must occur within
            defined SLAs. Quarterly access reviews are mandatory; accounts
            dormant &gt;30 days are disabled pending review.
          </p>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">
            Privileged Access Management
          </h2>
          <p className="mt-2 text-white/70">
            Privileged accounts are subject to stronger controls: dual-approval
            for role elevation, session recording where required, privileged
            access workstations for sensitive tasks, and continuous monitoring
            with alerts for anomalous behavior.
          </p>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Third-Party & Vendor Access</h2>
          <p className="mt-2 text-white/70">
            Third-party access is time-limited, approved by an owner, logged,
            and monitored. Permanent vendor accounts require executive approval
            and contractual security obligations including least privilege,
            logging, and periodic attestation.
          </p>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Auditing & Exceptions</h2>
          <p className="mt-2 text-white/70">
            All access requests, approvals, and privileged actions are logged
            and retained per retention schedules for audit. Exceptions must be
            documented, time-limited, and approved by security leadership.
          </p>
        </section>

        <div className="mt-8 flex gap-3">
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
