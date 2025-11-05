import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import SearchBar from "@/components/trust/SearchBar";
import Filters from "@/components/trust/Filters";
import DocModal from "@/components/trust/DocModal";
import RequestModal from "@/components/trust/RequestModal";

type Doc = {
  id: string;
  title: string;
  type: string;
  category?: string;
  status?: string;
  description?: string;
  filename?: string;
  published?: string;
};

const docs: Doc[] = [
  {
    id: "d1",
    title: "Pentest Report",
    type: "Report",
    category: "Security",
    status: "Auditor: Bugcrowd Inc.",
    description: "External penetration test summary and remediation.",
    filename: "pentest-report.pdf",
    published: "2024-09-01",
  },
  {
    id: "d2",
    title: "SOC 2 Type II Report",
    type: "Report",
    category: "Compliance",
    status: "Auditor: Linford & Co LLP",
    description: "SOC 2 Type II attestation for security and availability.",
    filename: "soc2-type2.pdf",
    published: "2025-03-15",
  },
  {
    id: "d7",
    title: "GDPR Compliance Statement",
    type: "Statement",
    category: "Privacy",
    description: "GDPR transparency, DPO contact, SCCs and subprocessors.",
    filename: "gdpr-statement.pdf",
    published: "2025-01-10",
  },
  {
    id: "d8",
    title: "Accessibility VPAT",
    type: "Accessibility",
    category: "Compliance",
    description: "Voluntary Product Accessibility Template (WCAG/Section 508).",
    filename: "vpat.pdf",
    published: "2025-02-01",
  },
  {
    id: "d6",
    title: "Microsoft ISV Alignment Checklist",
    type: "Program",
    category: "Compliance",
    description:
      "Control mapping to AppSource Publisher Security Requirements.",
    filename: "ms-isv-checklist.pdf",
    published: "2024-06-18",
  },
  {
    id: "d4",
    title: "Acceptable Use Policy",
    type: "Policy",
    category: "Policy",
    description: "Rules for acceptable service use and restrictions.",
    filename: "acceptable-use.pdf",
    published: "2023-08-01",
  },
  {
    id: "d5",
    title: "Data Security Policy",
    type: "Policy",
    category: "Policy",
    description: "Data handling and encryption requirements.",
    filename: "data-security.pdf",
    published: "2024-01-10",
  },
];

