import { Link } from "react-router-dom";

export default function PolicyBook() {
  return (
    <div className="container mx-auto py-12">
      <div className="max-w-5xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">
          Policies & Procedures
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">
          2025 Policy Book — In.Tune & Associates Inc.
        </h1>
        <p className="mt-2 text-white/70">
          3rd EDITION 2025 — Prepared by Sanchez, Eric. Edit Date: 07/17/2025.
          Valid Date: 07/17/2030.
        </p>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Introduction</h2>
          <p className="mt-3 text-white/70">
            Welcome to In.Tune & Associates Inc., a firm built on the foundation
            of expertise, integrity, and innovation. Since our inception, we
            have combined the discipline of corporate finance and treasury
            leadership with the power of technology and secure digital identity
            solutions.
          </p>
          <p className="mt-3 text-white/70">
            Our mission is to provide fractional CFO services, regulatory
            compliance frameworks, and enterprise technology implementations
            that empower our clients to thrive in complex financial and
            regulatory environments. As a GlobalSign Registration Authority
            (RA), we also operate at the intersection of financial strategy and
            trusted digital identity infrastructure, delivering services that
            are audit-ready, standards-driven, and security-focused.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-lg font-semibold">
            Table of Contents (selected)
          </h2>
          <ul className="mt-3 list-disc pl-6 text-white/70">
            <li>About Us</li>
            <li>Meet The Team</li>
            <li>Our Services</li>
            <li>Our Project</li>
            <li>Case Study</li>
            <li>Budget & Breakdown</li>
            <li>Project Description</li>
            <li>Our Offer</li>
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="text-lg font-semibold">Why This Manual Exists</h2>
          <p className="mt-3 text-white/70">
            This manual serves as the single source of truth for our
            organization’s governance, policies, and procedures. It is designed
            to define clear roles, responsibilities, and standards for all
            members of the organization and to ensure compliance with global
            regulatory frameworks, including ISO 27001, NIST CSF, AML/KYC, CA/B
            Forum Baseline Requirements, and GDPR.
          </p>
          <p className="mt-3 text-white/70">
            The manual is organized by policies (POL-XXX) and procedures
            (PRC-XXX). Policies define principles and responsibilities;
            procedures provide step-by-step implementation instructions.
            PlantUML diagrams, RACI charts, and forms are included where
            applicable to make processes clear and auditable.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-lg font-semibold">
            Standards of Excellence & Commitments
          </h2>
          <p className="mt-3 text-white/70">
            We adopt stricter standards than required by law or industry
            frameworks to ensure that our clients, partners, and stakeholders
            have unquestionable confidence in our services. Key commitments
            include fiduciary duty, security and compliance, and transparency &
            accountability. All members must read, understand, and acknowledge
            receipt of this manual, follow policies, and participate in
            mandatory training and reviews.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-lg font-semibold">
            Information Security Policy (POL-ALL-001)
          </h2>
          <p className="mt-3 text-white/70">
            This policy establishes the overarching direction, principles, and
            rules for information security management at In.Tune. It defines how
            information assets will be protected to ensure confidentiality,
            integrity, and availability, while supporting compliance with ISO
            27001:2022, NIST CSF, CIS Controls, GDPR, CA/B Forum requirements,
            and relevant financial regulations.
          </p>
          <p className="mt-2 text-white/70">
            The objective is a risk-based, standards-driven approach that
            integrates security governance into business processes, client
            engagements, PKI services as an RA, ERP deployments, and internal
            operations. The policy applies to all employees, contractors,
            partners, and third-party providers handling In.Tune information
            assets.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-lg font-semibold">
            Risk Management (POL-ALL-002)
          </h2>
          <p className="mt-3 text-white/70">
            This policy defines how In.Tune identifies, assesses, manages, and
            treats risks to information assets, financial operations, PKI
            infrastructure, ERP platforms, and compliance obligations. It aligns
            with ISO 27005, NIST CSF, and CIS controls. A central risk register,
            formal assessments, contingency planning, continuous monitoring, and
            executive reporting are required.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-lg font-semibold">Access Control (POL-IT-003)</h2>
          <p className="mt-3 text-white/70">
            Policy enforces RBAC, least privilege, and zero-trust principles
            across all systems including PKI RA operations and ERP platforms.
            MFA, quarterly access reviews, privileged account controls, and
            strict provisioning/de-provisioning processes are mandatory.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-lg font-semibold">
            Key Management & PKI (POL-IT-005)
          </h2>
          <p className="mt-3 text-white/70">
            Cryptographic keys and certificates used for PKI RA operations, ERP,
            and client services must be generated and stored in FIPS 140-2 Level
            3 HSMs, with secure backup, dual control, and full audit logging.
            Key operations are logged and retained for seven years.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-lg font-semibold">
            Backup, Business Continuity & Disaster Recovery (POL-IT-008 |
            POL-OPS-012)
          </h2>
          <p className="mt-3 text-white/70">
            Daily encrypted backups, hourly increments for ERP/PKI, offline
            offsite repositories, quarterly restore tests, and RTO/RPO targets
            (RTO &lt; 24h, RPO &lt; 1h) are mandated. BCP/DRP are documented and
            exercised annually.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-lg font-semibold">
            AML / KYC & Financial Compliance (POL-FIN-015)
          </h2>
          <p className="mt-3 text-white/70">
            Risk-based AML/KYC framework: client identification, risk scoring,
            transaction monitoring, enhanced due diligence for high-risk
            clients, 7-year record retention, and mandatory suspicious activity
            reporting to regulators.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-lg font-semibold">Procedures & Workflows</h2>
          <p className="mt-3 text-white/70">
            The manual includes procedures for ISMS implementation, risk
            assessments, access provisioning, key lifecycle management,
            certificate issuance, client onboarding, incident response, BCP
            activation, and audit/review cycles. Each procedure is identified by
            PRC-XXX and contains step-by-step instructions and responsibilities.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-lg font-semibold">HR & Onboarding</h2>
          <p className="mt-3 text-white/70">
            Onboarding procedures require background checks, role-based training
            (including PKI RA training for RA officers), access provisioning
            with MFA, and documented sign-offs. Enhanced vetting applies for
            high-risk or overseas hires.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-lg font-semibold">
            Code of Ethics & Employee Obligations
          </h2>
          <p className="mt-3 text-white/70">
            Policy outlines integrity, confidentiality, conflict of interest
            handling, and zero tolerance for corruption. Employees must complete
            mandatory training and follow reporting protocols for suspected
            misconduct.
          </p>
        </section>

        <div className="mt-10 flex gap-3">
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
