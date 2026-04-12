import { Layout } from "@/components/Layout";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { StatusBadge } from "@/components/StatusBadge";
import { Callout } from "@/components/Callout";

export default function AuthIdentity() {
  return (
    <Layout title="Auth & Identity">
      <div className="space-y-8">
        <div className="space-y-4">
          <div className="flex items-center text-sm text-muted-foreground space-x-2">
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground">Auth & Identity</span>
          </div>
          <div className="flex items-center justify-between">
            <h1 className="text-4xl font-bold tracking-tight" data-testid="heading-auth">
              Auth & Identity
            </h1>
          </div>
          <p className="text-lg text-muted-foreground">
            Session models, device-based identity, and secure credential storage for the World ecosystem.
          </p>
        </div>

        <Callout type="apple" title="Apple is the Reference Implementation">
          The session model and secure enclave storage patterns are currently stable on Apple platforms. Android implementations are actively converging toward this standard but remain in draft status. Treat Apple as the canonical source of truth for auth flows.
        </Callout>

        <div className="space-y-12">
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-semibold tracking-tight">Session Model</h2>
              <StatusBadge status="stable" label="Stable on Apple" />
              <StatusBadge status="draft" label="Draft on Android" />
            </div>
            <p className="text-muted-foreground leading-relaxed">
              The World ecosystem utilizes a device-bound session model. Sessions are not simple bearer tokens; they are cryptographically tied to the hardware they were initiated on.
            </p>
            <div className="p-6 border bg-card/30 rounded-lg space-y-4">
              <h3 className="font-medium">Lifecycle</h3>
              <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
                <li>User initiates authentication via local biometrics (FaceID/TouchID).</li>
                <li>Device generates a secure enclave keypair.</li>
                <li>Public key is registered with the session infrastructure.</li>
                <li>Subsequent requests are signed by the device hardware.</li>
              </ol>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight">Credential Storage</h2>
            <p className="text-muted-foreground leading-relaxed">
              Private keys and sensitive identity material never leave the device hardware enclave. The application logic only interacts with opaque references to these keys.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="border p-4 rounded-lg bg-card/50">
                <h4 className="font-medium mb-1">Apple (Reference)</h4>
                <p className="text-sm text-muted-foreground">Utilizes Secure Enclave and Keychain. Operations require local biometric validation per transaction.</p>
              </div>
              <div className="border p-4 rounded-lg bg-card/50">
                <h4 className="font-medium mb-1">Android (Converging)</h4>
                <p className="text-sm text-muted-foreground">Migrating toward Android Keystore system with StrongBox requirements for hardware-backed security.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
}