export default function TrustCenter() {
  const [query, setQuery] = useState("");
  const [selectedTypes, setSelectedTypes] = useState<Set<string>>(new Set());
  const [selectedDoc, setSelectedDoc] = useState<Doc | null>(null);
  const [docModalOpen, setDocModalOpen] = useState(false);
  const [requestOpen, setRequestOpen] = useState(false);
  const [requestDefault, setRequestDefault] = useState<string | null>(null);

  const types = useMemo(() => Array.from(new Set(docs.map((d) => d.type))), []);

  const filtered = useMemo(() => {
    return docs.filter((d) => {
      const matchesQuery =
        query.trim() === "" ||
        [d.title, d.description, d.category, d.filename]
          .join(" ")
          .toLowerCase()
          .includes(query.toLowerCase());
      const matchesType = selectedTypes.size === 0 || selectedTypes.has(d.type);
      return matchesQuery && matchesType;
    });
  }, [query, selectedTypes]);

  function toggleType(t: string) {
    const next = new Set(selectedTypes);
    if (next.has(t)) next.delete(t);
    else next.add(t);
    setSelectedTypes(next);
  }

  function openDoc(d: Doc) {
    setSelectedDoc(d);
    setDocModalOpen(true);
  }

  function requestDoc(defaultDoc?: string) {
    setRequestDefault(defaultDoc || null);
    setRequestOpen(true);
  }

  return (
    <div className="bg-background">
      <section className="container mx-auto py-10 sm:py-14">
        <h1 className="text-4xl font-extrabold">Trust Center</h1>
        <p className="mt-3 text-white/70 max-w-2xl">
          Centralized access to security, privacy, and compliance resources.
          Search, filter, and request documents.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-border/60 bg-card/40 p-5">
            <div className="font-semibold">Certifications & Reports</div>
            <ul className="mt-2 text-sm text-white/70 list-disc pl-5 space-y-1">
              <li>
                <Link className="underline" to="/legal/soc2-report">
                  SOC 2 Type II
                </Link>
              </li>
              <li>
                <Link className="underline" to="/legal/privacy">
                  GDPR Statement
                </Link>
              </li>
              <li>
                <span>PCI‑DSS (if applicable)</span>
              </li>
            </ul>
            <button
              onClick={() => requestDoc("SOC 2 Type II Report")}
              className="mt-4 rounded-md bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground"
            >
              Request Audit Report
            </button>
          </div>
          <div className="rounded-xl border border-border/60 bg-card/40 p-5">
            <div className="font-semibold">Data Residency & Hosting</div>
            <ul className="mt-2 text-sm text-white/70 list-disc pl-5 space-y-1">
              <li>Hosting: AWS & Azure</li>
              <li>Regions: US‑East, US‑West, EU‑West (on request)</li>
              <li>Transfers: Standard Contractual Clauses (EU)</li>
            </ul>
            <Link
              to="/legal/privacy"
              className="mt-4 inline-block rounded-md border border-white/20 px-3 py-2 text-sm font-semibold text-white/80 hover:bg-white/5"
            >
              Read privacy & SCCs →
            </Link>
          </div>
          <div className="rounded-xl border border-border/60 bg-card/40 p-5">
            <div className="font-semibold">Security Practices</div>
            <ul className="mt-2 text-sm text-white/70 list-disc pl-5 space-y-1">
              <li>Encryption: AES‑256 at rest, TLS 1.3 in transit</li>
              <li>Secure SDLC, SAST/DAST, dependency scanning</li>
              <li>Vulnerability management & monthly pentest cadence</li>
            </ul>
            <div className="mt-3 flex gap-3 text-sm">
              <Link
                to="/legal/incident-response"
                className="rounded-md border border-white/20 px-3 py-2 text-sm font-semibold text-white/80 hover:bg-white/5"
              >
                Incident Response
              </Link>
              <Link
                to="/legal/responsible-disclosure"
                className="rounded-md border border-white/20 px-3 py-2 text-sm font-semibold text-white/80 hover:bg-white/5"
              >
                Responsible Disclosure
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto pb-16">
        <div className="grid gap-6 lg:grid-cols-4">
          <aside className="lg:col-span-1">
            <SearchBar value={query} onChange={setQuery} />
            <div className="mt-6">
              <Filters
                types={types}
                selectedTypes={selectedTypes}
                onToggle={toggleType}
                onQuickTag={(tag) => setQuery(tag)}
              />
            </div>
          </aside>

          <div className="lg:col-span-3">
            <div className="flex items-center justify-between">
              <div className="text-sm text-white/60">
                {filtered.length} result{filtered.length !== 1 ? "s" : ""}
              </div>
              <div className="text-sm text-white/60">
                Sort:{" "}
                <select className="ml-2 bg-transparent border border-border/40 rounded-md px-2 py-1 text-sm">
                  <option>Newest</option>
                  <option>Title</option>
                </select>
              </div>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {filtered.map((d) => (
                <div
                  key={d.id}
                  className="rounded-xl border border-border/60 bg-card/40 p-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="font-semibold text-lg">{d.title}</div>
                      <div className="text-sm text-white/70 mt-1">
                        {d.description}
                      </div>
                      <div className="mt-3 text-xs text-white/60">
                        {d.type} • {d.category}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2 shrink-0 min-w-[128px]">
                      <button
                        onClick={() => openDoc(d)}
                        className="rounded-md bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground"
                      >
                        View
                      </button>
                      <button
                        onClick={() => requestDoc(d.title)}
                        className="text-sm text-white/70 underline"
                      >
                        Request access
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <div className="rounded-2xl border border-border/60 bg-card/40 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <div className="font-semibold text-lg">
                    Need evidence or a custom questionnaire?
                  </div>
                  <p className="text-sm text-white/70">
                    We can connect to your Odoo on‑premise instance to
                    synchronize documents and approvals.
                  </p>
                </div>
                <button
                  onClick={() => requestDoc()}
                  className="rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
                >
                  Start request
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <DocModal
        open={docModalOpen}
        doc={selectedDoc}
        onClose={() => setDocModalOpen(false)}
        onRequestAccess={(docTitle) => {
          setDocModalOpen(false);
          requestDoc(docTitle);
        }}
      />

      <RequestModal
        open={requestOpen}
        defaultDoc={requestDefault}
        onClose={() => setRequestOpen(false)}
      />
    </div>
  );
}
