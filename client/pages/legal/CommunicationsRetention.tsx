import { Link } from "react-router-dom";

export default function CommunicationsRetention() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">
          Legal — Policy (POL-REC-061)
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">
          Communications Records Retention Schedule
        </h1>
        <p className="mt-3 text-white/70">
          Define retention and disposal requirements for call recordings, call
          notes, emails, chats, SMS, and associated disclosures.
        </p>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Scope</h2>
          <p className="mt-2 text-white/70">
            All communications records tied to client or consumer interactions.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Policy Statements</h2>

          <h3 className="mt-4 text-lg font-medium">Retention</h3>
          <p className="mt-2 text-white/70">
            Minimum periods by record type; longer for investigations,
            complaints, or litigation holds.
          </p>

          <h3 className="mt-4 text-lg font-medium">Protection</h3>
          <p className="mt-2 text-white/70">
            Encrypt at rest and in transit; role-based access; audit logs
            maintained.
          </p>

          <h3 className="mt-4 text-lg font-medium">Disposal</h3>
          <p className="mt-2 text-white/70">
            Secure destruction consistent with NIST 800-88 style media
            sanitization where applicable.
          </p>

          <h3 className="mt-4 text-lg font-medium">Holds</h3>
          <p className="mt-2 text-white/70">
            Legal or regulatory holds override normal disposal timelines;
            Compliance manages release.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">
            Retention Schedule by Record Type
          </h2>
          <div className="mt-4 space-y-3">
            <div className="border border-border/40 rounded-lg p-4">
              <h4 className="font-semibold">Call Recordings</h4>
              <p className="text-white/70">
                7 years (financial services compliance); indefinite for
                litigation holds
              </p>
            </div>
            <div className="border border-border/40 rounded-lg p-4">
              <h4 className="font-semibold">Call Notes & Summaries</h4>
              <p className="text-white/70">
                7 years minimum; tagged with customer ID and interaction type
              </p>
            </div>
            <div className="border border-border/40 rounded-lg p-4">
              <h4 className="font-semibold">Email Communications</h4>
              <p className="text-white/70">
                7 years for business communications; 2 years for general
                inquiries
              </p>
            </div>
            <div className="border border-border/40 rounded-lg p-4">
              <h4 className="font-semibold">Chat & SMS Logs</h4>
              <p className="text-white/70">
                3 years minimum; 7 years for financial transaction discussions
              </p>
            </div>
            <div className="border border-border/40 rounded-lg p-4">
              <h4 className="font-semibold">Disclosure Records</h4>
              <p className="text-white/70">
                7 years; must include customer acknowledgment where applicable
              </p>
            </div>
            <div className="border border-border/40 rounded-lg p-4">
              <h4 className="font-semibold">Complaint Files</h4>
              <p className="text-white/70">
                10 years including all related communications and remediation
              </p>
            </div>
          </div>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Legal Hold Process</h2>
          <p className="mt-2 text-white/70">
            When litigation or regulatory investigation is anticipated, all
            related records are placed on legal hold. Compliance Officer
            coordinates with Legal Counsel to determine scope and duration.
            Normal disposal is suspended until formal release.
          </p>
        </section>

        <div className="mt-8 flex gap-3">
          <Link
            to="/legal/overview"
            className="rounded-md border border-white/20 px-4 py-2 text-sm font-semibold text-white/80"
          >
            Back to Legal
          </Link>
          <Link
            to="/trust"
            className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
          >
            Request access
          </Link>
        </div>
      </div>
    </div>
  );
}
