import { Switch, Route, Router as WouterRouter } from "wouter";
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
import APIReference from "@/pages/api-reference";
import SDKs from "@/pages/sdks";
import Changelog from "@/pages/changelog";
import Architecture from "@/pages/architecture";
import Support from "@/pages/support";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/getting-started" component={GettingStarted} />
      <Route path="/concepts" component={Concepts} />
      <Route path="/auth-identity" component={AuthIdentity} />
      <Route path="/verification" component={Verification} />
      <Route path="/wallet" component={Wallet} />
      <Route path="/mini-apps" component={MiniApps} />
      <Route path="/api-reference" component={APIReference} />
      <Route path="/sdks" component={SDKs} />
      <Route path="/changelog" component={Changelog} />
      <Route path="/architecture" component={Architecture} />
      <Route path="/support" component={Support} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
