import { Link } from "react-router-dom";

export default function MicrosoftISV() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">
          Legal — Partner
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">
          Microsoft ISV Mapping
        </h1>
        <p className="mt-3 text-white/70">
          This page outlines the controls, evidence, and configuration
          requirements to onboard and maintain Microsoft ISV partner status,
          including compliance controls and recommended artifacts.
        </p>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Required Controls</h2>
          <ul className="mt-2 list-disc pl-6 text-white/70">
            <li>SOC 2 or equivalent audit readiness for security controls.</li>
            <li>
              Secure API authentication and authorization for integrations.
            </li>
            <li>
              Data residency and encryption configuration where required by the
              program.
            </li>
          </ul>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Suggested Evidence</h2>
          <ul className="mt-2 list-disc pl-6 text-white/70">
            <li>Control matrix mapping to Microsoft checklist.</li>
            <li>SOC 2 report or third‑party audit summary.</li>
            <li>Penetration test summary and remediation evidence.</li>
          </ul>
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
