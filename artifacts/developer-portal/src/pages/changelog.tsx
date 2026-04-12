import { Layout } from "@/components/Layout";
import { Link } from "react-router-dom";
import { ChevronRight, CheckCircle2, CircleDashed, XCircle, Loader2 } from "lucide-react";

export default function Changelog() {
  return (
    <Layout title="Changelog & Roadmap">
      <div className="space-y-12">
        <div className="space-y-4">
          <div className="flex items-center text-sm text-muted-foreground space-x-2">
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground">Changelog & Roadmap</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight" data-testid="heading-changelog">
            State of Consistency
          </h1>
          <p className="text-lg text-muted-foreground">
            An honest assessment of ecosystem stability, current features, and roadmap convergence.
          </p>
        </div>

        <section className="space-y-6 border rounded-lg bg-card/30 p-8">
          <h2 className="text-2xl font-semibold tracking-tight mb-6">Platform Parity Tracker</h2>
          
          <div className="space-y-8">
            <div>
              <h3 className="font-medium text-lg border-b pb-2 mb-4">Core Identity / Auth</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-medium">Device-bound Session Model</span>
                    <p className="text-sm text-muted-foreground">Implemented and stable on Apple platforms utilizing Secure Enclave.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Loader2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5 animate-spin-slow" />
                  <div>
                    <span className="font-medium">Android StrongBox Integration</span>
                    <p className="text-sm text-muted-foreground">In progress. Moving toward Android Keystore equivalence with iOS reference.</p>
                  </div>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-medium text-lg border-b pb-2 mb-4">Verification Flow</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-medium">ZK-Proof Generation</span>
                    <p className="text-sm text-muted-foreground">Stable across platforms. Cryptographic primitives are unified.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-medium">Cloud Verification API (Worldcoin-hosted)</span>
                    <p className="text-sm text-muted-foreground">The <code>developer.worldcoin.org/api/v1/verify/</code> external endpoint is stable for off-chain apps. Not a local API in this portal.</p>
                  </div>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-medium text-lg border-b pb-2 mb-4">Wallet & Ecosystem</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CircleDashed className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-medium">Standardized Transaction Intents</span>
                    <p className="text-sm text-muted-foreground">Planned. Defining payload formats for third-party tx signing requests.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-medium">Public App Directory Submissions</span>
                    <p className="text-sm text-muted-foreground">Not yet available. Mini-app listing currently requires direct partnership.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

      </div>
    </Layout>
  );
}
