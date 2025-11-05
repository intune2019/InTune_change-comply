import { Link } from "react-router-dom";

export default function FinancialJurisdiction() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">
          Compliance — Jurisdiction
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">
          Financial Jurisdiction Guidance
        </h1>
        <p className="mt-3 text-white/70">
          Regulatory obligations vary by country and program. This hub provides
          jurisdictional checklists and mappings for US, UK, EU, and selected
          federal programs such as SAM.gov.
        </p>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Featured Jurisdictions</h2>
          <ul className="mt-2 list-disc pl-6 text-white/70">
            <li>
              United States — Federal contractor requirements (SAM.gov),
              FINRA/SEC considerations
            </li>
            <li>European Union — PSD2, GDPR implications for payments</li>
            <li>
              United Kingdom — FCA rules and financial services compliance
            </li>
            <li>
              International — Cross-border data transfer considerations and
              local filings
            </li>
          </ul>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Compliance Steps</h2>
          <ol className="mt-2 list-decimal pl-6 text-white/70">
            <li>Identify licensing and registration requirements.</li>
            <li>Map controls to regulator expectations.</li>
            <li>Establish ongoing reporting and monitoring.</li>
            <li>Maintain up-to-date documentation for audits.</li>
          </ol>
        </section>

        <div className="mt-8 flex gap-3">
          <Link
            to="/compliance"
            className="rounded-md border border-white/20 px-4 py-2 text-sm font-semibold text-white/80"
          >
            Back to Compliance Hub
          </Link>
          <Link
            to="/trust"
            className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
          >
            Request Jurisdiction Mapping
          </Link>
        </div>
      </div>
    </div>
  );
}
