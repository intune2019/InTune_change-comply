import { Link } from "react-router-dom";

export default function Privacy() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">
          Legal — Privacy (POL-PRV-001)
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">
          Privacy Policy
        </h1>
        <p className="mt-3 text-white/70">
          Effective date: July 26, 2025 — Last review: 07/17/2025
        </p>

        <nav className="mt-6 border-l-2 border-border/40 pl-4">
          <a href="#summary" className="block py-1 text-sm text-white/70">
            Summary
          </a>
          <a href="#categories" className="block py-1 text-sm text-white/70">
            Categories of Data
          </a>
          <a href="#legal-basis" className="block py-1 text-sm text-white/70">
            Legal Bases
          </a>
          <a href="#retention" className="block py-1 text-sm text-white/70">
            Retention
          </a>
          <a href="#transfers" className="block py-1 text-sm text-white/70">
            International Transfers
          </a>
          <a href="#rights" className="block py-1 text-sm text-white/70">
            Your Rights
          </a>
          <a href="#dsar" className="block py-1 text-sm text-white/70">
            How to Submit a DSAR
          </a>
          <a href="#contact" className="block py-1 text-sm text-white/70">
            Contact
          </a>
        </nav>

        <section id="summary" className="mt-8">
          <h2 className="text-xl font-semibold">Summary</h2>
          <p className="mt-2 text-white/70">
            In.Tune & Associates Inc. collects and processes personal data only
            as necessary to provide services, comply with legal obligations
            (including AML/KYC), and protect our systems and customers. We
            adhere to GDPR, CCPA, and relevant financial privacy laws and never
            sell personal data.
          </p>
        </section>

        <section id="categories" className="mt-8">
          <h2 className="text-xl font-semibold">
            Categories of Data Collected
          </h2>
          <ul className="mt-2 list-disc pl-6 text-white/70">
            <li>Identity: full name, date of birth, government ID images</li>
            <li>Contact: email, phone, business address</li>
            <li>
              Financial & transactional: bank account details, invoices, payment
              history
            </li>
            <li>
              Onboarding & compliance: corporate documents, beneficial owner
              information
            </li>
            <li>
              Technical: IP, device identifiers, logs, PKI certificate metadata
            </li>
          </ul>
        </section>

        <section id="legal-basis" className="mt-8">
          <h2 className="text-xl font-semibold">Lawful Bases for Processing</h2>
          <p className="mt-2 text-white/70">
            We rely on one or more lawful bases including contract performance,
            legal compliance (e.g., AML obligations), consent where required,
            and legitimate interests for platform security and fraud prevention.
            Where we rely on legitimate interests we perform a balancing test
            and document the outcome.
          </p>
        </section>

        <section id="retention" className="mt-8">
          <h2 className="text-xl font-semibold">Retention</h2>
          <p className="mt-2 text-white/70">
            Retention schedules follow data classification and regulatory
            requirements. Examples: AML/KYC records retained a minimum of 7
            years; PKI issuance logs retained 7 years; support tickets and
            diagnostic logs retained up to 2 years unless required longer for
            investigations or legal holds.
          </p>
        </section>

        <section id="transfers" className="mt-8">
          <h2 className="text-xl font-semibold">International Transfers</h2>
          <p className="mt-2 text-white/70">
            When transfers outside a jurisdiction are necessary, we implement
            appropriate safeguards such as Standard Contractual Clauses, Binding
            Corporate Rules, or rely on adequacy decisions where applicable.
            Vendor due diligence is conducted for processors handling personal
            data.
          </p>
        </section>

        <section id="rights" className="mt-8">
          <h2 className="text-xl font-semibold">Your Rights</h2>
          <p className="mt-2 text-white/70">
            Depending on jurisdiction, you may have rights to access, correct,
            delete, restrict processing, object, and portability. Requests are
            validated for identity and processed in accordance with statutory
            deadlines.
          </p>
        </section>

        <section id="dsar" className="mt-8">
          <h2 className="text-xl font-semibold">
            How to Submit a Data Subject Access Request (DSAR)
          </h2>
          <p className="mt-2 text-white/70">
            Submit DSARs to privacy@trustintune.com. Our Privacy Team follows
            PRC-PRV-024 for verification, logging, and fulfillment. Complex
            requests or requests for large datasets may be subject to reasonable
            fees where permitted by law.
          </p>
        </section>

        <section id="contact" className="mt-8">
          <h2 className="text-xl font-semibold">Contact</h2>
          <p className="mt-2 text-white/70">
            Privacy inquiries:{" "}
            <a
              className="text-accent underline"
              href="mailto:privacy@trustintune.com"
            >
              privacy@trustintune.com
            </a>
            . Legal notices:{" "}
            <a
              className="text-accent underline"
              href="mailto:legal@trustintune.com"
            >
              legal@trustintune.com
            </a>
            .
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
            Open Trust Center
          </Link>
        </div>
      </div>
    </div>
  );
}
