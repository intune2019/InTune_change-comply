import { Link } from "react-router-dom";

export function PentestReport() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-3xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">
          Reports — Pentest
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">
          Pentest Report
        </h1>
        <p className="mt-3 text-white/70">
          Auditor: Bugcrowd Inc. Request access to receive the full report under
          NDA.
        </p>
        <div className="mt-6 flex gap-3">
          <Link
            to="#"
            className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
          >
            Request Access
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

export function SOC2Report() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-3xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">
          Reports — SOC 2
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">
          SOC 2 Type II Report
        </h1>
        <p className="mt-3 text-white/70">
          Auditor: Linford & Co LLP. Access provided under NDA and data
          processing agreements.
        </p>
        <div className="mt-6 flex gap-3">
          <Link
            to="#"
            className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
          >
            Request Access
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
