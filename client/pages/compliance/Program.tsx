import { Link, useParams } from "react-router-dom";

const programs: Record<string, {
  title: string;
  purpose?: string;
  overview: string;
  controls: string[];
  evidence: string;
  partnerProgram?: string[];
  mappings: string[];
}> = {
  "microsoft-isv": {
    title: "Microsoft ISV",
    overview: "Why it matters: alignment with AppSource Publisher Security Requirements enables marketplace listing and enterprise procurement.",
    controls: [
      "MFA for all admin access and production changes",
      "Audit logging for security events and administrative actions",
      "Data separation and least-privilege access controls",
    ],
    evidence: "Request evidence via NDA in the Trust Center (SOC 2, pentest, alignment checklist).",
    mappings: [
      "Maps to AppSource Publisher Security Requirements",
      "SOC 2 controls mapped to ISV requirements",
    ],
  },
  "ionos-isv-dcd": {
    title: "IONOS ISV DCD",
    purpose: "The IONOS ISV Data Center Declaration (DCD) attestation ensures secure deployment and operational readiness for Independent Software Vendors (ISVs) using IONOS Cloud services. It aligns ISV operations with IONOS's certified security, compliance, and partner program requirements.",
    overview: "Aligned with ISO 27001 (on the basis of IT-Grundschutz) and IONOS DCD standards for secure cloud operations.",
    controls: [
      "Network Security: Segmentation, hardened cloud configurations, secure demo environments",
      "Monitoring & Logging: Continuous monitoring and alerting for critical services",
      "Data Governance: Handling, storage, and access controls mapped to DCD",
      "Partner Program Integration: Demo infrastructure with resource limits, ISV status tiers (Platinum, Gold, Silver, Business, BYOL) linked to revenue and certification requirements",
    ],
    evidence: "Evidence packages (e.g., runbooks, architecture, certificates) are available under NDA via the Trust Portal. Includes ISO 27001 Certificate (BSI-IGZ-0543-2022) valid until 2026-01-20.",
    partnerProgram: [
      "Agreement Effective Date: July 1, 2025",
      "Partner Benefits: Discounts on IONOS Cloud products based on Partner Status",
      "Support: ISVs must provide customer support for SaaS deployed in IONOS Cloud",
      "Demo Infrastructure: Provided at no cost within defined resource limits; excess usage billed per GTC",
    ],
    mappings: [
      "Maps directly to IONOS DCD attestation",
      "Reinforces compliance with ISO 27001 and German BSI IT-Grundschutz framework",
    ],
  },
  "odoo-partner": {
    title: "Odoo Partner",
    overview: "Why it matters: secure integration and evidence synchronization for on‑premise deployments.",
    controls: [
      "Mutual TLS or strong API token policies",
      "Consent and privacy‑aware data mapping",
      "Separation of duties for change management",
    ],
    evidence: "Access via Trust Portal — request via NDA.",
    mappings: ["Integration checklist and evidence mapping"],
  },
  "gusto-payroll-partner": {
    title: "Gusto Payroll Partner",
    overview: "Why it matters: protects payroll and PII data across integrations.",
    controls: [
      "Encryption in transit and at rest",
      "Key management and rotation",
      "Background checks for privileged operators",
    ],
    evidence: "Request evidence via NDA (data flow diagrams, DPA, SOC 2).",
    mappings: ["Maps to Gusto partner security expectations"],
  },
  "sam-gov": {
    title: "SAM.gov Federal Contractor",
    overview: "Why it matters: foundational controls aligned to federal procurement expectations.",
    controls: [
      "Access control baselines and incident response",
      "Vulnerability scanning and remediation timelines",
      "Supplier risk management",
    ],
    evidence: "Request evidence via NDA (policy book, attestations).",
    mappings: ["Baseline mapping to NIST CSF"]
  },
  "sba-vosb": {
    title: "SBA / VOSB Veteran‑Owned",
    overview: "Why it matters: eligibility and compliance for veteran‑owned small business programs.",
    controls: [
      "Records retention and audit trail",
      "Privacy and data minimization",
      "Business continuity and disaster recovery",
    ],
    evidence: "Request evidence via NDA (certificates, attestations).",
    mappings: ["Program eligibility documentation mapping"],
  },
  "kyc-kyb-aml": {
    title: "KYC / KYB / AML",
    overview: "Why it matters: regulatory obligations for identity verification and anti‑money laundering.",
    controls: [
      "Identity verification workflows and audit logging",
      "Sanctions screening and ongoing monitoring",
      "Separation of duties and case management",
    ],
    evidence: "Access via Trust Portal — request via NDA.",
    mappings: ["Maps to FATF recommendations and local AML laws"],
  },
};

export default function ComplianceProgram() {
  const { program } = useParams();
  const data = program ? programs[program] : undefined;

  if (!data) {
    return (
      <div className="container mx-auto py-16">
        <div className="max-w-4xl">
          <h1 className="text-3xl sm:text-4xl font-extrabold">Program not found</h1>
          <p className="mt-3 text-white/70">Please select a valid compliance program.</p>
          <div className="mt-6 flex gap-3">
            <Link to="/compliance" className="rounded-md border border-white/20 px-4 py-2 text-sm font-semibold text-white/80">Back to Compliance</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">Compliance — Program</p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">{data.title}</h1>

        {data.purpose && (
          <section className="mt-6">
            <h2 className="text-lg font-semibold">Purpose</h2>
            <p className="mt-2 text-white/70">{data.purpose}</p>
          </section>
        )}

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Overview</h2>
          <p className="mt-2 text-white/70">{data.overview}</p>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Scope & Controls</h2>
          <ul className="mt-2 list-disc pl-6 text-white/70">
            {data.controls.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Evidence Access</h2>
          <div className="mt-2 text-white/70">
            <p>{data.evidence}</p>
            <p><br /></p>
          </div>
          <div className="mt-3">
            <Link to="/trust" className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Access via Trust Portal</Link>
          </div>
        </section>

        {data.partnerProgram && (
          <section className="mt-6">
            <h2 className="text-lg font-semibold">Partner Program Alignment</h2>
            <ul className="mt-2 list-disc pl-6 text-white/70">
              {data.partnerProgram.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Mappings</h2>
          <ul className="mt-2 list-disc pl-6 text-white/70">
            {data.mappings.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </section>

        <div className="mt-8 flex gap-3">
          <Link to="/compliance" className="rounded-md border border-white/20 px-4 py-2 text-sm font-semibold text-white/80">Back to Compliance</Link>
          <Link to="/trust" className="rounded-md border border-white/20 px-4 py-2 text-sm font-semibold text-white/80 hover:bg-white/5">Request evidence</Link>
        </div>
      </div>
    </div>
  );
}
