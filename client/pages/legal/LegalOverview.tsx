import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const policyItems = [
  { title: "Privacy Policy", path: "/legal/privacy" },
  { title: "Terms of Service", path: "/legal/terms" },
  { title: "Cookie Policy", path: "/legal/cookies" },
  { title: "Data Processing Agreement (DPA)", path: "/legal/dpa" },
  { title: "Service Level Agreement (SLA)", path: "/legal/sla" },
  { title: "Responsible Disclosure", path: "/legal/responsible-disclosure" },
  { title: "Disclaimer", path: "/disclaimer" },
  { title: "Accessibility Statement", path: "/accessibility" },
  { title: "Copyright Notice", path: "/copyright" },
  { title: "Acceptable Use Policy", path: "/legal/acceptable-use" },
  { title: "Data Security Policy", path: "/legal/data-security" },
  { title: "Incident Response Plan", path: "/legal/incident-response" },
  { title: "Access Control Policy", path: "/legal/access-control" },
  { title: "Backup & Retention", path: "/legal/backup-retention" },
  { title: "Business Continuity Plan", path: "/legal/business-continuity" },
  { title: "KYC / KYB / AML Policy", path: "/legal/kyc-kyb-aml" },
];

const communicationPolicies = [
  {
    title: "Call Handling & Customer Communication Policy",
    path: "/legal/call-handling-policy",
  },
  {
    title: "Customer Communication Procedures",
    path: "/legal/customer-communication-procedures",
  },
  {
    title: "Consumer Complaint & Dispute Resolution Policy",
    path: "/legal/consumer-complaint-policy",
  },
  {
    title: "Consumer Complaint Handling Procedure",
    path: "/legal/consumer-complaint-procedure",
  },
  {
    title: "Communications QA & Monitoring Policy",
    path: "/legal/communications-qa-policy",
  },
  {
    title: "Communications QA Procedure",
    path: "/legal/communications-qa-procedure",
  },
  {
    title: "Call-Center Authentication & Fraud Risk Policy",
    path: "/legal/call-center-auth-policy",
  },
  {
    title: "Consumer-Facing Transparency Policy",
    path: "/legal/consumer-transparency-policy",
  },
  {
    title: "Communications Records Retention Schedule",
    path: "/legal/communications-retention",
  },
];

const regulatoryPolicies = [
  {
    title: "Financial Services Regulatory Mapping Policy",
    path: "/legal/financial-regulatory-mapping",
  },
  {
    title: "Financial Regulatory Mapping Procedure",
    path: "/legal/financial-regulatory-procedure",
  },
  {
    title: "Industry-Specific Oversight Policy",
    path: "/legal/industry-oversight-policy",
  },
  {
    title: "Compliance Qualification Inheritance and Grandfathering Policy",
    path: "/legal/compliance-qualification-inheritance-policy",
  },
];

const reportItems = [
  {
    title: "Pentest Report",
    subtitle: "Auditor: Bugcrowd Inc.",
    path: "/legal/pentest-report",
  },
  {
    title: "SOC 2 Report",
    subtitle: "Auditor: Linford & Co LLP",
    path: "/legal/soc2-report",
  },
];

const complianceItems = [
  { title: "Microsoft ISV", slug: "microsoft-isv" },
  { title: "IONOS ISV DCD", slug: "ionos-isv-dcd" },
  { title: "Odoo Partner", slug: "odoo-partner" },
  { title: "Gusto Payroll Partner", slug: "gusto-payroll" },
  { title: "SAM.gov Federal Contractor", slug: "sam-gov" },
  { title: "SBA / VOSB Veteran‑Owned", slug: "sba-vosb" },
  { title: "KYC / KYB / AML", slug: "kyc-kyb-aml" },
];

