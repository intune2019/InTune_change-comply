import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, ChevronRight, ExternalLink } from "lucide-react";

export default function Mobile() {
  const [expandedSection, setExpandedSection] = useState<string | null>(
    "security",
  );

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <div className="min-h-screen bg-background text-foreground pb-20">
      {/* Mobile Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border/60 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="font-bold text-lg">In.Tune Trust Center</div>
          <Link
            to="/security"
            className="text-xs text-white/60 flex items-center gap-1"
          >
            Desktop <ExternalLink className="w-3 h-3" />
          </Link>
        </div>
      </header>

      {/* Quick Stats Bar */}
      <div className="bg-gradient-to-r from-[#CB5EEE]/20 to-[#4BE1EC]/20 border-b border-border/40 px-4 py-4">
        <div className="grid grid-cols-3 gap-3 text-center">
          <div>
            <div className="text-2xl font-bold text-white">99.9%</div>
            <div className="text-xs text-white/70">Uptime</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">SOC 2</div>
            <div className="text-xs text-white/70">Certified</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">AES-256</div>
            <div className="text-xs text-white/70">Encrypted</div>
          </div>
        </div>
      </div>

      {/* Main Content - Accordion Style */}
      <div className="px-4 py-4 space-y-3">
        {/* Security Section */}
        <div className="rounded-lg border border-border/60 bg-card/40 overflow-hidden">
          <button
            onClick={() => toggleSection("security")}
            className="w-full flex items-center justify-between p-4 text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span className="font-semibold">Security</span>
            </div>
            {expandedSection === "security" ? (
              <ChevronDown className="w-5 h-5" />
            ) : (
              <ChevronRight className="w-5 h-5" />
            )}
          </button>
          {expandedSection === "security" && (
            <div className="px-4 pb-4 space-y-3">
              <div className="text-sm text-white/70 pb-3 border-b border-border/40">
                Enterprise-grade security built into every layer
              </div>

              <div className="space-y-2">
                <div className="flex items-start gap-2 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5" />
                  <div>
                    <div className="font-medium text-white">99.9% Uptime</div>
                    <div className="text-xs text-white/60">24/7 monitoring</div>
                  </div>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5" />
                  <div>
                    <div className="font-medium text-white">
                      AES-256 Encryption
                    </div>
                    <div className="text-xs text-white/60">
                      At rest & in transit
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5" />
                  <div>
                    <div className="font-medium text-white">
                      Global Coverage
                    </div>
                    <div className="text-xs text-white/60">
                      Multi-region deployment
                    </div>
                  </div>
                </div>
              </div>

              <Link
                to="/security"
                className="block w-full text-center bg-primary text-primary-foreground py-2.5 rounded-md text-sm font-semibold mt-4"
              >
                View Full Security Details
              </Link>
            </div>
          )}
        </div>

        {/* Compliance Section */}
        <div className="rounded-lg border border-border/60 bg-card/40 overflow-hidden">
          <button
            onClick={() => toggleSection("compliance")}
            className="w-full flex items-center justify-between p-4 text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-blue-500" />
              <span className="font-semibold">Compliance Programs</span>
            </div>
            {expandedSection === "compliance" ? (
              <ChevronDown className="w-5 h-5" />
            ) : (
              <ChevronRight className="w-5 h-5" />
            )}
          </button>
          {expandedSection === "compliance" && (
            <div className="px-4 pb-4 space-y-3">
              <div className="text-sm text-white/70 pb-3 border-b border-border/40">
                Partner program alignment and attestations
              </div>

              <div className="space-y-2">
                {[
                  { name: "Microsoft ISV", slug: "microsoft-isv" },
                  { name: "IONOS ISV DCD", slug: "ionos-isv-dcd" },
                  { name: "Odoo Enterprise", slug: "odoo-partner" },
                  { name: "Gusto Payroll", slug: "gusto-payroll-partner" },
                  { name: "SAM.gov Federal", slug: "sam-gov" },
                  { name: "SBA VOSB", slug: "sba-vosb" },
                  { name: "KYC / KYB / AML", slug: "kyc-kyb-aml" },
                ].map((program) => (
                  <Link
                    key={program.slug}
                    to={`/compliance/${program.slug}`}
                    className="flex items-center justify-between p-3 bg-background/40 rounded-md border border-border/40"
                  >
                    <span className="text-sm font-medium">{program.name}</span>
                    <ChevronRight className="w-4 h-4 text-white/40" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Reports Section */}
        <div className="rounded-lg border border-border/60 bg-card/40 overflow-hidden">
          <button
            onClick={() => toggleSection("reports")}
            className="w-full flex items-center justify-between p-4 text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-purple-500" />
              <span className="font-semibold">Reports & Certifications</span>
            </div>
            {expandedSection === "reports" ? (
              <ChevronDown className="w-5 h-5" />
            ) : (
              <ChevronRight className="w-5 h-5" />
            )}
          </button>
          {expandedSection === "reports" && (
            <div className="px-4 pb-4 space-y-3">
              <div className="text-sm text-white/70 pb-3 border-b border-border/40">
                Third-party audits and attestations
              </div>

              <div className="space-y-2">
                <Link
                  to="/legal/pentest-report"
                  className="block p-3 bg-background/40 rounded-md border border-border/40"
                >
                  <div className="font-medium text-sm">Pentest Report</div>
                  <div className="text-xs text-white/60 mt-1">
                    Auditor: Bugcrowd Inc.
                  </div>
                </Link>
                <Link
                  to="/legal/soc2-report"
                  className="block p-3 bg-background/40 rounded-md border border-border/40"
                >
                  <div className="font-medium text-sm">SOC 2 Type II</div>
                  <div className="text-xs text-white/60 mt-1">
                    Auditor: Linford & Co LLP
                  </div>
                </Link>
              </div>

              <Link
                to="/trust"
                className="block w-full text-center border border-white/20 text-white/80 py-2.5 rounded-md text-sm font-semibold mt-4"
              >
                View All Reports
              </Link>
            </div>
          )}
        </div>

        {/* Legal & Policies Section */}
        <div className="rounded-lg border border-border/60 bg-card/40 overflow-hidden">
          <button
            onClick={() => toggleSection("legal")}
            className="w-full flex items-center justify-between p-4 text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-yellow-500" />
              <span className="font-semibold">Legal & Policies</span>
            </div>
            {expandedSection === "legal" ? (
              <ChevronDown className="w-5 h-5" />
            ) : (
              <ChevronRight className="w-5 h-5" />
            )}
          </button>
          {expandedSection === "legal" && (
            <div className="px-4 pb-4 space-y-3">
              <div className="text-sm text-white/70 pb-3 border-b border-border/40">
                Policies, agreements, and legal documents
              </div>

              <div className="grid grid-cols-2 gap-2">
                {[
                  { name: "Privacy", path: "/legal/privacy" },
                  { name: "Terms", path: "/legal/terms" },
                  { name: "DPA", path: "/legal/dpa" },
                  { name: "SLA", path: "/legal/sla" },
                  { name: "Cookies", path: "/legal/cookies" },
                  { name: "Accessibility", path: "/legal/accessibility" },
                ].map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="p-2.5 bg-background/40 rounded-md border border-border/40 text-xs font-medium text-center"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>

              <Link
                to="/legal/overview"
                className="block w-full text-center border border-white/20 text-white/80 py-2.5 rounded-md text-sm font-semibold mt-4"
              >
                View All Legal Docs
              </Link>
            </div>
          )}
        </div>

        {/* Data & Privacy Section */}
        <div className="rounded-lg border border-border/60 bg-card/40 overflow-hidden">
          <button
            onClick={() => toggleSection("privacy")}
            className="w-full flex items-center justify-between p-4 text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-cyan-500" />
              <span className="font-semibold">Data & Privacy</span>
            </div>
            {expandedSection === "privacy" ? (
              <ChevronDown className="w-5 h-5" />
            ) : (
              <ChevronRight className="w-5 h-5" />
            )}
          </button>
          {expandedSection === "privacy" && (
            <div className="px-4 pb-4 space-y-3">
              <div className="text-sm text-white/70 pb-3 border-b border-border/40">
                How we protect and handle your data
              </div>

              <div className="space-y-2 text-sm">
                <div className="p-3 bg-background/40 rounded-md">
                  <div className="font-medium text-white mb-1">Hosting</div>
                  <div className="text-xs text-white/60">
                    Azure & IONOS Cloud
                  </div>
                </div>
                <div className="p-3 bg-background/40 rounded-md">
                  <div className="font-medium text-white mb-1">Regions</div>
                  <div className="text-xs text-white/60">
                    US-East, US-West, EU-West
                  </div>
                </div>
                <div className="p-3 bg-background/40 rounded-md">
                  <div className="font-medium text-white mb-1">
                    Transfer Mechanism
                  </div>
                  <div className="text-xs text-white/60">
                    Standard Contractual Clauses (EU)
                  </div>
                </div>
              </div>

              <Link
                to="/legal/privacy"
                className="block w-full text-center bg-primary text-primary-foreground py-2.5 rounded-md text-sm font-semibold mt-4"
              >
                Read Privacy Policy
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur border-t border-border/60 px-4 py-3">
        <div className="grid grid-cols-4 gap-2 text-center">
          <Link to="/mobile" className="flex flex-col items-center gap-1">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-primary" />
            </div>
            <span className="text-xs text-white/80">Home</span>
          </Link>
          <Link to="/trust" className="flex flex-col items-center gap-1">
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-white/40" />
            </div>
            <span className="text-xs text-white/60">Trust</span>
          </Link>
          <Link
            to="/legal/overview"
            className="flex flex-col items-center gap-1"
          >
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-white/40" />
            </div>
            <span className="text-xs text-white/60">Legal</span>
          </Link>
          <Link to="/security" className="flex flex-col items-center gap-1">
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-white/40" />
            </div>
            <span className="text-xs text-white/60">Desktop</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}
