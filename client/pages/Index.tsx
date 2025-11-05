import { Link } from "react-router-dom";

export default function Index() {
  return (
    <div className="bg-background">
      <section className="relative overflow-hidden">
        <div className="container mx-auto py-16 sm:py-20">
          <div className="max-w-3xl">
            <p className="uppercase tracking-[0.25em] text-xs text-white/60">
              Strategy | Treasury | Compliance
            </p>
            <h1 className="mt-4 text-4xl sm:text-6xl font-extrabold leading-tight">
              Financial Clarity
              <span className="block text-white/80">Compliance simplified</span>
            </h1>
            <p className="mt-5 text-lg text-white/70 max-w-2xl">
              Tailored financial infrastructure built with precision and powered
              by technology. Fractional CFO, tailored financial modeling, and
              enterprise-ready compliance.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/security"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow hover:opacity-90 transition"
              >
                Security & Trust
              </Link>
              <Link
                to="/trust"
                className="inline-flex items-center gap-2 rounded-md border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:bg-white/5 transition"
              >
                Trust Center
              </Link>
            </div>
          </div>
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 opacity-40"
        >
          <div className="absolute -left-32 top-0 h-64 w-64 rounded-full bg-gradient-to-br from-[#CB5EEE]/60 to-[#4BE1EC]/60 blur-3xl" />
          <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-gradient-to-tr from-[#4BE1EC]/50 to-[#CB5EEE]/50 blur-3xl" />
        </div>
      </section>

      <section className="container mx-auto py-8 sm:py-12">
        <div className="grid gap-4 sm:grid-cols-4">
          {[
            { label: "Compliance Assured", icon: "✅" },
            { label: "Real‑time Insights", icon: "⚡" },
            { label: "Advanced Analytics", icon: "📊" },
            { label: "Growth Orchestration", icon: "🚀" },
          ].map((f) => (
            <div
              key={f.label}
              className="rounded-lg border border-border/60 bg-card/40 p-5"
            >
              <div className="text-2xl" aria-hidden>
                {f.icon}
              </div>
              <div className="mt-2 font-medium">{f.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="container mx-auto py-12 sm:py-16">
        <h2 className="text-2xl sm:text-3xl font-bold">
          Provided Platform Capabilities
        </h2>
        <p className="mt-2 text-white/70">
          Explore our compliant workflows and reporting.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            {
              title: "GAAP & IFRS Alignment",
              desc: "Compliant record accounting.",
            },
            {
              title: "Resource Alignment",
              desc: "Plan, allocate, and report with confidence.",
            },
            {
              title: "Dynamic Reporting",
              desc: "On‑demand financial insights.",
            },
          ].map((c) => (
            <div
              key={c.title}
              className="rounded-xl border border-border/60 bg-card/40 p-6"
            >
              <h3 className="font-semibold text-lg">{c.title}</h3>
              <p className="mt-2 text-sm text-white/70">{c.desc}</p>
              <div className="mt-4">
                <Link
                  to="/trust"
                  className="text-sm text-accent underline underline-offset-4"
                >
                  View in Trust Center →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
