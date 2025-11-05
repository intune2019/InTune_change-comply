import { Link } from "react-router-dom";

export default function DPA() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">Legal — Data Processing Agreement (AGR-DPA-001)</p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">Data Processing Agreement (DPA)</h1>
        <p className="mt-3 text-white/70">This DPA forms part of the Master Services Agreement and governs processing of personal data on behalf of the Customer in compliance with GDPR, CCPA and other applicable laws.</p>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Scope</h2>
          <p className="mt-2 text-white/70">We act as a Processor when providing the Services. The Customer is the Controller. Annexes describe subject matter, duration, nature and purpose of processing, the types of personal data and categories of data subjects.</p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Security Measures</h2>
          <p className="mt-2 text-white/70">We maintain technical and organizational measures including encryption at rest and in transit, access controls, logging and monitoring, vulnerability management, business continuity and disaster recovery.</p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Subprocessors</h2>
          <p className="mt-2 text-white/70">We engage vetted Subprocessors under written agreements imposing data protection obligations no less protective than those set forth herein. A current list can be requested via the Trust Center.</p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">International Transfers</h2>
          <p className="mt-2 text-white/70">Transfers outside the EEA/UK/Switzerland are performed under the EU/UK Standard Contractual Clauses or other appropriate safeguards, with supplementary measures as needed.</p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Audit & Assistance</h2>
          <p className="mt-2 text-white/70">We will make available information necessary to demonstrate compliance and allow for audits by the Customer or an independent auditor under confidentiality. We assist with data subject requests and DPIAs where appropriate.</p>
        </section>

        <div className="mt-8 flex gap-3">
          <Link to="/legal/overview" className="rounded-md border border-white/20 px-4 py-2 text-sm font-semibold text-white/80">Back to Legal</Link>
          <Link to="/trust" className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Request signed DPA</Link>
        </div>
      </div>
    </div>
  );
}
