import { NavLink, useLocation } from "react-router-dom";
import { Terminal, Book, Box, Shield, Zap, Wallet, Grid, Code, Wrench, ListTree, Layers, MessageSquare, Plug } from "lucide-react";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";

const navigation = [
  {
    group: "Overview",
    items: [
      { href: "/", label: "Home", icon: Terminal },
      { href: "/getting-started", label: "Getting Started", icon: Zap },
      { href: "/concepts", label: "Core Concepts", icon: Book },
    ],
  },
  {
    group: "Ecosystem",
    items: [
      { href: "/auth-identity", label: "Auth & Identity", icon: Shield },
      { href: "/verification", label: "Verification Lifecycle", icon: Box },
      { href: "/wallet", label: "Wallet & Transactions", icon: Wallet },
      { href: "/mini-apps", label: "Mini-apps & Grants", icon: Grid },
      { href: "/partner-integrations", label: "Partner Integrations", icon: Plug },
    ],
  },
  {
    group: "Reference",
    items: [
      { href: "/api-reference", label: "API Reference", icon: Code },
      { href: "/sdks", label: "SDKs & Examples", icon: Wrench },
    ],
  },
  {
    group: "About",
    items: [
      { href: "/changelog", label: "Changelog & Roadmap", icon: ListTree },
      { href: "/architecture", label: "Architecture Decision", icon: Layers },
      { href: "/support", label: "Contact & Support", icon: MessageSquare },
    ],
  }
];

export function Sidebar() {
  const location = useLocation();

  return (
    <aside className="w-64 border-r border-sidebar-border bg-sidebar flex flex-col shrink-0">
      <div className="h-16 flex items-center px-6 border-b border-sidebar-border shrink-0">
        <NavLink to="/" className="flex items-center gap-2" data-testid="link-logo">
          <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center text-primary-foreground font-bold tracking-tighter">
            WID
          </div>
          <span className="font-semibold tracking-tight">WorldID Dev</span>
        </NavLink>
      </div>
      
      <ScrollArea className="flex-1 py-6 px-4">
        <nav className="space-y-8">
          {navigation.map((group) => (
            <div key={group.group}>
              <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 px-2">
                {group.group}
              </h4>
              <ul className="space-y-1">
                {group.items.map((item) => {
                  const isActive = location.pathname === item.href;
                  return (
                    <li key={item.href}>
                      <NavLink to={item.href}>
                        <div
                          data-testid={`nav-link-${item.href.replace("/", "") || "home"}`}
                          className={cn(
                            "flex items-center gap-3 px-2 py-2 rounded-md text-sm transition-colors cursor-pointer",
                            isActive
                              ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                              : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-foreground"
                          )}
                        >
                          <item.icon className={cn("w-4 h-4", isActive ? "text-primary" : "opacity-70")} />
                          {item.label}
                        </div>
                      </NavLink>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </ScrollArea>
    </aside>
  );
}
