import { Link } from "react-router-dom";

export default function ConsumerTransparencyPolicy() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">
          Legal — Policy (POL-COM-059)
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">
          Consumer-Facing Transparency and Call Disclosure Policy
        </h1>
        <p className="mt-3 text-white/70">
          Ensure on-call disclosures align with website privacy, data rights,
          cookies, security statements, accessibility, whistleblower assurances,
          and modern slavery commitments.
        </p>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Scope</h2>
          <p className="mt-2 text-white/70">
            All live communications with prospects, consumers, and clients.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Policy Statements</h2>

          <h3 className="mt-4 text-lg font-medium">Consistency</h3>
          <p className="mt-2 text-white/70">
            Disclosures provided during calls must be substantively consistent
            with public website statements.
          </p>

          <h3 className="mt-4 text-lg font-medium">Data Rights</h3>
          <p className="mt-2 text-white/70">
            Agents provide instructions for exercising data rights and refer to
            the DPO contact. Document any DSAR initiation and route through
            PRC-PRV-024.
          </p>

          <h3 className="mt-4 text-lg font-medium">Recording Notice</h3>
          <p className="mt-2 text-white/70">
            Clearly state recording practices; provide alternatives where
            feasible.
          </p>

          <h3 className="mt-4 text-lg font-medium">Marketing Opt-Outs</h3>
          <p className="mt-2 text-white/70">
            Honor opt-out requests immediately; record preference center
            updates.
          </p>

          <h3 className="mt-4 text-lg font-medium">Accessibility</h3>
          <p className="mt-2 text-white/70">
            Offer reasonable accommodations; document and fulfill within
            reasonable timelines.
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