export default function LegalOverview() {
  const [docs, setDocs] = useState<Record<string, string> | null>(null);

  useEffect(() => {
    fetch("/documents/index.json")
      .then((r) => r.json())
      .then((j) => setDocs(j))
      .catch(() => setDocs(null));
  }, []);

  return (
    <div className="bg-background">
      <section className="container mx-auto py-12 sm:py-16">
        <p className="text-sm uppercase tracking-[0.25em] text-white/60">
          Legal
        </p>
        <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold">
          Legal & Reports
        </h1>
        <div
          className="mt-4 text-white/70"
          style={{ maxWidth: "1215px", padding: "15px 23px 13px 27px" }}
        >
          <p>
            In.Tune & Associates operates under enterprise-grade compliance
            frameworks, including ISO/IEC 27001, SOC 2, and NIST 800-53
            alignment. Our evidence is delivered under NDA, digitally signed via
            Adobe AATL, and independently logged through third-party
            infrastructure. We maintain board-level oversight, role-based
            accountability, and continuous monitoring across our platforms.
          </p>
        </div>
      </section>

      <section className="container mx-auto py-8 sm:py-12">
        <h2 className="text-2xl sm:text-3xl font-bold">Policies</h2>
        <p className="mt-2 text-white/70">
          Official policies for governance, security, privacy, and operations.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {policyItems.map((p) => {
            const slug = p.path.split("/").filter(Boolean).pop();
            const file = docs && slug ? docs[slug] : "";
            return (
              <div
                key={p.path}
                className="rounded-xl border border-border/60 bg-card/40 p-6"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-lg">{p.title}</h3>
                    <p className="mt-1 text-sm text-white/70">
                      View details and request access when applicable.
                    </p>
                  </div>
                  <div className="ml-4" />
                </div>
                <div className="mt-4 flex gap-3">
                  <Link
                    to={p.path}
                    className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
                  >
                    View
                  </Link>
                  <Link
                    to="/trust"
                    className="rounded-md border border-white/20 px-4 py-2 text-sm font-semibold text-white/80 hover:bg-white/5"
                  >
                    Request access
                  </Link>
                  {file ? (
                    <a
                      href={`/documents/${file}`}
                      className="rounded-md border border-white/20 px-4 py-2 text-sm font-semibold text-white/80 hover:bg-white/5"
                      download
                    >
                      Download PDF
                    </a>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="container mx-auto py-8 sm:py-12">
        <h2 className="text-2xl sm:text-3xl font-bold">
          Communication Policies
        </h2>
        <p className="mt-2 text-white/70">
          Comprehensive policies for customer communications, call handling,
          quality assurance, and fraud prevention.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {communicationPolicies.map((p) => {
            const slug = p.path.split("/").filter(Boolean).pop();
            const file = docs && slug ? docs[slug] : "";
            return (
              <div
                key={p.path}
                className="rounded-xl border border-border/60 bg-card/40 p-6"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-lg">{p.title}</h3>
                    <p className="mt-1 text-sm text-white/70">
                      View details and request access when applicable.
                    </p>
                  </div>
                  <div className="ml-4" />
                </div>
                <div className="mt-4 flex gap-3">
                  <Link
                    to={p.path}
                    className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
                  >
                    View
                  </Link>
                  <Link
                    to="/trust"
                    className="rounded-md border border-white/20 px-4 py-2 text-sm font-semibold text-white/80 hover:bg-white/5"
                  >
                    Request access
                  </Link>
                  {file ? (
                    <a
                      href={`/documents/${file}`}
                      className="rounded-md border border-white/20 px-4 py-2 text-sm font-semibold text-white/80 hover:bg-white/5"
                      download
                    >
                      Download PDF
                    </a>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="container mx-auto py-8 sm:py-12">
        <h2 className="text-2xl sm:text-3xl font-bold">Regulatory Policies</h2>
        <p className="mt-2 text-white/70">
          Financial services regulatory mapping and industry-specific oversight
          policies.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {regulatoryPolicies.map((p) => {
            const slug = p.path.split("/").filter(Boolean).pop();
            const file = docs && slug ? docs[slug] : "";
            return (
              <div
                key={p.path}
                className="rounded-xl border border-border/60 bg-card/40 p-6"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-lg">{p.title}</h3>
                    <p className="mt-1 text-sm text-white/70">
                      View details and request access when applicable.
                    </p>
                  </div>
                  <div className="ml-4" />
                </div>
                <div className="mt-4 flex gap-3">
                  <Link
                    to={p.path}
                    className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
                  >
                    View
                  </Link>
                  <Link
                    to="/trust"
                    className="rounded-md border border-white/20 px-4 py-2 text-sm font-semibold text-white/80 hover:bg-white/5"
                  >
                    Request access
                  </Link>
                  {file ? (
                    <a
                      href={`/documents/${file}`}
                      className="rounded-md border border-white/20 px-4 py-2 text-sm font-semibold text-white/80 hover:bg-white/5"
                      download
                    >
                      Download PDF
                    </a>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="container mx-auto py-8 sm:py-12">
        <h2 className="text-2xl sm:text-3xl font-bold">Compliance</h2>
        <p className="mt-2 text-white/70">
          Mappings and attestations for partner programs.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {complianceItems.map((c) => (
            <div
              key={c.slug}
              className="rounded-xl border border-border/60 bg-card/40 p-6"
            >
              <h3 className="font-semibold text-lg">{c.title}</h3>
              <p className="mt-2 text-sm text-white/70">
                Program alignment, required controls, and evidence. Access
                available upon request.
              </p>
              <div className="mt-4 flex gap-3">
                <Link
                  to={`/compliance/${c.slug}`}
                  className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
                >
                  View
                </Link>
                <Link
                  to="/trust"
                  className="rounded-md border border-white/20 px-4 py-2 text-sm font-semibold text-white/80 hover:bg-white/5"
                >
                  Request evidence
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container mx-auto py-8 sm:py-12">
        <h2 className="text-2xl sm:text-3xl font-bold">Reports</h2>
        <p className="mt-2 text-white/70">
          Pentest, SOC 2, and security documents.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {reportItems.map((r) => {
            const slug = r.path.split("/").filter(Boolean).pop();
            const file = docs && slug ? docs[slug] : "";
            return (
              <div
                key={r.path}
                className="rounded-xl border border-border/60 bg-card/40 p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-lg">{r.title}</h3>
                    <p className="mt-1 text-sm text-white/70">{r.subtitle}</p>
                  </div>
                  <span
                    className="h-2 w-2 mt-2 rounded-full bg-emerald-400"
                    aria-hidden
                  />
                </div>
                <div className="mt-4 flex gap-3">
                  <Link
                    to={r.path}
                    className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
                  >
                    Get access
                  </Link>
                  {file ? (
                    <a
                      href={`/documents/${file}`}
                      className="rounded-md border border-white/20 px-4 py-2 text-sm font-semibold text-white/80 hover:bg-white/5"
                      download
                    >
                      Download PDF
                    </a>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
