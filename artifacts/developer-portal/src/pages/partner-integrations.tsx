import { Layout } from "@/components/Layout";
import { Link } from "react-router-dom";
import { ChevronRight, Plug, Globe, ShieldCheck, Coins } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Callout } from "@/components/Callout";

export default function PartnerIntegrations() {
  return (
    <Layout title="Partner Integrations">
      <div className="space-y-8">
        <div className="space-y-4">
          <div className="flex items-center text-sm text-muted-foreground space-x-2">
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground">Partner Integrations</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight" data-testid="heading-partner-integrations">
            Partner Integrations
          </h1>
          <p className="text-lg text-muted-foreground">
            Integrate the WorldID ecosystem into your existing platforms and services. Partner integrations extend proof-of-personhood to third-party applications, payment systems, and identity providers.
          </p>
        </div>

        <Callout type="info" title="Partnership required">
          Partner integrations are currently available on an invite or application basis. Open integration APIs are planned for a future release. Contact the team via the <Link to="/support" className="text-primary hover:underline">Support page</Link> to express interest.
        </Callout>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight">Integration Categories</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Card className="border-border bg-card/50">
              <CardHeader>
                <Globe className="w-7 h-7 text-primary mb-2" />
                <CardTitle>Web2 Identity Providers</CardTitle>
                <CardDescription>
                  Connect WorldID verification to existing OAuth/OIDC identity providers (Google, Auth0, Okta). Attach a "verified human" claim to existing user sessions.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Status: <span className="text-amber-400 font-medium">Early Partner Access</span>
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card/50">
              <CardHeader>
                <ShieldCheck className="w-7 h-7 text-primary mb-2" />
                <CardTitle>KYC / Compliance Bridges</CardTitle>
                <CardDescription>
                  Use nullifier-based pseudonymity in regulated contexts — satisfy Sybil-resistance requirements without collecting personally identifiable data.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Status: <span className="text-amber-400 font-medium">Pilot Phase</span>
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card/50">
              <CardHeader>
                <Coins className="w-7 h-7 text-primary mb-2" />
                <CardTitle>DeFi & On-chain Protocols</CardTitle>
                <CardDescription>
                  Gate smart contract actions (airdrops, governance votes, liquidity pools) on proof-of-personhood. Verified-unique addresses, not wallets.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Status: <span className="text-emerald-400 font-medium">Available via World Chain</span>
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card/50">
              <CardHeader>
                <Plug className="w-7 h-7 text-primary mb-2" />
                <CardTitle>Mini-app Ecosystem</CardTitle>
                <CardDescription>
                  Third-party apps inside the World App can request WorldID proofs from the host and pass them to their own backends for verification.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Status: <span className="text-emerald-400 font-medium">Available via MiniKit</span>
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight">How Verification Works for Partners</h2>
          <p className="text-muted-foreground">
            All partner integrations use the same underlying proof pipeline:
          </p>
          <ol className="list-decimal list-inside space-y-3 text-sm text-muted-foreground">
            <li>
              <span className="text-foreground font-medium">User initiates verification</span> — the WorldID widget or MiniKit triggers a ZK-proof request in the World App.
            </li>
            <li>
              <span className="text-foreground font-medium">Proof is generated on-device</span> — the Semaphore proof is created locally, no biometric data leaves the device.
            </li>
            <li>
              <span className="text-foreground font-medium">Partner backend verifies</span> — the proof payload is submitted to <code className="text-primary">developer.worldcoin.org/api/v1/verify/</code> (Worldcoin-hosted) or verified on-chain.
            </li>
            <li>
              <span className="text-foreground font-medium">Nullifier checked for uniqueness</span> — the app-scoped nullifier ensures each human can only verify once per action, per app.
            </li>
          </ol>
        </section>

        <section className="border rounded-lg bg-card/30 p-6 space-y-4">
          <h2 className="text-xl font-semibold">Become a Partner</h2>
          <p className="text-muted-foreground text-sm">
            We work closely with integration partners to ensure correctness, privacy, and a good user experience. If you're building something that would benefit from Sybil-resistance at scale, reach out.
          </p>
          <Link
            to="/support"
            className="inline-flex items-center text-primary text-sm font-medium hover:underline"
          >
            Contact us to discuss a partnership <ChevronRight className="w-4 h-4 ml-1" />
          </Link>
        </section>
      </div>
    </Layout>
  );
}
