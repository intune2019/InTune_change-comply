import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import NotFound from "./pages/NotFound";
import Layout from "@/components/Layout";
import Security from "./pages/Security";
import TrustCenter from "./pages/TrustCenter";
import Mobile from "./pages/Mobile";
import Placeholder from "./pages/Placeholder";
import { PentestReport, SOC2Report } from "./pages/legal/Reports";
import LegalOverview from "./pages/legal/LegalOverview";
import Privacy from "./pages/legal/Privacy";
import Terms from "./pages/legal/Terms";
import CookiePolicy from "./pages/legal/CookiePolicy";
import Disclaimer from "./pages/legal/Disclaimer";
import Accessibility from "./pages/legal/Accessibility";
import Copyright from "./pages/legal/Copyright";
import AcceptableUse from "./pages/legal/AcceptableUse";
import PolicyBook from "./pages/legal/PolicyBook";
import DataSecurity from "./pages/legal/DataSecurity";
import IncidentResponse from "./pages/legal/IncidentResponse";
import AccessControl from "./pages/legal/AccessControl";
import BackupRetention from "./pages/legal/BackupRetention";
import BusinessContinuity from "./pages/legal/BusinessContinuity";
import KYC from "./pages/legal/KYC_KYB_AML";
import MicrosoftISV from "./pages/legal/MicrosoftISV";
import IONOSISV from "./pages/legal/IONOS_ISV_DCD";
import OdooPartner from "./pages/legal/OdooPartner";
import GustoPayroll from "./pages/legal/GustoPayroll";
import SAMgov from "./pages/legal/SAMgov";
import SBAVOSB from "./pages/legal/SBA_VOSB";
import DPA from "./pages/legal/DPA";
import SLA from "./pages/legal/SLA";
import ResponsibleDisclosure from "./pages/legal/ResponsibleDisclosure";
import CallHandlingPolicy from "./pages/legal/CallHandlingPolicy";
import CustomerCommunicationProcedures from "./pages/legal/CustomerCommunicationProcedures";
import ConsumerComplaintPolicy from "./pages/legal/ConsumerComplaintPolicy";
import ConsumerComplaintProcedure from "./pages/legal/ConsumerComplaintProcedure";
import CommunicationsQAPolicy from "./pages/legal/CommunicationsQAPolicy";
import CommunicationsQAProcedure from "./pages/legal/CommunicationsQAProcedure";
import FinancialRegulatoryMapping from "./pages/legal/FinancialRegulatoryMapping";
import FinancialRegulatoryProcedure from "./pages/legal/FinancialRegulatoryProcedure";
import CallCenterAuthPolicy from "./pages/legal/CallCenterAuthPolicy";
import ConsumerTransparencyPolicy from "./pages/legal/ConsumerTransparencyPolicy";
import IndustryOversightPolicy from "./pages/legal/IndustryOversightPolicy";
import CommunicationsRetention from "./pages/legal/CommunicationsRetention";
import ComplianceQualificationInheritancePolicy from "./pages/legal/ComplianceQualificationInheritancePolicy";
import ComplianceIndex from "./pages/compliance/Index";
import FinancialServices from "./pages/compliance/FinancialServices";
import ComplianceFrameworks from "./pages/compliance/ComplianceFrameworks";
import FinancialJurisdiction from "./pages/compliance/FinancialJurisdiction";
import NonProfit from "./pages/compliance/NonProfit";
import TechSoftwareOpenSource from "./pages/compliance/TechSoftwareOpenSource";
import ComplianceProgram from "./pages/compliance/Program";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Security />} />
            <Route path="security" element={<Security />} />
            <Route path="trust" element={<TrustCenter />} />
            <Route path="mobile" element={<Mobile />} />
            <Route path="m" element={<Mobile />} />
            <Route path="legal/overview" element={<LegalOverview />} />
            <Route path="legal/privacy" element={<Privacy />} />
            <Route path="legal/terms" element={<Terms />} />
            <Route path="legal/cookies" element={<CookiePolicy />} />
            <Route path="legal/pentest-report" element={<PentestReport />} />
            <Route path="legal/soc2-report" element={<SOC2Report />} />
            <Route path="legal/acceptable-use" element={<AcceptableUse />} />
            <Route path="legal/data-security" element={<DataSecurity />} />
            <Route path="legal/dpa" element={<DPA />} />
            <Route path="legal/sla" element={<SLA />} />
            <Route
              path="legal/responsible-disclosure"
              element={<ResponsibleDisclosure />}
            />
            <Route
              path="legal/call-handling-policy"
              element={<CallHandlingPolicy />}
            />
            <Route
              path="legal/customer-communication-procedures"
              element={<CustomerCommunicationProcedures />}
            />
            <Route
              path="legal/consumer-complaint-policy"
              element={<ConsumerComplaintPolicy />}
            />
            <Route
              path="legal/consumer-complaint-procedure"
              element={<ConsumerComplaintProcedure />}
            />
            <Route
              path="legal/communications-qa-policy"
              element={<CommunicationsQAPolicy />}
            />
            <Route
              path="legal/communications-qa-procedure"
              element={<CommunicationsQAProcedure />}
            />
            <Route
              path="legal/financial-regulatory-mapping"
              element={<FinancialRegulatoryMapping />}
            />
            <Route
              path="legal/financial-regulatory-procedure"
              element={<FinancialRegulatoryProcedure />}
            />
            <Route
              path="legal/call-center-auth-policy"
              element={<CallCenterAuthPolicy />}
            />
            <Route
              path="legal/consumer-transparency-policy"
              element={<ConsumerTransparencyPolicy />}
            />
            <Route
              path="legal/industry-oversight-policy"
              element={<IndustryOversightPolicy />}
            />
            <Route
              path="legal/communications-retention"
              element={<CommunicationsRetention />}
            />
            <Route
              path="legal/compliance-qualification-inheritance-policy"
              element={<ComplianceQualificationInheritancePolicy />}
            />
            <Route
              path="legal/incident-response"
              element={<IncidentResponse />}
            />
            <Route path="legal/access-control" element={<AccessControl />} />
            <Route
              path="legal/backup-retention"
              element={<BackupRetention />}
            />
            <Route
              path="legal/business-continuity"
              element={<BusinessContinuity />}
            />
            <Route path="legal/kyc-kyb-aml" element={<KYC />} />
            <Route path="legal/microsoft-isv" element={<MicrosoftISV />} />
            <Route path="legal/ionos-isv-dcd" element={<IONOSISV />} />
            <Route path="legal/odoo-partner" element={<OdooPartner />} />
            <Route path="legal/gusto-payroll" element={<GustoPayroll />} />
            <Route path="legal/sam-gov" element={<SAMgov />} />
            <Route path="legal/sba-vosb" element={<SBAVOSB />} />
            <Route path="legal/policy-book" element={<PolicyBook />} />

            <Route path="legal/:slug" element={<Placeholder title="Legal" />} />

            <Route path="compliance" element={<ComplianceIndex />} />

            {/* Root-level legal pages (mirrors for legacy URLs) */}
            <Route path="privacy" element={<Privacy />} />
            <Route path="terms" element={<Terms />} />
            <Route path="cookies" element={<CookiePolicy />} />
            <Route path="disclaimer" element={<Disclaimer />} />
            <Route path="accessibility" element={<Accessibility />} />
            <Route path="copyright" element={<Copyright />} />

            <Route
              path="compliance/financial-services"
              element={<FinancialServices />}
            />
            <Route
              path="compliance/compliance-frameworks"
              element={<ComplianceFrameworks />}
            />
            <Route
              path="compliance/financial-jurisdiction"
              element={<FinancialJurisdiction />}
            />
            <Route path="compliance/non-profit" element={<NonProfit />} />
            <Route
              path="compliance/tech-software-open-source"
              element={<TechSoftwareOpenSource />}
            />

            <Route path="compliance/:program" element={<ComplianceProgram />} />
            <Route
              path="partner/:slug"
              element={<Placeholder title="Partner" />}
            />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
