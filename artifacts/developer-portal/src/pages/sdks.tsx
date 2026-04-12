import { Layout } from "@/components/Layout";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { CodeBlock } from "@/components/CodeBlock";

export default function SDKs() {
  return (
    <Layout title="SDKs & Examples">
      <div className="space-y-12">
        <div className="space-y-4">
          <div className="flex items-center text-sm text-muted-foreground space-x-2">
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground">SDKs & Examples</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight" data-testid="heading-sdks">
            SDKs & Libraries
          </h1>
          <p className="text-lg text-muted-foreground">
            Official tools for integrating with the ecosystem.
          </p>
        </div>

        <section className="space-y-6">
          <div className="border-b pb-4">
            <h2 className="text-2xl font-semibold tracking-tight">IDKit</h2>
            <p className="text-muted-foreground mt-2">The standard widget for external web applications.</p>
          </div>
          
          <div className="space-y-4">
            <CodeBlock code="npm install @worldcoin/idkit" language="bash" />
            
            <h3 className="text-lg font-medium pt-4">Advanced Configuration</h3>
            <p className="text-sm text-muted-foreground">Handling dynamic signals and verification levels.</p>
            <CodeBlock 
              language="tsx"
              code={`import { IDKitWidget, VerificationLevel, ISuccessResult } from '@worldcoin/idkit'

function AdvancedVerification() {
  const onSuccess = (result: ISuccessResult) => {
    // Cryptographic proof returned successfully
    console.log("Nullifier:", result.nullifier_hash);
  };

  return (
    <IDKitWidget
      app_id="app_xxx"
      action="vote_proposal_1"
      signal="user_wallet_address" // Bind proof to a specific address
      verification_level={VerificationLevel.Orb} // Require Orb, not just device
      onSuccess={onSuccess}
    >
      {({ open }) => <button onClick={open}>Vote Now</button>}
    </IDKitWidget>
  )
}`}
            />
          </div>
        </section>

        <section className="space-y-6">
          <div className="border-b pb-4">
            <h2 className="text-2xl font-semibold tracking-tight">MiniKit</h2>
            <p className="text-muted-foreground mt-2">The bridge SDK for Mini-apps running inside World App.</p>
          </div>
          
          <div className="space-y-4">
            <CodeBlock code="npm install @worldcoin/minikit-js" language="bash" />
            
            <h3 className="text-lg font-medium pt-4">Commands and Events</h3>
            <p className="text-sm text-muted-foreground">Triggering native functionality.</p>
            <CodeBlock 
              language="typescript"
              code={`import { MiniKit } from '@worldcoin/minikit-js'

// Triggering native verification UI
const verifyPayload = {
  action: "claim_daily",
  verification_level: "orb"
};

MiniKit.commands.verify(verifyPayload);

// Listening for the native response
MiniKit.subscribe('verify', (response) => {
  if (response.status === 'success') {
    submitToBackend(response.proof);
  }
});`}
            />
          </div>
        </section>
      </div>
    </Layout>
  );
}
