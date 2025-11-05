import { useState } from "react";
import { toast } from "sonner";

export default function RequestModal({
  open,
  defaultDoc,
  onClose,
}: {
  open: boolean;
  defaultDoc?: string | null;
  onClose: () => void;
}) {
  const [docType, setDocType] = useState<string>(
    defaultDoc || "SOC 2 Type II Report",
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [agree, setAgree] = useState(false);

  if (!open) return null;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!agree) {
      toast.error("Please agree to the NDA to continue");
      return;
    }
    if (!name || !email || !company) {
      toast.error("Please fill all required fields");
      return;
    }
    toast.success("Request submitted. We'll email you within 1 business day.");
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="relative z-10 w-full max-w-2xl rounded-xl bg-card/60 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-lg font-semibold">Request Audit Report</div>
            <div className="text-sm text-white/70 mt-1">
              Submit to receive access to the selected document under NDA.
            </div>
          </div>
          <button onClick={onClose} className="text-white/70 hover:text-white">
            Close
          </button>
        </div>

        <form className="mt-4 space-y-4" onSubmit={submit}>
          <div>
            <label className="block text-sm mb-1">Document</label>
            <select
              value={docType}
              onChange={(e) => setDocType(e.target.value)}
              className="w-full rounded-md border border-border/50 bg-background/40 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <option>SOC 2 Type II Report</option>
              <option>Pentest Report</option>
              <option>Microsoft ISV Alignment Checklist</option>
              <option>Accessibility VPAT</option>
              <option>GDPR Compliance Statement</option>
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm mb-1">Full name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-md border border-border/50 bg-background/40 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                required
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Company</label>
              <input
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="w-full rounded-md border border-border/50 bg-background/40 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm mb-1">Work email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-md border border-border/50 bg-background/40 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
              required
            />
          </div>

          <div className="flex items-start gap-2">
            <input
              id="nda"
              type="checkbox"
              className="mt-1"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
            />
            <label htmlFor="nda" className="text-sm text-white/80">
              I agree to the{" "}
              <a
                className="text-accent underline"
                href="/legal/dpa"
                target="_blank"
                rel="noopener noreferrer"
              >
                NDA and confidentiality terms
              </a>{" "}
              to receive the selected document. I acknowledge content is
              confidential and may not be redistributed.
            </label>
          </div>

          <div className="pt-2 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-white/20 px-4 py-2 text-sm font-semibold text-white/80"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
            >
              Submit Request
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
