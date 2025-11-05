import { Link } from "react-router-dom";

export default function CommunicationsQAProcedure() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">
          Legal — Procedure (PRC-QA-055)
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">
          Communications QA Procedure and Scorecard Standards
        </h1>
        <p className="mt-3 text-white/70">
          Step-by-step process for quality assurance monitoring and scoring of
          client communications.
        </p>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Procedure Steps</h2>

          <div className="mt-4 space-y-4">
            <div className="border-l-4 border-accent pl-4">
              <h3 className="font-semibold">1. Monthly Sample Selection</h3>
              <p className="text-white/70">
                Pull monthly sample set per agent and per queue, ensuring topic
                diversity
              </p>
            </div>

            <div className="border-l-4 border-accent pl-4">
              <h3 className="font-semibold">2. Scorecard Evaluation</h3>
              <p className="text-white/70">
                Evaluate with scorecard: consent, identification, disclosures,
                accuracy, boundaries, documentation, professionalism,
                accessibility
              </p>
            </div>

            <div className="border-l-4 border-accent pl-4">
              <h3 className="font-semibold">3. Documentation</h3>
              <p className="text-white/70">
                Record scores, comments, and corrective actions; agent sign-off
                required
              </p>
            </div>

            <div className="border-l-4 border-accent pl-4">
              <h3 className="font-semibold">4. Analysis</h3>
              <p className="text-white/70">
                Aggregate metrics; trend analysis; feed insights to Training and
                Change Management
              </p>
            </div>

            <div className="border-l-4 border-accent pl-4">
              <h3 className="font-semibold">5. Validation</h3>
              <p className="text-white/70">
                Validate remediation by re-sampling within 30 days
              </p>
            </div>
          </div>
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
