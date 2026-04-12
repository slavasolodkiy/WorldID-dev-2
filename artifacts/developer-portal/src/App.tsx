import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import Home from "@/pages/home";
import GettingStarted from "@/pages/getting-started";
import Concepts from "@/pages/concepts";
import AuthIdentity from "@/pages/auth-identity";
import Verification from "@/pages/verification";
import Wallet from "@/pages/wallet";
import MiniApps from "@/pages/mini-apps";
import PartnerIntegrations from "@/pages/partner-integrations";
import APIReference from "@/pages/api-reference";
import SDKs from "@/pages/sdks";
import Changelog from "@/pages/changelog";
import Architecture from "@/pages/architecture";
import Support from "@/pages/support";

const queryClient = new QueryClient();

function Router() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/getting-started" element={<GettingStarted />} />
      <Route path="/concepts" element={<Concepts />} />
      <Route path="/auth-identity" element={<AuthIdentity />} />
      <Route path="/verification" element={<Verification />} />
      <Route path="/wallet" element={<Wallet />} />
      <Route path="/mini-apps" element={<MiniApps />} />
      <Route path="/partner-integrations" element={<PartnerIntegrations />} />
      <Route path="/api-reference" element={<APIReference />} />
      <Route path="/sdks" element={<SDKs />} />
      <Route path="/changelog" element={<Changelog />} />
      <Route path="/architecture" element={<Architecture />} />
      <Route path="/support" element={<Support />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
          <Toaster />
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
