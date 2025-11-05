import { Link } from "react-router-dom";

export default function BusinessContinuity() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">
          Legal — Business Continuity (POL-OPS-012)
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">
          Business Continuity & Disaster Recovery Plan
        </h1>
        <p className="mt-3 text-white/70">
          Ensures availability of critical services, clear activation
          procedures, and timely recovery after disruptive events. Aligned with
          risk assessments and regulatory expectations.
        </p>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Objectives</h2>
          <p className="mt-2 text-white/70">
            Maintain critical operations, protect client data, communicate with
            stakeholders, and restore services within defined RTO and RPO
            targets.
          </p>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Activation & Escalation</h2>
          <p className="mt-2 text-white/70">
            Activation criteria, roles, responsibilities, and communication
            channels are documented. The Incident Response Team (IRT)
            coordinates with executive leadership during activations and
            maintains an up-to-date contact roster.
          </p>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">
            Recovery Objectives & Testing
          </h2>
          <p className="mt-2 text-white/70">
            Target RTO &lt; 24 hours and RPO &lt; 1 hour for critical systems
            where applicable. Annual full failover drills and quarterly tabletop
            exercises validate procedures. All tests are documented and
            corrective actions tracked.
          </p>
        </section>

        <div className="mt-8 flex gap-3">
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
