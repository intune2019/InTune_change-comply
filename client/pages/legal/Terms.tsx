import { Link } from "react-router-dom";

export default function Terms() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl prose prose-slate dark:prose-invert">
        <h1>Terms of Service</h1>
        <p className="text-sm text-white/70">
          Last updated: September 25, 2025
        </p>

        <section>
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing and using the services provided by In.Tune &amp;
            Associates Inc. ("Company," "we," "us," or "our"), you agree to be
            bound by these Terms of Service ("Terms"). If you do not agree to
            these Terms, please do not use our services.
          </p>
        </section>

        <section>
          <h2>2. Description of Services</h2>
          <p>
            We provide strategic financial advisory services, including but not
            limited to financial strategy consulting, treasury management,
            compliance advisory, CFO services, and technology-enabled financial
            solutions.
          </p>
        </section>

        <section>
          <h2>3. Professional Relationship</h2>
          <p>
            Our services constitute professional advice based on the information
            you provide. A signed engagement letter establishes the advisory
            relationship and supersedes these general terms where applicable.
          </p>
        </section>

        <section>
          <h2>4. Client Responsibilities</h2>
          <p>
            Clients agree to provide accurate information, respond promptly to
            requests, pay fees as agreed, comply with applicable laws, and
            maintain confidentiality of proprietary methodologies.
          </p>
        </section>

        <section>
          <h2>5. Fees and Payment</h2>
          <p>
            Fees are outlined in engagement letters. General terms: fees due
            within 30 days of invoice, late payments may incur charges, fees are
            non-refundable unless stated, and expenses billed separately.
          </p>
        </section>

        <section>
          <h2>6. Confidentiality</h2>
          <p>
            We maintain strict confidentiality of client information and will
            not disclose it except with consent, as required by law, to
            employees/contractors who need to know, or to protect our legal
            rights.
          </p>
        </section>

        <section>
          <h2>7. Limitation of Liability</h2>
          <p>
            To the maximum extent permitted by law, our liability for claims
            arising from our services is limited to the fees paid for the
            specific services that gave rise to the claim. We are not liable for
            indirect, special, incidental, or consequential damages.
          </p>
        </section>

        <section>
          <h2>8. Intellectual Property</h2>
          <p>
            All methodologies, templates, and proprietary tools remain our
            intellectual property. Clients receive a limited license to use
            deliverables for internal business purposes only.
          </p>
        </section>

        <section>
          <h2>9. Termination</h2>
          <p>
            Either party may terminate the advisory relationship with written
            notice. Upon termination, outstanding fees become due,
            confidentiality obligations continue, and completed work products
            remain the client's property.
          </p>
        </section>

        <section>
          <h2>10. Regulatory Compliance</h2>
          <p>
            Our services are provided in compliance with applicable financial
            regulations. We are not a registered investment advisor unless
            disclosed in engagement materials.
          </p>
        </section>

        <section>
          <h2>11. Dispute Resolution</h2>
          <p>
            Any disputes arising from these Terms will be resolved through
            binding arbitration in accordance with the rules of the American
            Arbitration Association, conducted in New York, NY.
          </p>
        </section>

        <section>
          <h2>12. Governing Law</h2>
          <p>
            These Terms are governed by the laws of the State of New York,
            without regard to conflict of law principles.
          </p>
        </section>

        <section>
          <h2>13. Changes to Terms</h2>
          <p>
            We may modify these Terms at any time. Material changes will be
            communicated to existing clients. Continued use of our services
            constitutes acceptance of modified Terms.
          </p>
        </section>

        <section>
          <h2>14. Contact Information</h2>
          <p>For questions regarding these Terms, contact:</p>
          <div className="bg-background text-foreground p-4 rounded-lg border-2 border-primary">
            <p>
              <strong>In.Tune &amp; Associates Inc.</strong>
            </p>
            <p>Email: legal@trustintune.com</p>
          </div>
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
