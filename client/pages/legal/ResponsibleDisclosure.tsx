import { Link } from "react-router-dom";

export default function ResponsibleDisclosure() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">Security — Responsible Disclosure</p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">Responsible Disclosure / Bug Bounty</h1>
        <p className="mt-3 text-white/70">We welcome vulnerability reports from security researchers. Do not exploit or access data that is not yours. We will not pursue legal action for good‑faith research that follows these guidelines.</p>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Scope</h2>
          <p className="mt-2 text-white/70">Production web applications, APIs, and public cloud infrastructure owned by In.Tune & Associates Inc. are in scope. Social engineering and physical attacks are out of scope.</p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Safe Harbor</h2>
          <p className="mt-2 text-white/70">If you make a good‑faith effort to comply with this policy when reporting a security issue, we will consider your research authorized, will not pursue civil action, and will work with you to understand and resolve the issue quickly.</p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">How to Report</h2>
          <p className="mt-2 text-white/70">Email <a className="text-accent underline" href="mailto:security@trustintune.com">security@trustintune.com</a> with detailed steps to reproduce, affected components, and impact. Please allow us reasonable time to remediate before public disclosure.</p>
        </section>

        <div className="mt-8 flex gap-3">
          <Link to="/legal/overview" className="rounded-md border border-white/20 px-4 py-2 text-sm font-semibold text-white/80">Back to Legal</Link>
          <Link to="/trust" className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Request acknowledgment</Link>
        </div>
      </div>
    </div>
  );
}
