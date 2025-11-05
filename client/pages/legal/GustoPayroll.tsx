import { Link } from "react-router-dom";

export default function GustoPayroll() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">
          Legal — Partner
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">
          Gusto Payroll Partner
        </h1>
        <p className="mt-3 text-white/70">
          This page outlines payroll integration, data flows, and compliance
          requirements when integrating Gusto payroll services, including secure
          transfer of payroll data and evidence requirements for payroll audits.
        </p>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Data Flows & Controls</h2>
          <p className="mt-2 text-white/70">
            Ensure payroll exports are encrypted in transit, access to payroll
            data is tightly controlled, and retention aligns with local labor
            laws.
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
