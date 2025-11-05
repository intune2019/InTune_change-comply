import { Link } from "react-router-dom";

export default function IONOSISV() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">
          Legal — Partner
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">
          IONOS ISV / DCD Mapping
        </h1>
        <p className="mt-3 text-white/70">
          Details the Data Center Declaration (DCD) and ISV integration
          requirements for IONOS, including secure deployment, monitoring, and
          evidence for audits.
        </p>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Key Requirements</h2>
          <ul className="mt-2 list-disc pl-6 text-white/70">
            <li>
              Network segmentation and secure configuration of cloud resources.
            </li>
            <li>Monitoring and alerting of critical services.</li>
            <li>
              Data handling and access controls aligned to IONOS requirements.
            </li>
          </ul>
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
