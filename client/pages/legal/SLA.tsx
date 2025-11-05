import { Link } from "react-router-dom";

export default function SLA() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">Legal — Service Level Agreement (AGR-SLA-001)</p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">Service Level Agreement (SLA)</h1>
        <p className="mt-3 text-white/70">This SLA describes uptime commitments, support response times, and service credits applicable to the Services.</p>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Uptime Commitment</h2>
          <p className="mt-2 text-white/70">We target monthly uptime of 99.9% across core services, excluding planned maintenance and force majeure events. Status and historical uptime are available upon request.</p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Support Response</h2>
          <ul className="mt-2 list-disc pl-6 text-white/70">
            <li>P1 (Critical outage): response within 1 hour, 24x7</li>
            <li>P2 (Degraded performance): response within 4 business hours</li>
            <li>P3 (General issue): response within 1 business day</li>
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Service Credits</h2>
          <p className="mt-2 text-white/70">If uptime falls below the commitment, the Customer may be eligible for service credits as a percentage of the monthly fee, upon written request within 30 days of the incident.</p>
        </section>

        <div className="mt-8 flex gap-3">
          <Link to="/legal/overview" className="rounded-md border border-white/20 px-4 py-2 text-sm font-semibold text-white/80">Back to Legal</Link>
          <Link to="/trust" className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Request uptime report</Link>
        </div>
      </div>
    </div>
  );
}
