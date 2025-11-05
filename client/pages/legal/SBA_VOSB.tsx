import { Link } from "react-router-dom";

export default function SBAVOSB() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">
          Legal — Certification
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">
          SBA / VOSB (Veteran‑Owned Small Business)
        </h1>
        <p className="mt-3 text-white/70">
          Guidance and documentation for Veteran‑Owned Small Business (VOSB)
          certification and SBA filing, including recommended evidence and
          validation steps.
        </p>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Documentation</h2>
          <p className="mt-2 text-white/70">
            Collect registration documents, verification letters, and any
            supporting affidavits required by SBA guidelines.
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
