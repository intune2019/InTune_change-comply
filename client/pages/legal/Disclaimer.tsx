import { Link } from "react-router-dom";

export default function Disclaimer() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl prose prose-slate dark:prose-invert">
        <h1>Disclaimer</h1>
        <p className="text-sm text-white/70">
          Last updated: September 25, 2025
        </p>

        <section>
          <h2>1. General Information</h2>
          <p>
            The information contained on this website is for general information
            purposes only. While we endeavor to keep the information up to date
            and correct, In.Tune &amp; Associates Inc. makes no representations
            or warranties of any kind, express or implied, about the
            completeness, accuracy, reliability, suitability, or availability of
            the information, products, services, or related graphics contained
            on the website.
          </p>
        </section>

        <section>
          <h2>2. Professional Advice Disclaimer</h2>
          <p>
            The content on this website is not intended to be a substitute for
            professional financial, legal, or tax advice. While our team
            consists of qualified professionals, specific advice should always
            be sought from qualified professionals who can review your
            individual circumstances.
          </p>
          <p>
            <strong>Important:</strong> Any financial strategies or investment
            recommendations discussed on this website are general in nature and
            may not be suitable for your specific situation. Always consult with
            a qualified financial advisor before making any financial decisions.
          </p>
        </section>

        <section>
          <h2>3. Limitation of Liability</h2>
          <p>
            In no event will In.Tune &amp; Associates Inc., its directors,
            employees, partners, agents, suppliers, or affiliates be liable for
            any indirect, incidental, punitive, consequential, special, or
            exemplary damages, including without limitation, lost profits, lost
            data, personal injury, or property damage.
          </p>
          <p>
            This limitation of liability applies whether the alleged liability
            is based on contract, tort, negligence, strict liability, or any
            other basis, even if we have been advised of the possibility of such
            damage.
          </p>
        </section>

        <section>
          <h2>4. Website Availability</h2>
          <p>
            We make no warranty that the website will be available at all times
            or without interruption, free from viruses, or error-free. Your use
            of this website is at your own risk. We may suspend, withdraw, or
            restrict the availability of all or any part of our website for
            business and operational reasons.
          </p>
        </section>

        <section>
          <h2>5. External Links Disclaimer</h2>
          <p>
            This website may contain links to external websites that are not
            provided or maintained by In.Tune &amp; Associates Inc. We do not
            guarantee the accuracy, relevance, timeliness, or completeness of
            any information on these external websites. The inclusion of any
            link does not imply endorsement by In.Tune &amp; Associates Inc.
          </p>
        </section>

        <section>
          <h2>6. Financial Information Disclaimer</h2>
          <p>
            Any financial information, market data, or investment strategies
            discussed on this website are for educational and informational
            purposes only. They should not be considered as personalized
            investment advice or a solicitation to buy or sell any financial
            instruments.
          </p>
          <p>
            <strong>Risk Warning:</strong> All investments carry risk, including
            the potential loss of principal. Past performance does not guarantee
            future results.
          </p>
        </section>

        <section>
          <h2>7. Regulatory Disclaimer</h2>
          <p>
            In.Tune &amp; Associates Inc. is a financial advisory firm that
            provides strategic consulting services. We are not a registered
            investment advisor, broker-dealer, or insurance agent unless
            specifically stated otherwise. Any investment advisory services are
            provided through appropriate registered entities.
          </p>
        </section>

        <section>
          <h2>8. Technology Disclaimer</h2>
          <p>
            While we use industry-standard security measures to protect your
            data, we cannot guarantee that our website or any data transmission
            is completely secure. You acknowledge that internet transmissions
            are never completely private or secure and that any message or
            information you send may be intercepted by others.
          </p>
        </section>

        <section>
          <h2>9. Intellectual Property Disclaimer</h2>
          <p>
            The content on this website is protected by copyright, trademark,
            and other intellectual property laws. If you believe any content
            infringes your rights, please contact us immediately.
          </p>
        </section>

        <section>
          <h2>10. Changes to This Disclaimer</h2>
          <p>
            We reserve the right to modify this disclaimer at any time. Your
            continued use of this website after any such changes constitutes
            your acceptance of the new disclaimer.
          </p>
        </section>

        <section>
          <h2>11. Contact Information</h2>
          <p>
            If you have any questions about this disclaimer, please contact:
          </p>
          <div className="bg-background text-foreground p-4 rounded-lg border-2 border-white">
            <p>
              <strong>In.Tune &amp; Associates Inc.</strong>
            </p>
            <p>Email: legal@trustintune.com</p>
            <p>Website: www.trustintune.com</p>
          </div>
        </section>

        <div className="mt-8">
          <Link
            to="/legal/overview"
            className="rounded-md border border-white px-4 py-2 text-sm font-semibold text-white underline"
          >
            Back to Legal
          </Link>
        </div>
      </div>
    </div>
  );
}
