import { Link } from "react-router-dom";

export default function NonProfit() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">
          Compliance — Non‑Profit
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">
          Non‑Profit Compliance
        </h1>
        <p className="mt-3 text-white/70">
          Guidance for charities and non‑profits: donor privacy, grant
          accounting, transparency and reporting best practices.
        </p>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Key Areas</h2>
          <ul className="mt-2 list-disc pl-6 text-white/70">
            <li>Donor data protection and consent management.</li>
            <li>Grant accounting and audit-ready records.</li>
            <li>Transparency reporting and public disclosure.</li>
            <li>Fiscal sponsorship and fund management controls.</li>
          </ul>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Templates</h2>
          <ul className="mt-2 list-disc pl-6 text-white/70">
            <li>Grant reporting template</li>
            <li>Donor consent and opting template</li>
            <li>Financial reconciliation checklist</li>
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
            Request Non‑Profit Package
          </Link>
        </div>
      </div>
    </div>
  );
}
