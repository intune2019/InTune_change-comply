import { Link } from "react-router-dom";

export default function FinancialRegulatoryMapping() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">
          Legal — Policy (POL-COM-056)
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">
          Financial Services Regulatory Mapping and Control Overlay Policy
        </h1>
        <p className="mt-3 text-white/70">
          Map applicable financial, privacy, and communications obligations to
          In.Tune controls, ensuring that advisory, treasury, tax, and
          compliance services operate within a documented control framework
          beyond ISO/NIST.
        </p>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Scope</h2>
          <p className="mt-2 text-white/70">
            All service lines, including advisory discussions that reference
            rates, fees, repayment characteristics, deposits, credit
            recommendations, collections-like workflows, or taxpayer data.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Policy Statements</h2>

          <h3 className="mt-4 text-lg font-medium">Control Catalog</h3>
          <p className="mt-2 text-white/70">
            Maintain a living control matrix that links each requirement domain
            to internal policies, procedures, and evidence sources.
          </p>

          <h3 className="mt-4 text-lg font-medium">Design Reviews</h3>
          <p className="mt-2 text-white/70">
            New products or scripts undergo Compliance design review against the
            control matrix before launch.
          </p>

          <h3 className="mt-4 text-lg font-medium">Change Management</h3>
          <p className="mt-2 text-white/70">
            Regulatory changes are tracked by Compliance; matrix updated;
            impacted scripts, training, and disclosures amended.
          </p>

          <h3 className="mt-4 text-lg font-medium">Testing & Assurance</h3>
          <p className="mt-2 text-white/70">
            Internal Audit and QA test key controls quarterly; deficiencies
            tracked to closure.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">
            Regulatory Framework Coverage
          </h2>
          <ul className="mt-2 list-disc pl-6 text-white/70">
            <li>Truth in Lending Act (TILA) & Regulation Z</li>
            <li>Fair Debt Collection Practices Act (FDCPA)</li>
            <li>Gramm-Leach-Bliley Act (GLBA) Safeguards & Privacy Rule</li>
            <li>IRS 7216 confidentiality rules for tax preparers</li>
            <li>CFPB and FDIC consumer protection requirements</li>
            <li>FINRA/SEC compliance for securities-related activities</li>
            <li>FFIEC Call Center Guidance for banking operations</li>
            <li>NIST 800-53/171 overlays for federal work</li>
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Required Artifacts</h2>
          <ul className="mt-2 list-disc pl-6 text-white/70">
            <li>Regulatory control matrix</li>
            <li>Change log</li>
            <li>Impact assessments</li>
            <li>Training acknowledgments</li>
          </ul>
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
