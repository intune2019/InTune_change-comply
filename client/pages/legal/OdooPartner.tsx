import { Link } from "react-router-dom";

export default function OdooPartner() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">
          Legal — Partner
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">
          Odoo Partner Attestation
        </h1>
        <p className="mt-3 text-white/70">
          Guidance and attestation requirements for Odoo partners. This covers
          document expectations when integrating with Odoo on‑premise, including
          evidence synchronization and approval workflows.
        </p>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Integration Considerations</h2>
          <p className="mt-2 text-white/70">
            When connecting to Odoo on‑premise, secure the integration with
            mutual TLS or API token policies, and ensure data mapping follows
            customer consent and privacy requirements.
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
