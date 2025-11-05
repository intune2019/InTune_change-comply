import { Link } from "react-router-dom";

export default function IndustryOversightPolicy() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">
          Legal — Policy (POL-IND-060)
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">
          Industry-Specific Oversight and Registration Policy
        </h1>
        <p className="mt-3 text-white/70">
          Govern activities that may implicate securities, banking, or federal
          contracting overlays; define pre-clearance and supervision where
          relevant.
        </p>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Scope</h2>
          <p className="mt-2 text-white/70">
            Any service line or communication that tangentially touches
            securities-like activity, bank-partnered services, or federal data.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Policy Statements</h2>

          <h3 className="mt-4 text-lg font-medium">Pre-Clearance</h3>
          <p className="mt-2 text-white/70">
            Activities with securities characteristics require Compliance
            pre-clearance and adherence to applicable supervisory rules.
          </p>

          <h3 className="mt-4 text-lg font-medium">Banking Interfaces</h3>
          <p className="mt-2 text-white/70">
            When acting in bank-facing roles, apply call authentication,
            privacy, and secure communications controls consistent with
            call-center guidance and ISMS.
          </p>

          <h3 className="mt-4 text-lg font-medium">Federal Overlays</h3>
          <p className="mt-2 text-white/70">
            For engagements involving federal information, apply the designated
            control overlays, export control screening, and incident reporting
            standards; validate subcontractor compliance.
          </p>

          <h3 className="mt-4 text-lg font-medium">Training</h3>
          <p className="mt-2 text-white/70">
            Role-based training required before participating in regulated
            engagements.
          </p>

          <h3 className="mt-4 text-lg font-medium">Vendor Controls</h3>
          <p className="mt-2 text-white/70">
            Confirm third parties engaged for these activities meet oversight
            standards; maintain evidence of due diligence.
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
