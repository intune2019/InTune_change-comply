import { Link } from "react-router-dom";

export default function ComplianceFrameworks() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">
          Compliance — Frameworks
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">
          Frameworks & Mappings
        </h1>
        <p className="mt-3 text-white/70">
          SOC 2, ISO 27001, NIST CSF, PCI, GDPR — mappings and controls that
          help you demonstrate compliance across standards.
        </p>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Available Mappings</h2>
          <ul className="mt-2 list-disc pl-6 text-white/70">
            <li>SOC 2 Trust Services Criteria mapping</li>
            <li>ISO/IEC 27001 control mapping</li>
            <li>NIST CSF to SOC/ISO crosswalk</li>
            <li>GDPR Article mapping and DPIA guidance</li>
          </ul>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">How to use</h2>
          <p className="mt-2 text-white/70">
            Choose a framework, generate a control matrix, and attach evidence.
            We provide templates for control owners to collect artifacts and for
            auditors to validate evidence.
          </p>
        </section>

        <div className="mt-8 flex gap-3">
          <Link
            to="/trust"
            className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
          >
            Generate Mapping
          </Link>
          <Link
            to="/compliance"
            className="rounded-md border border-white/20 px-4 py-2 text-sm font-semibold text-white/80"
          >
            Back to Compliance Hub
          </Link>
        </div>
      </div>
    </div>
  );
}
