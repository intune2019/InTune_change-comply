import { Link } from "react-router-dom";

export default function TechSoftwareOpenSource() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">
          Compliance — Tech & OSS
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">
          Tech / Software & Open Source
        </h1>
        <p className="mt-3 text-white/70">
          Secure development lifecycle, dependency and supply‑chain security,
          and open source licensing compliance guidance for software teams.
        </p>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Secure SDLC</h2>
          <ul className="mt-2 list-disc pl-6 text-white/70">
            <li>Threat modeling and secure design</li>
            <li>Static and dynamic analysis integrations</li>
            <li>Dependency scanning and SBOM generation</li>
            <li>Release controls and signed artifacts</li>
          </ul>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Open Source Compliance</h2>
          <p className="mt-2 text-white/70">
            Guidance to manage OSS licenses, contributor CLAs, and
            export/compliance considerations when combining OSS with proprietary
            code.
          </p>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">
            Recommended Controls & Artifacts
          </h2>
          <ul className="mt-2 list-disc pl-6 text-white/70">
            <li>SBOM and dependency license report</li>
            <li>Code review and PR workflow evidence</li>
            <li>Vulnerability triage and remediation records</li>
          </ul>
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
            Request SDLC Package
          </Link>
        </div>
      </div>
    </div>
  );
}
