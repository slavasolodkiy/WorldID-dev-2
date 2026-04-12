import { Layout } from "@/components/Layout";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { StatusBadge } from "@/components/StatusBadge";
import { Callout } from "@/components/Callout";

export default function Wallet() {
  return (
    <Layout title="Wallet & Transactions">
      <div className="space-y-8">
        <div className="space-y-4">
          <div className="flex items-center text-sm text-muted-foreground space-x-2">
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground">Wallet</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight" data-testid="heading-wallet">
            Wallet & Transactions
          </h1>
          <p className="text-lg text-muted-foreground">
            WLD token integration, transaction primitives, and the grants model.
          </p>
        </div>

        <Callout type="warning" title="API Surface Pending Standardization">
          The transaction APIs and wallet primitives described here are currently in active development. Signatures and endpoints are subject to change. Do not build production systems against these conceptual models yet.
        </Callout>

        <div className="space-y-8">
          <section className="border rounded-lg bg-card/30 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Transaction Signing Flow</h2>
              <StatusBadge status="planned" />
            </div>
            <p className="text-muted-foreground mb-4">
              The intended transaction model allows Mini-apps and verified external applications to request token transfers from the user's World App wallet.
            </p>
            <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
              <li>App constructs an unsigned transaction payload.</li>
              <li>Payload is passed to World App via intent/deeplink.</li>
              <li>World App presents secure UI to user for confirmation.</li>
              <li>World App signs transaction using enclave keys and broadcasts to network.</li>
              <li>App receives transaction hash to monitor completion.</li>
            </ul>
          </section>

          <section className="border rounded-lg bg-card/30 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Payment Primitives</h2>
              <StatusBadge status="draft" />
            </div>
            <p className="text-muted-foreground mb-4">
              Underlying building blocks for ecosystem economics.
            </p>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-foreground">WLD Transfers</h4>
                <p className="text-sm text-muted-foreground">Standard ERC-20 transfers on Optimism. Gasless (sponsored) for verified humans.</p>
              </div>
              <div>
                <h4 className="font-medium text-foreground">App Grants</h4>
                <p className="text-sm text-muted-foreground">Mechanisms for applications to disburse WLD rewards for verified unique actions, leveraging nullifier checks to prevent abuse.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
}
