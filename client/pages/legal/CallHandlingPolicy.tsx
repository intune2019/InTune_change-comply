import { Link } from "react-router-dom";

export default function CallHandlingPolicy() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">
          Legal — Policy (POL-COM-050)
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">
          Call Handling, Recording, and Customer Communication Policy
        </h1>
        <p className="mt-3 text-white/70">
          Effective date: July 1, 2025 — Last review: 01/15/2025
        </p>

        <nav className="mt-6 border-l-2 border-border/40 pl-4">
          <a href="#purpose" className="block py-1 text-sm text-white/70">
            Purpose
          </a>
          <a href="#scope" className="block py-1 text-sm text-white/70">
            Scope
          </a>
          <a href="#roles" className="block py-1 text-sm text-white/70">
            Roles & Responsibilities
          </a>
          <a href="#policy" className="block py-1 text-sm text-white/70">
            Policy Statements
          </a>
          <a href="#procedures" className="block py-1 text-sm text-white/70">
            Procedures
          </a>
          <a href="#enforcement" className="block py-1 text-sm text-white/70">
            Enforcement
          </a>
        </nav>

        <section id="purpose" className="mt-8">
          <h2 className="text-xl font-semibold">Purpose</h2>
          <p className="mt-2 text-white/70">
            Establish uniform standards for voice, video, chat, SMS, email, and
            portal communications with clients and consumers, including call
            recording, disclosures, identity verification, documentation,
            retention, and alignment with privacy and financial compliance
            commitments.
          </p>
        </section>

        <section id="scope" className="mt-8">
          <h2 className="text-xl font-semibold">Scope</h2>
          <p className="mt-2 text-white/70">
            Applies to all Associates, contractors, vendors, and supervisors who
            initiate or receive communications involving prospects, clients,
            counterparties, or consumers, whether via company-issued or approved
            BYOD devices. Covers Texas operations and any interstate
            communications handled from El Paso County or remote locations.
          </p>
        </section>

        <section id="roles" className="mt-8">
          <h2 className="text-xl font-semibold">Roles & Responsibilities</h2>
          <ul className="mt-2 list-disc pl-6 text-white/70">
            <li>
              <strong>CISO:</strong> Approves secure communications tooling,
              encryption, logging, and retention
            </li>
            <li>
              <strong>Compliance Officer:</strong> Owns consumer disclosure
              standards; maintains jurisdictional consent matrix; approves call
              scripts and disclosures
            </li>
            <li>
              <strong>Tax Compliance Lead:</strong> Oversees tax-related
              communications protocols and confidentiality safeguards where tax
              identifiers are discussed
            </li>
            <li>
              <strong>Supervisors:</strong> Ensure agent adherence, coach on
              script usage, and certify QA remediation
            </li>
            <li>
              <strong>All Associates:</strong> Follow verification, disclosure,
              and documentation procedures
            </li>
          </ul>
        </section>

        <section id="policy" className="mt-8">
          <h2 className="text-xl font-semibold">Policy Statements</h2>

          <h3 className="mt-4 text-lg font-medium">Consent and Recording</h3>
          <p className="mt-2 text-white/70">
            Recording is permitted only on approved platforms with pre-call
            consent workflow. Agents must follow the jurisdictional consent
            matrix and the Texas-specific protocol when any party is located in
            Texas. If any party is in a stricter jurisdiction, apply the
            stricter standard.
          </p>

          <h3 className="mt-4 text-lg font-medium">Identity Verification</h3>
          <p className="mt-2 text-white/70">
            Use multi-factor knowledge-based verification for account-specific
            inquiries. For banking or treasury instructions, require dual
            verification and callback to a registered number before executing
            value movement requests.
          </p>

          <h3 className="mt-4 text-lg font-medium">Disclosure Standards</h3>
          <p className="mt-2 text-white/70">
            Financial rate, fee, or terms discussions must include clear,
            consistent, and non-misleading statements; no agent may provide
            unapproved financial promises or omit material qualifiers. Use only
            Compliance-approved scripts for any lending-like, fee, rate,
            repayment, or tax-refund related representations.
          </p>

          <h3 className="mt-4 text-lg font-medium">Sensitive Data Handling</h3>
          <p className="mt-2 text-white/70">
            Sensitive identifiers must not be read aloud in full where not
            necessary. Mask and minimize collection. Never solicit credentials,
            OTPs, or full payment card data via live channels not designated for
            such purpose.
          </p>

          <h3 className="mt-4 text-lg font-medium">Channel Security</h3>
          <p className="mt-2 text-white/70">
            Calls, chats, SMS, and emails must use company-approved tools with
            encryption. No personal accounts. No call forwarding to unapproved
            numbers.
          </p>
        </section>

        <section id="procedures" className="mt-8">
          <h2 className="text-xl font-semibold">Procedural Cross-References</h2>
          <ul className="mt-2 list-disc pl-6 text-white/70">
            <li>
              PRC-COM-051 (Customer Communication Procedures and Disclosures)
            </li>
            <li>PRC-SEC-010 (Security Incidents)</li>
            <li>PRC-MGMT-009 (Internal Audits)</li>
            <li>PRC-IT-003 (Access Control)</li>
            <li>PRC-IT-019 (Monitoring)</li>
            <li>PRC-PRV-024 (Data Subject Access Requests)</li>
          </ul>
        </section>

        <section id="enforcement" className="mt-8">
          <h2 className="text-xl font-semibold">Enforcement & Audit</h2>
          <p className="mt-2 text-white/70">
            Violations may result in discipline up to termination; QA monitoring
            and internal audits will verify adherence. Exceptions require
            Compliance Officer approval with documented compensating controls.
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
