import { Layout } from "@/components/Layout";
import { Link } from "wouter";
import { CodeBlock } from "@/components/CodeBlock";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChevronRight } from "lucide-react";

export default function GettingStarted() {
  return (
    <Layout title="Getting Started">
      <div className="space-y-8">
        <div className="space-y-4">
          <div className="flex items-center text-sm text-muted-foreground space-x-2">
            <Link href="/"><a className="hover:text-foreground transition-colors">Home</a></Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground">Getting Started</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight" data-testid="heading-getting-started">
            Getting Started
          </h1>
          <p className="text-lg text-muted-foreground">
            Choose your integration path. Build a standalone web app using IDKit, or build a Mini-app that lives inside the World App.
          </p>
        </div>

        <Tabs defaultValue="idkit" className="w-full">
          <TabsList className="grid w-full grid-cols-2 max-w-md">
            <TabsTrigger value="idkit">Web Apps (IDKit)</TabsTrigger>
            <TabsTrigger value="minikit">Mini-apps (MiniKit)</TabsTrigger>
          </TabsList>
          
          <TabsContent value="idkit" className="space-y-6 pt-6">
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold tracking-tight">Integrate IDKit</h2>
              <p className="text-muted-foreground">
                IDKit is the standard way to integrate World ID into your web or mobile application. It handles the complex ZK-proof generation seamlessly.
              </p>
              
              <div className="space-y-2">
                <h3 className="text-lg font-medium">1. Install the package</h3>
                <CodeBlock code="npm install @worldcoin/idkit" language="bash" />
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-medium">2. Add the component</h3>
                <CodeBlock 
                  code={`import { IDKitWidget, VerificationLevel } from '@worldcoin/idkit'

export default function Verify() {
  return (
    <IDKitWidget
      app_id="app_your_app_id" // Get this from Developer Portal
      action="my_action" // The action you are verifying
      onSuccess={onSuccess} // Callback when verification completes
      handleVerify={handleVerify} // Optional: Backend verification
      verification_level={VerificationLevel.Orb}
    >
      {({ open }) => (
        <button onClick={open}>Verify with World ID</button>
      )}
    </IDKitWidget>
  )
}`} 
                  language="tsx" 
                />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="minikit" className="space-y-6 pt-6">
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold tracking-tight">Build with MiniKit</h2>
              <p className="text-muted-foreground">
                MiniKit allows you to build applications that run natively inside the World App, with direct access to identity and wallet features.
              </p>
              
              <div className="space-y-2">
                <h3 className="text-lg font-medium">1. Install MiniKit</h3>
                <CodeBlock code="npm install @worldcoin/minikit-js" language="bash" />
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-medium">2. Initialize in your app</h3>
                <CodeBlock 
                  code={`import { MiniKit } from '@worldcoin/minikit-js'

// Initialize early in your app lifecycle
MiniKit.install()

// Check if running inside World App
if (MiniKit.isInstalled()) {
  console.log("Running inside World App!")
}`} 
                  language="typescript" 
                />
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <div className="border-t border-border pt-8 mt-8">
          <h3 className="text-lg font-medium mb-4">What to build next</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <Link href="/concepts">
              <a className="block p-4 rounded-lg border bg-card/50 hover:border-primary/50 transition-colors">
                <div className="font-medium text-primary mb-1">Understand Core Concepts &rarr;</div>
                <div className="text-sm text-muted-foreground">Learn about ZK-proofs, nullifiers, and uniqueness guarantees.</div>
              </a>
            </Link>
            <Link href="/api-reference">
              <a className="block p-4 rounded-lg border bg-card/50 hover:border-primary/50 transition-colors">
                <div className="font-medium text-primary mb-1">Explore API Reference &rarr;</div>
                <div className="text-sm text-muted-foreground">View endpoint specifications and schemas for backend integration.</div>
              </a>
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
