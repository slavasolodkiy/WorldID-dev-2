import { Layout } from "@/components/Layout";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function Concepts() {
  return (
    <Layout title="Core Concepts">
      <div className="space-y-8">
        <div className="space-y-4">
          <div className="flex items-center text-sm text-muted-foreground space-x-2">
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground">Core Concepts</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight" data-testid="heading-concepts">
            Core Concepts
          </h1>
          <p className="text-lg text-muted-foreground">
            Understand the foundational primitives that make privacy-preserving proof-of-personhood possible.
          </p>
        </div>

        <div className="prose prose-invert max-w-none prose-p:text-muted-foreground prose-headings:text-foreground">
          <section className="space-y-4">
            <h2>Proof of Personhood</h2>
            <p>
              Proof of Personhood (PoP) is the core mechanism that allows an individual to prove they are a unique, living human without revealing their underlying identity. It solves the sybil attack problem in digital systems without requiring KYC, passports, or biometrics to be stored by developers.
            </p>
          </section>

          <section className="space-y-4 mt-8">
            <h2>Zero-Knowledge Proofs (ZKPs)</h2>
            <p>
              WorldID leverages Zero-Knowledge Succinct Non-Interactive Arguments of Knowledge (ZK-SNARKs). At a high level, ZKPs allow a user to prove to a verifier (your app) that they possess a valid WorldID, without revealing the ID itself. 
            </p>
            <p>
              Your application never sees the user's biometrics or their global identifier. You only receive a mathematically verifiable proof that the user is human and belongs to the valid set of users.
            </p>
          </section>

          <section className="space-y-4 mt-8">
            <h2>The Orb</h2>
            <p>
              The Orb is a custom hardware device designed to securely verify humanness and uniqueness. It captures biometric data, processes it locally into an irreversible hash (iris code), and discards the images (unless the user explicitly opts into data custody). This hardware layer provides the highest level of assurance against spoofing or AI-generated identities.
            </p>
          </section>

          <section className="space-y-4 mt-8">
            <h2>Nullifiers and Uniqueness</h2>
            <p>
              A <strong>nullifier</strong> is a deterministic hash generated uniquely for a specific user and a specific "action" within your application.
            </p>
            <ul>
              <li><strong>Cross-app privacy:</strong> The nullifier generated for User A in App 1 is completely different from the nullifier generated for User A in App 2. Apps cannot collude to track users.</li>
              <li><strong>Action uniqueness:</strong> If you want to limit a user to claiming a specific reward only once, you define an "action". The nullifier for that user+action combination will always be the same. Your backend stores this nullifier; if the same nullifier is submitted again, you know it's a duplicate attempt.</li>
            </ul>
          </section>

          <section className="space-y-4 mt-8">
            <h2>On-chain vs Off-chain Verification</h2>
            <p>
              WorldID supports two primary verification paradigms:
            </p>
            <div className="grid sm:grid-cols-2 gap-6 not-prose mt-4">
              <div className="border rounded-lg p-5 bg-card/50">
                <h4 className="font-semibold mb-2">Off-chain (Cloud API)</h4>
                <p className="text-sm text-muted-foreground">
                  Proofs are verified by the Worldcoin Developer API. Faster, cheaper, and ideal for standard web2 applications, SaaS, and games.
                </p>
              </div>
              <div className="border rounded-lg p-5 bg-card/50">
                <h4 className="font-semibold mb-2">On-chain (Smart Contracts)</h4>
                <p className="text-sm text-muted-foreground">
                  Proofs are verified directly on Ethereum/Optimism via the WorldID smart contract. Essential for DAOs, airdrops, and trustless web3 protocols. The merkle root comes directly from the protocol.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
}
