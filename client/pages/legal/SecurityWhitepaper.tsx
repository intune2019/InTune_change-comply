import { Link } from "react-router-dom";

export default function SecurityWhitepaper() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">
          Legal — Reports
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">
          Security Whitepaper
        </h1>
        <p className="mt-3 text-white/70">
          An overview of our security program, architecture, and controls.
          Download to review technical details, encryption, and incident
          response practices.
        </p>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Overview</h2>
          <p className="mt-2 text-white/70">
            Our security program is built around defense-in-depth, including
            secure design, code reviews, automated testing, and third-party
            audits.
          </p>
        </section>

        <section className="mt-6">
          <h2 className="text-xl font-semibold">Contents</h2>
          <ul className="mt-2 list-disc pl-6 text-white/70">
            <li>Architecture & network segmentation</li>
            <li>Encryption & key management</li>
            <li>Vulnerability management & pentesting</li>
            <li>Incident response & RBAC</li>
          </ul>
        </section>

        <div className="mt-8 flex gap-3">
          <Link
            to="#"
            className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
          >
            Download Whitepaper (PDF)
          </Link>
          <Link
            to="/trust"
            className="rounded-md border border-white/20 px-4 py-2 text-sm font-semibold text-white/80"
          >
            Open Trust Center
          </Link>
        </div>
      </div>
    </div>
  );
}
