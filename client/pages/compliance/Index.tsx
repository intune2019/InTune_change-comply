import { Link } from "react-router-dom";

const sectors = [
  {
    title: "Financial Services",
    path: "/compliance/financial-services",
    desc: "Banking, lending, payments: controls, audits and evidence.",
  },
  {
    title: "Compliance Frameworks",
    path: "/compliance/compliance-frameworks",
    desc: "SOC 2, ISO 27001, NIST, GDPR mappings and templates.",
  },
  {
    title: "Financial Jurisdiction",
    path: "/compliance/financial-jurisdiction",
    desc: "Regulatory requirements by country and federal programs.",
  },
  {
    title: "Non‑Profit",
    path: "/compliance/non-profit",
    desc: "Grant reporting, donor privacy, and financial transparency.",
  },
  {
    title: "Tech / Software & Open Source",
    path: "/compliance/tech-software-open-source",
    desc: "Secure SDLC, OSS licensing, and supply chain security.",
  },
];

export default function ComplianceIndex() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">
          Compliance — Module
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">
          Compliance Hub
        </h1>
        <p className="mt-3 text-white/70">
          One stop center for program mappings, controls, evidence templates,
          and partner attestations. Choose a sector to view tailored guidance
          and artifacts.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {sectors.map((s) => (
            <Link
              key={s.path}
              to={s.path}
              className="rounded-lg border border-border/60 bg-card/40 p-6 hover:scale-[1.01] transition"
            >
              <div className="font-semibold text-lg">{s.title}</div>
              <div className="text-sm text-white/70 mt-2">{s.desc}</div>
              <div className="mt-4 text-sm text-accent underline">Open →</div>
            </Link>
          ))}
        </div>

        <div className="mt-12">
          <div className="rounded-2xl border border-border/60 bg-card/40 p-6 flex items-center justify-between gap-4">
            <div>
              <div className="font-semibold text-lg">
                Need a custom mapping?
              </div>
              <p className="text-sm text-white/70">
                We can produce tailored evidence packages and questionnaires for
                auditors and partners.
              </p>
            </div>
            <Link
              to="/trust"
              className="rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
            >
              Request Mapping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
