import { Link } from "react-router-dom";

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border/60 bg-card/40 p-4 text-center">
      <div className="text-2xl font-extrabold">{value}</div>
      <div className="text-xs uppercase tracking-wider text-white/60">
        {label}
      </div>
    </div>
  );
}

export default function Security() {
  return (
    <div className="bg-background">
      <section className="container mx-auto py-14 sm:py-20">
        <p className="text-sm uppercase tracking-[0.25em] text-white/60">
          Trust & Security
        </p>
        <h1 className="mt-3 pt-[17px] text-4xl sm:text-6xl font-extrabold leading-tight">
          Security built in.
          <span className="block bg-gradient-to-r from-[#CB5EEE] to-[#4BE1EC] bg-clip-text text-transparent py-[9px] pb-[42px]">
            Compliance by design.
          </span>
        </h1>
        <p className="-mt-3 mr-[11px] max-w-2xl text-white/70">
          We protect your data with modern encryption, secure SDLC, continuous
          monitoring, and rigorous controls. Explore our policies, reports, and
          certifications in the Trust Center.
        </p>
        <div className="mt-8 flex flex-wrap gap-3" />
        <img
          loading="lazy"
          src="https://cdn.builder.io/api/v1/image/assets%2F8bc89232e7814ef9ad3abdef1e9005e5%2F56bdaf8fbfcc47b791bbcdd6e5d2fc0e"
          className="w-full overflow-hidden pt-[15px]"
          style={{
            aspectRatio: "3.57",
            objectFit: "contain",
            objectPosition: "center",
            minHeight: "25px",
            minWidth: "20px",
            maxWidth: "1460px",
            margin: "-116px 32px -215px -3px",
          }}
        />
      </section>

      <section className="container mx-auto py-8 sm:py-12">
        <div className="grid gap-4 sm:grid-cols-3">
          <Stat label="Uptime" value=">99.9%" />
          <Stat label="Encryption" value="AES‑256 + TLS 1.3" />
          <Stat label="Coverage" value="SOC 2 | GDPR | ISO" />
        </div>
      </section>

      <section className="container mx-auto py-12 sm:py-16">
        <h2 className="text-2xl sm:text-3xl font-bold">Compliance</h2>
        <p className="my-2 mb-[31px] text-white/70">
          Mappings and attestations for partner programs.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {[
            { title: "Microsoft ISV", slug: "microsoft-isv" },
            { title: "IONOS ISV DCD", slug: "ionos-isv-dcd" },
            {
              title: "Odoo Enterprise Systems I Strategic Integration Partner",
              slug: "odoo-partner",
            },
            { title: "Gusto Payroll Partner", slug: "gusto-payroll-partner" },
            { title: "SAM.gov Federal Contractor", slug: "sam-gov" },
            { title: "SBA / VOSB Veteran‑Owned", slug: "sba-vosb" },
            { title: "KYC / KYB / AML", slug: "kyc-kyb-aml" },
          ].map((p) => (
            <div
              key={p.slug}
              className="rounded-xl border border-border/60 bg-card/40 p-6"
            >
              <h3 className="font-semibold text-lg">
                {p.slug === "odoo-partner" ? <p>{p.title}</p> : p.title}
              </h3>
              <p className="mt-2 text-sm text-white/70">
                Program alignment, required controls, and evidence. Access
                available upon request.
              </p>
              <div className="mt-4 flex gap-3">
                <Link
                  to={`/compliance/${p.slug}`}
                  className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
                >
                  View
                </Link>
                <Link
                  to="/trust"
                  className="rounded-md border border-white/20 px-4 py-2 text-sm font-semibold text-white/80 hover:bg-white/5"
                >
                  Request evidence
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container mx-auto py-12 sm:py-16">
        <h2 className="text-2xl sm:text-3xl font-bold">Reports</h2>
        <p className="mt-2 text-white/70">Pentest, SOC 2, and security docs.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            {
              title: "Pentest Report",
              subtitle: "Auditor: Bugcrowd Inc.",
              slug: "pentest-report",
            },
            {
              title: "SOC 2 Report",
              subtitle: "Auditor: Linford & Co LLP",
              slug: "soc2-report",
            },
          ].map((r) => (
            <div
              key={r.slug}
              className="rounded-xl border border-border/60 bg-card/40 p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-semibold text-lg">{r.title}</h3>
                  <p className="mt-1 text-sm text-white/70">{r.subtitle}</p>
                </div>
                <span
                  className="h-2 w-2 mt-2 rounded-full bg-emerald-400"
                  aria-hidden
                />
              </div>
              <div className="mt-4">
                <Link
                  to={`/legal/${r.slug}`}
                  className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
                >
                  Get access
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
