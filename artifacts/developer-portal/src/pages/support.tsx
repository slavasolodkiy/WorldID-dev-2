import { Layout } from "@/components/Layout";
import { Link } from "react-router-dom";
import { ChevronRight, Code2, Handshake, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Support() {
  return (
    <Layout title="Contact & Support">
      <div className="space-y-12">
        <div className="space-y-4">
          <div className="flex items-center text-sm text-muted-foreground space-x-2">
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground">Support</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight" data-testid="heading-support">
            Contact & Inquiries
          </h1>
          <p className="text-lg text-muted-foreground">
            Select the appropriate path to route your request to the right team.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="border rounded-lg p-6 bg-card/30 space-y-4">
            <Code2 className="w-8 h-8 text-primary" />
            <h3 className="text-lg font-semibold">Developer Support</h3>
            <p className="text-sm text-muted-foreground">
              Technical issues, SDK bug reports, and API integration questions.
            </p>
            <Button variant="outline" className="w-full">Open Support Ticket</Button>
          </div>

          <div className="border rounded-lg p-6 bg-card/30 space-y-4">
            <Handshake className="w-8 h-8 text-primary" />
            <h3 className="text-lg font-semibold">Partner Integration</h3>
            <p className="text-sm text-muted-foreground">
              Mini-app directory listings, ecosystem grants, and co-marketing.
            </p>
            <Button variant="outline" className="w-full">Contact Partnerships</Button>
          </div>

          <div className="border rounded-lg p-6 bg-card/30 space-y-4">
            <Cpu className="w-8 h-8 text-primary" />
            <h3 className="text-lg font-semibold">Orb Provider</h3>
            <p className="text-sm text-muted-foreground">
              Inquiries regarding operating hardware, custom integrations, or local distribution.
            </p>
            <Button variant="outline" className="w-full">Hardware Inquiry</Button>
          </div>
        </div>

        <section className="max-w-2xl mt-12 border-t pt-12">
          <h2 className="text-2xl font-semibold tracking-tight mb-6">Send a Message</h2>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="text-sm font-medium">Topic</label>
              <select className="w-full h-10 px-3 rounded-md border bg-background text-sm">
                <option>Technical Support</option>
                <option>Partnerships</option>
                <option>Hardware/Orb</option>
                <option>Other</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Name</label>
                <Input placeholder="Alan Turing" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email</label>
                <Input type="email" placeholder="alan@example.com" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Message</label>
              <Textarea placeholder="How can we help?" className="min-h-[120px]" />
            </div>
            <Button type="button" className="bg-primary text-primary-foreground hover:bg-primary/90">
              Submit Inquiry
            </Button>
          </form>
        </section>
      </div>
    </Layout>
  );
}
