import { Link } from "react-router-dom";

export default function CookiePolicy() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl prose prose-slate dark:prose-invert">
        <h1>Cookie Policy</h1>
        <p className="text-sm text-white/70">
          Last updated: September 25, 2025
        </p>

        <section>
          <h2>1. What Are Cookies</h2>
          <p>
            Cookies are small text files that are placed on your computer or
            mobile device when you visit our website. They are widely used to
            make websites work more efficiently and provide information to
            website owners.
          </p>
        </section>

        <section>
          <h2>2. How We Use Cookies</h2>
          <p>We use cookies for the following purposes:</p>
          <ul>
            <li>
              <strong>Essential Cookies:</strong> Necessary for the website to
              function properly, including authentication and security features.
            </li>
            <li>
              <strong>Performance Cookies:</strong> Help us understand how
              visitors interact with our website by collecting anonymous
              information.
            </li>
            <li>
              <strong>Functionality Cookies:</strong> Remember your preferences
              and settings to enhance your experience.
            </li>
            <li>
              <strong>Analytics Cookies:</strong> Help us improve our website by
              providing insights into user behavior.
            </li>
          </ul>
        </section>

        <section>
          <h2>3. Types of Cookies We Use</h2>
          <h3>Essential Cookies</h3>
          <ul>
            <li>
              <strong>Authentication:</strong> Remember that you're logged in
            </li>
            <li>
              <strong>Security:</strong> Protect against unauthorized access
            </li>
            <li>
              <strong>Shopping Cart:</strong> Remember items in your cart
            </li>
            <li>
              <strong>Form Data:</strong> Remember information you've entered in
              forms
            </li>
          </ul>

          <h3>Analytics Cookies</h3>
          <ul>
            <li>
              <strong>Usage Statistics:</strong> Understand how visitors use our
              site
            </li>
            <li>
              <strong>Performance Monitoring:</strong> Track site performance
              and errors
            </li>
            <li>
              <strong>User Journey:</strong> Analyze navigation patterns
            </li>
          </ul>

          <h3>Preference Cookies</h3>
          <ul>
            <li>
              <strong>Theme Settings:</strong> Remember your dark/light mode
              preference
            </li>
            <li>
              <strong>Language:</strong> Remember your language selection
            </li>
            <li>
              <strong>Sidebar State:</strong> Remember if you collapsed the
              sidebar
            </li>
          </ul>
        </section>

        <section>
          <h2>4. Third-Party Cookies</h2>
          <p>
            We may use third-party services that place cookies on your device,
            including providers for authentication, analytics, and CDNs. These
            third parties have their own privacy policies and cookie practices,
            which we encourage you to review.
          </p>
        </section>

        <section>
          <h2>5. Managing Your Cookie Preferences</h2>
          <p>You have several options for managing cookies:</p>
          <ul>
            <li>Block all cookies via your browser settings</li>
            <li>Block third-party cookies only</li>
            <li>Delete cookies when you close your browser</li>
            <li>Adjust cookie consent preferences where presented</li>
          </ul>
          <p>
            Please note that disabling cookies may impact website functionality.
          </p>
        </section>

        <section>
          <h2>6. Cookie Consent</h2>
          <p>
            By continuing to use our website, you consent to our use of cookies
            as described in this policy. For essential cookies needed for core
            functionality, consent may not be required under applicable laws.
          </p>
        </section>

        <section>
          <h2>7. Updates to This Policy</h2>
          <p>
            We may update this Cookie Policy periodically. Material changes will
            be reflected by updating the "Last updated" date at the top of this
            page.
          </p>
        </section>

        <section>
          <h2>8. Contact Us</h2>
          <p>If you have questions about this Cookie Policy, please contact:</p>
          <div className="bg-background text-foreground p-4 rounded-lg border-2 border-primary">
            <p>
              <strong>In.Tune &amp; Associates Inc.</strong>
            </p>
            <p>Email: privacy@trustintune.com</p>
            <p>Website: www.trustintune.com</p>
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
