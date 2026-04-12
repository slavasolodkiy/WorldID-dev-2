import { Layout } from "@/components/Layout";
import { Link } from "wouter";
import { ChevronRight, ArrowRight } from "lucide-react";
import { Callout } from "@/components/Callout";

export default function MiniApps() {
  return (
    <Layout title="Mini-apps & Grants">
      <div className="space-y-8">
        <div className="space-y-4">
          <div className="flex items-center text-sm text-muted-foreground space-x-2">
            <Link href="/"><a className="hover:text-foreground transition-colors">Home</a></Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground">Mini-apps</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight" data-testid="heading-miniapps">
            Mini-apps & Grants
          </h1>
          <p className="text-lg text-muted-foreground">
            Build applications that live directly inside the World App ecosystem.
          </p>
        </div>

        <Callout type="apple" title="Android support converging">
          The Mini-app host environment is actively converging on Android. The Apple iOS implementation is the canonical reference for environment variables, injection APIs, and sandbox isolation.
        </Callout>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <section className="space-y-4">
              <h2 className="text-2xl font-semibold tracking-tight">What are Mini-apps?</h2>
              <p className="text-muted-foreground">
                Mini-apps are lightweight web applications running in a secure, custom WebView within the World App. They leverage <Link href="/sdks"><a className="text-primary hover:underline">MiniKit</a></Link> to communicate with the host app.
              </p>
              <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
                <li>Native-like performance and UX</li>
                <li>Zero-install access for millions of verified users</li>
                <li>Direct integration with WorldID verification</li>
                <li>Seamless wallet interactions (Planned)</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold tracking-tight">Integration Requirements</h2>
              <p className="text-muted-foreground">
                To be listed in the World App directory, Mini-apps must meet strict criteria for privacy, security, and user experience.
              </p>
              <div className="bg-card/50 border rounded-lg p-4 text-sm text-muted-foreground">
                Currently, directory listing is managed via direct partnerships. Open submission is planned for a future phase.
              </div>
            </section>
          </div>

          <div className="space-y-6">
            <section className="border rounded-lg bg-card/30 p-6 space-y-4">
              <h2 className="text-xl font-semibold">Grants Program</h2>
              <p className="text-muted-foreground text-sm">
                We provide funding and technical support for teams building exceptional proof-of-personhood experiences.
              </p>
              <Link href="/support">
                <a className="inline-flex items-center text-primary text-sm font-medium hover:underline">
                  Inquire about grants <ArrowRight className="w-4 h-4 ml-1" />
                </a>
              </Link>
            </section>

            <section className="border rounded-lg bg-card/30 p-6 space-y-4">
              <h2 className="text-xl font-semibold">Hardware Integration</h2>
              <p className="text-muted-foreground text-sm">
                Interested in becoming an Orb provider or building custom hardware integrations?
              </p>
              <Link href="/support">
                <a className="inline-flex items-center text-primary text-sm font-medium hover:underline">
                  Provider inquiry <ArrowRight className="w-4 h-4 ml-1" />
                </a>
              </Link>
            </section>
          </div>
        </div>
      </div>
    </Layout>
  );
}
