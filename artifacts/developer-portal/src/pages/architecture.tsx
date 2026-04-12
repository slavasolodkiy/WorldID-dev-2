import { Layout } from "@/components/Layout";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function Architecture() {
  return (
    <Layout title="Architecture Decision">
      <div className="space-y-8">
        <div className="space-y-4">
          <div className="flex items-center text-sm text-muted-foreground space-x-2">
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground">Architecture</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight" data-testid="heading-architecture">
            Architecture Decision
          </h1>
          <p className="text-lg text-muted-foreground">
            Context and reasoning behind the developer-facing surface structure.
          </p>
        </div>

        <div className="prose prose-invert max-w-none prose-p:text-muted-foreground prose-headings:text-foreground border rounded-lg bg-card/10 p-8">
          <h2 className="mt-0">Context</h2>
          <p>
            The ecosystem currently consists of several internal repositories (Apple, Android, Website) with varying degrees of consistency. The consumer website serves primarily as a marketing and acquisition layer.
          </p>
          <p>
            There is a requirement for a dedicated surface to help external developers understand, evaluate, and integrate the protocol. This surface must be honest about current platform gaps rather than presenting a façade of unity.
          </p>

          <h2>Decision: Standalone Portal</h2>
          <p>
            We have established this Developer Portal as a standalone repository/artifact, completely decoupled from the consumer website. 
          </p>
          <ul>
            <li><strong>Focus:</strong> It prevents developer documentation from being diluted by consumer marketing funnels.</li>
            <li><strong>Modularity:</strong> The current SPA architecture is modular. If the API reference surface grows substantially, the <code>/api-reference</code> routes can easily be split into a dedicated OpenAPI-driven docs generator (like Stoplight or Redocly), while keeping this portal for conceptual overviews and account management.</li>
          </ul>

          <h2>Decision: Apple as Reference Model</h2>
          <p>
            Until the Android architecture fully converges, the <strong>iOS/Apple implementation is declared the canonical reference model</strong> for auth, sessions, and enclave mechanics.
          </p>
          <ul>
            <li>Rather than abstracting the differences, we explicitly tag documentation with status badges (e.g., <code>Stable on Apple</code>, <code>Draft on Android</code>).</li>
            <li>This ensures external developers do not build against Android architectures that are scheduled for deprecation or refactoring.</li>
          </ul>

          <h2>Boundaries</h2>
          <p>
            <strong>Where the portal ends:</strong> The Developer Portal is responsible for SDK distribution, conceptual understanding, and API definitions. 
            <br/><br/>
            <strong>Where product begins:</strong> Execution of actual transactions, management of World ID states, and end-user data remain strictly within the World App clients and the core backend. The portal will not replicate wallet functionality.
          </p>
        </div>
      </div>
    </Layout>
  );
}
