import { Link } from "react-router-dom";

export default function CallCenterAuthPolicy() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">
          Legal — Policy (POL-COM-058)
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">
          Call-Center Authentication and Fraud Risk Policy
        </h1>
        <p className="mt-3 text-white/70">
          Apply layered authentication, fraud monitoring, and secure
          communications practices for telephony and digital channels,
          consistent with zero-trust and treasury controls.
        </p>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Scope</h2>
          <p className="mt-2 text-white/70">
            All client-facing and consumer interactions involving identity
            verification, account access, or transaction discussion.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Policy Statements</h2>

          <h3 className="mt-4 text-lg font-medium">Layered Authentication</h3>
          <p className="mt-2 text-white/70">
            Knowledge-based checks plus device or callback verification for
            sensitive requests; require stronger verification for changes to
            payment instructions or beneficiary data.
          </p>

          <h3 className="mt-4 text-lg font-medium">High-Risk Flags</h3>
          <p className="mt-2 text-white/70">
            Geo anomalies, SIM-swap indicators, voice cloning suspicion,
            repeated failed verification. Route to fraud queue; prohibit
            information disclosure.
          </p>

          <h3 className="mt-4 text-lg font-medium">Session Security</h3>
          <p className="mt-2 text-white/70">
            Approved telephony carriers; TLS-enabled softphones; no use of
            personal devices or numbers outside BYOD controls.
          </p>

          <h3 className="mt-4 text-lg font-medium">Treasury Protections</h3>
          <p className="mt-2 text-white/70">
            No value movement instructions executed solely on the basis of a
            single call; require written confirmation via secure channel and
            dual authorization.
          </p>

          <h3 className="mt-4 text-lg font-medium">Monitoring</h3>
          <p className="mt-2 text-white/70">
            SIEM ingestion of telephony logs, anomalous patterns, and access
            attempts; near-real-time alerting to IRT.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Authentication Tiers</h2>
          <ul className="mt-2 list-disc pl-6 text-white/70">
            <li>
              <strong>Tier 0:</strong> Informational - Basic identity
              confirmation
            </li>
            <li>
              <strong>Tier 1:</strong> Account General - Knowledge-based
              authentication
            </li>
            <li>
              <strong>Tier 2:</strong> Sensitive - Enhanced verification plus
              device confirmation
            </li>
            <li>
              <strong>Tier 3:</strong> Treasury/Tax/PII-High - Multi-factor with
              callback verification
            </li>
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Fraud Detection Indicators</h2>
          <ul className="mt-2 list-disc pl-6 text-white/70">
            <li>Geographical anomalies or VPN usage</li>
            <li>SIM-swap or device change indicators</li>
            <li>Voice authentication failures or suspicious audio patterns</li>
            <li>Repeated failed verification attempts</li>
            <li>
              Requests for unusual account changes or urgent wire transfers
            </li>
            <li>Customer behavior inconsistent with historical patterns</li>
          </ul>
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
