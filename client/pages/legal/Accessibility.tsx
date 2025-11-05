import { Link } from "react-router-dom";

export default function Accessibility() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl prose prose-slate dark:prose-invert">
        <h1>Accessibility Statement</h1>
        <p className="text-sm text-white/70">
          Last updated: September 25, 2025
        </p>

        <section>
          <h2>1. Our Commitment to Accessibility</h2>
          <p>
            In.Tune &amp; Associates Inc. is committed to ensuring digital
            accessibility for people with disabilities. We are continually
            improving the user experience for everyone and applying the relevant
            accessibility standards to ensure our website is accessible to all
            users.
          </p>
        </section>

        <section>
          <h2>2. Standards We Follow</h2>
          <p>
            Our website aims to conform to the Web Content Accessibility
            Guidelines (WCAG) 2.1 Level AA standards. We also follow best
            practices from Section 508, WAI-ARIA, and related accessibility
            guidance.
          </p>
        </section>

        <section>
          <h2>3. Accessibility Features</h2>
          <p>
            Our website includes features such as logical heading structure,
            skip links to main content, high contrast color schemes, scalable
            text, visible focus indicators, and descriptive alt text for
            meaningful images.
          </p>
        </section>

        <section>
          <h2>4. Assistive Technology Compatibility</h2>
          <p>
            Our website is designed to be compatible with common assistive
            technologies including screen readers (JAWS, NVDA, VoiceOver), voice
            recognition software, keyboard navigation tools, and magnification
            software.
          </p>
        </section>

        <section>
          <h2>5. Known Limitations</h2>
          <p>
            We acknowledge that some third-party content or complex documents
            (e.g., PDFs) may not fully conform to accessibility standards. We
            are actively working to remediate these issues and welcome feedback.
          </p>
        </section>

        <section>
          <h2>6. Feedback and Contact</h2>
          <p>
            If you encounter any accessibility barriers or have suggestions,
            please contact our Accessibility Coordinator:
          </p>
          <div className="bg-background text-foreground p-4 rounded-lg border-2 border-primary">
            <p>
              <strong>Accessibility Coordinator</strong>
            </p>
            <p>
              <strong>In.Tune &amp; Associates Inc.</strong>
            </p>
            <p>Email: accessibility@trustintune.com</p>
            <p>Phone: 9157803331</p>
          </div>
          <p className="mt-4">
            When reporting issues, please include the page URL, assistive
            technology used, browser and OS, and a description of the problem.
            We will respond promptly and work to provide an alternative method
            of access.
          </p>
        </section>

        <section>
          <h2>7. Alternative Access Methods</h2>
          <p>
            If you cannot access any content, we can provide alternative formats
            such as large print, audio, or human-assisted support upon request.
          </p>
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
