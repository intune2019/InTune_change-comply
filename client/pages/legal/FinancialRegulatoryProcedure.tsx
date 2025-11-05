import { Link } from "react-router-dom";

export default function FinancialRegulatoryProcedure() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">
          Legal — Procedure (PRC-COM-057)
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">
          Financial Regulatory Mapping Procedure and Matrix
        </h1>
        <p className="mt-3 text-white/70">
          Step-by-step process for mapping regulatory requirements to internal
          controls and maintaining compliance matrix.
        </p>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Procedure Steps</h2>

          <div className="mt-4 space-y-4">
            <div className="border-l-4 border-accent pl-4">
              <h3 className="font-semibold">
                1. Service/Script Identification
              </h3>
              <p className="text-white/70">
                Identify service or script; determine relevant obligation areas
              </p>
            </div>

            <div className="border-l-4 border-accent pl-4">
              <h3 className="font-semibold">2. Policy Mapping</h3>
              <p className="text-white/70">
                Map to existing policies: privacy, information security,
                complaint handling, QA, AML/KYC, tax confidentiality
              </p>
            </div>

            <div className="border-l-4 border-accent pl-4">
              <h3 className="font-semibold">3. Control Definition</h3>
              <p className="text-white/70">
                Define controls: disclosures, consent prompts, verification
                levels, documentation and retention, approval requirements, QA
                checks
              </p>
            </div>

            <div className="border-l-4 border-accent pl-4">
              <h3 className="font-semibold">4. Validation</h3>
              <p className="text-white/70">
                Validate by Compliance and Legal; publish updated matrix and
                notify stakeholders
              </p>
            </div>

            <div className="border-l-4 border-accent pl-4">
              <h3 className="font-semibold">5. Evidence Documentation</h3>
              <p className="text-white/70">
                Update audit trails, training content, and website statements
                for alignment
              </p>
            </div>
          </div>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Output</h2>
          <p className="mt-2 text-white/70">
            Versioned matrix with control owners, evidence paths, and test
            frequency.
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
