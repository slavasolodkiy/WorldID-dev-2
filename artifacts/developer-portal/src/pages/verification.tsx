import { Layout } from "@/components/Layout";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { StatusBadge } from "@/components/StatusBadge";
import { Callout } from "@/components/Callout";
import { CodeBlock } from "@/components/CodeBlock";

export default function Verification() {
  return (
    <Layout title="Verification Lifecycle">
      <div className="space-y-8">
        <div className="space-y-4">
          <div className="flex items-center text-sm text-muted-foreground space-x-2">
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground">Verification</span>
          </div>
          <div className="flex items-center justify-between">
            <h1 className="text-4xl font-bold tracking-tight" data-testid="heading-verification">
              Verification Lifecycle
            </h1>
          </div>
          <p className="text-lg text-muted-foreground">
            End-to-end ZK-proof generation and backend validation flow.
          </p>
        </div>

        <Callout type="apple" title="Apple is the Reference Implementation">
          The underlying app-to-app communication mechanisms for proof delivery rely on OS-specific deep linking and IPC. The iOS implementation is currently the stable reference model.
        </Callout>

        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-semibold tracking-tight">The Verification Flow</h2>
            <StatusBadge status="stable" />
          </div>
          
          <div className="border border-border rounded-lg bg-[#0d1117] p-6 font-mono text-sm text-emerald-400 overflow-x-auto whitespace-pre">
{`[User App]                  [World App]                  [Developer Backend]
    |                            |                                |
    |--- 1. Request Proof ------>|                                |
    |   (Action, AppID)          |                                |
    |                            |                                |
    |                      (Generates ZKP)                        |
    |                            |                                |
    |<-- 2. Return Proof --------|                                |
    |   (Proof, Nullifier, Root) |                                |
    |                            |                                |
    |--- 3. Submit Payload -------------------------------------->|
    |                            |                                |
    |                            |                       (Verifies ZKP)
    |                            |                       (Checks Nullifier)
    |                            |                                |
    |<-- 4. Success / Fail ---------------------------------------|`}
          </div>

          <div className="space-y-6 text-muted-foreground">
            <div>
              <h3 className="text-foreground font-medium text-lg mb-2">1. Requesting the Proof</h3>
              <p>The developer's application prompts the user via IDKit. This triggers a deep link or internal intent opening the World App, passing the required <code>app_id</code> and <code>action</code> string.</p>
            </div>
            
            <div>
              <h3 className="text-foreground font-medium text-lg mb-2">2. Proof Generation</h3>
              <p>The World App constructs a ZK-SNARK proof locally on the device proving the user holds a valid identity in the global Merkle tree, without revealing which leaf they are.</p>
            </div>

            <div>
              <h3 className="text-foreground font-medium text-lg mb-2">3. Backend Submission</h3>
              <p>The frontend receives the cryptographic payload and forwards it to the developer's backend server. Never trust the frontend validation.</p>
            </div>

            <div>
              <h3 className="text-foreground font-medium text-lg mb-2">4. Verification & Nullifier Check</h3>
              <p>The developer's backend verifies the proof payload against the Worldcoin Developer API (or directly on-chain). It then records the <code>nullifier_hash</code> to prevent double-spending.</p>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight">Backend Verification Example</h2>
          <CodeBlock 
            language="typescript"
            code={`// Example Next.js API route
export default async function handler(req, res) {
  const proof = req.body;
  const app_id = process.env.APP_ID;
  const action = "my_action";

  // 1. Send proof to WorldID API
  const verifyRes = await fetch(
    \`https://developer.worldcoin.org/api/v1/verify/\${app_id}\`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...proof, action }),
    }
  );

  const wldResponse = await verifyRes.json();

  if (verifyRes.ok) {
    // 2. Proof is valid. Now check if nullifier_hash exists in your DB.
    // If it does, return error (duplicate action).
    // If not, save nullifier_hash to DB and grant reward.
    return res.status(200).json({ success: true });
  } else {
    return res.status(400).json({ error: wldResponse.detail });
  }
}`} 
          />
        </section>
      </div>
    </Layout>
  );
}
