import { Link } from "react-router-dom";

export default function SAMgov() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">
          Legal — Federal
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">
          SAM.gov Federal Contractor
        </h1>
        <p className="mt-3 text-white/70">
          Information and requirements for operating as a U.S. federal
          contractor, including SAM.gov registration, CAGE code, and compliance
          with federal acquisition regulations.
        </p>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Registration & Evidence</h2>
          <p className="mt-2 text-white/70">
            Maintain active SAM registration, provide CAGE code documentation,
            and preserve audit-ready records for federal contracts.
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
