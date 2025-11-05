import { Link } from "react-router-dom";

export default function Copyright() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl prose prose-slate dark:prose-invert">
        <h1>Copyright Notice</h1>
        <p className="text-sm text-white/70">
          Last updated: September 25, 2025
        </p>

        <section>
          <h2>1. Copyright Ownership</h2>
          <p>
            All content on this website is the exclusive property of In.Tune
            &amp; Associates Inc. or its content suppliers and is protected by
            United States and international copyright laws.
          </p>
          <div className="bg-background text-foreground p-4 rounded-lg border-2 border-primary mb-4">
            <p className="font-semibold text-center">
              © {new Date().getFullYear()} In.Tune &amp; Associates Inc. All
              Rights Reserved.
            </p>
          </div>
        </section>

        <section>
          <h2>2. Protected Materials</h2>
          <p>
            The following materials are protected: written content, visual
            elements, software and code, audio and video, design elements, and
            proprietary content such as financial models and methodologies.
          </p>
        </section>

        <section>
          <h2>3. Permitted Uses</h2>
          <p>
            Permitted uses include personal viewing, single-copy printing for
            personal reference, and non-commercial educational use with proper
            attribution.
          </p>
        </section>

        <section>
          <h2>4. Prohibited Uses</h2>
          <p>
            Prohibited uses include commercial use without permission,
            reproduction of substantial portions, modification, impersonation,
            redistribution, and automated extraction.
          </p>
        </section>

        <section>
          <h2>5. Permission Requests</h2>
          <p>
            To request permission to use copyrighted material beyond permitted
            uses, email legal@trustintune.com with details of the intended use.
          </p>
        </section>

        <section>
          <h2>6. DMCA Notice and Takedown</h2>
          <p>
            If you believe content on our website infringes your copyright,
            submit a DMCA notice including identification of the work, location
            of infringing material, your contact info, and a statement of good
            faith belief. Send notices to dmca@trustintune.com.
          </p>
        </section>

        <section>
          <h2>7. Contact</h2>
          <p>For copyright questions or permission requests, contact:</p>
          <div className="bg-background text-foreground p-4 rounded-lg border-2 border-blue-500">
            <p>
              <strong>Legal Department</strong>
            </p>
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
            className="rounded-md border border-white/20 px-4 py-2 text-sm font-semibold text-white/80"
          >
            Back to Legal
          </Link>
        </div>
      </div>
    </div>
  );
}
