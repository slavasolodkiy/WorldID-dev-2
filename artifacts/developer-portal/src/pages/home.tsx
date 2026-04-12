import { Layout } from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowRight, Terminal, Grid, Shield, Wallet } from "lucide-react";
import { CodeBlock } from "@/components/CodeBlock";

export default function Home() {
  return (
    <Layout title="Home">
      <div className="space-y-12">
        <section className="space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight" data-testid="heading-home">
            Build with verified human identity
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
            The privacy-preserving proof-of-personhood protocol. Integrate WorldID to ensure your users are unique humans, not bots.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Link href="/getting-started">
              <a className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90">
                Quick Start
              </a>
            </Link>
            <Link href="/api-reference">
              <a className="inline-flex h-10 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground">
                API Reference
              </a>
            </Link>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold tracking-tight mb-6">Ecosystem Overview</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Link href="/auth-identity">
              <Card className="hover:border-primary/50 transition-colors cursor-pointer h-full border-border bg-card/50">
                <CardHeader>
                  <Shield className="w-8 h-8 text-primary mb-2" />
                  <CardTitle>Auth & Identity</CardTitle>
                  <CardDescription>Device-based session model and secure credential storage.</CardDescription>
                </CardHeader>
              </Card>
            </Link>
            
            <Link href="/verification">
              <Card className="hover:border-primary/50 transition-colors cursor-pointer h-full border-border bg-card/50">
                <CardHeader>
                  <Terminal className="w-8 h-8 text-primary mb-2" />
                  <CardTitle>Verification Lifecycle</CardTitle>
                  <CardDescription>End-to-end ZK-proof generation and backend validation flow.</CardDescription>
                </CardHeader>
              </Card>
            </Link>

            <Link href="/wallet">
              <Card className="hover:border-primary/50 transition-colors cursor-pointer h-full border-border bg-card/50">
                <CardHeader>
                  <Wallet className="w-8 h-8 text-primary mb-2" />
                  <CardTitle>Wallet & Transactions</CardTitle>
                  <CardDescription>WLD token integration and payment primitives.</CardDescription>
                </CardHeader>
              </Card>
            </Link>

            <Link href="/mini-apps">
              <Card className="hover:border-primary/50 transition-colors cursor-pointer h-full border-border bg-card/50">
                <CardHeader>
                  <Grid className="w-8 h-8 text-primary mb-2" />
                  <CardTitle>Mini-apps</CardTitle>
                  <CardDescription>Build inside the World App. Grants and partner integrations.</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          </div>
        </section>

        <section className="border rounded-lg bg-card/30 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold tracking-tight">Recent Updates</h2>
            <Link href="/changelog">
              <a className="text-sm text-primary hover:underline flex items-center gap-1">
                View all <ArrowRight className="w-4 h-4" />
              </a>
            </Link>
          </div>
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-2">
              <span className="text-sm font-mono text-muted-foreground w-24 shrink-0">Oct 24</span>
              <div>
                <h3 className="font-medium">Apple Reference Model Finalized</h3>
                <p className="text-sm text-muted-foreground">The device-based session model is now stable on Apple platforms.</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-2">
              <span className="text-sm font-mono text-muted-foreground w-24 shrink-0">Oct 12</span>
              <div>
                <h3 className="font-medium">Developer Portal Launched</h3>
                <p className="text-sm text-muted-foreground">A unified interface for exploring the WorldID integration ecosystem.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
