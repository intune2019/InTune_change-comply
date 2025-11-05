import { Link } from "react-router-dom";

export default function ConsumerComplaintProcedure() {
  return (
    <div className="container mx-auto py-16">
      <div className="max-w-4xl">
        <p className="text-sm text-white/60 uppercase tracking-wider">
          Legal — Procedure (PRC-COM-053)
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">
          Consumer Complaint Handling Procedure
        </h1>
        <p className="mt-3 text-white/70">
          Step-by-step process for handling consumer complaints and disputes
          from intake through resolution.
        </p>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Procedure Steps</h2>

          <div className="mt-4 space-y-4">
            <div className="border-l-4 border-accent pl-4">
              <h3 className="font-semibold">
                1. Intake and Identity Verification
              </h3>
              <p className="text-white/70">
                Log complaint ID in CRM; verify complainant identity and
                relationship to account
              </p>
            </div>

            <div className="border-l-4 border-accent pl-4">
              <h3 className="font-semibold">2. Categorization</h3>
              <p className="text-white/70">
                Categorize by product/service, allegation type, and severity
                level
              </p>
            </div>

            <div className="border-l-4 border-accent pl-4">
              <h3 className="font-semibold">3. Record Preservation</h3>
              <p className="text-white/70">
                Hold on relevant call recordings, chats, and documents
              </p>
            </div>

            <div className="border-l-4 border-accent pl-4">
              <h3 className="font-semibold">4. Investigation Planning</h3>
              <p className="text-white/70">
                Assign Case Manager and establish due dates for investigation
              </p>
            </div>

            <div className="border-l-4 border-accent pl-4">
              <h3 className="font-semibold">5. Root Cause Analysis</h3>
              <p className="text-white/70">
                Determine corrective and preventive actions needed
              </p>
            </div>

            <div className="border-l-4 border-accent pl-4">
              <h3 className="font-semibold">6. Response Preparation</h3>
              <p className="text-white/70">
                Draft response; Compliance review when regulatory topics
                implicated
              </p>
            </div>

            <div className="border-l-4 border-accent pl-4">
              <h3 className="font-semibold">7. Delivery and Capture</h3>
              <p className="text-white/70">
                Deliver response; capture outcome and customer position
              </p>
            </div>

            <div className="border-l-4 border-accent pl-4">
              <h3 className="font-semibold">8. Case Closure</h3>
              <p className="text-white/70">
                Close case; update registers; escalate systemic fixes to
                management review
              </p>
            </div>
          </div>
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
