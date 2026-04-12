import { ReactNode } from "react";
import { Info, AlertTriangle, AlertCircle, Smartphone, Apple } from "lucide-react";
import { cn } from "@/lib/utils";

export type CalloutType = "info" | "warning" | "error" | "apple" | "android";

interface CalloutProps {
  type: CalloutType;
  title: string;
  children: ReactNode;
  className?: string;
}

export function Callout({ type, title, children, className }: CalloutProps) {
  const variants = {
    info: {
      bg: "bg-blue-500/10",
      border: "border-blue-500/20",
      icon: <Info className="w-5 h-5 text-blue-400" />,
      titleColor: "text-blue-400",
    },
    warning: {
      bg: "bg-amber-500/10",
      border: "border-amber-500/20",
      icon: <AlertTriangle className="w-5 h-5 text-amber-400" />,
      titleColor: "text-amber-400",
    },
    error: {
      bg: "bg-rose-500/10",
      border: "border-rose-500/20",
      icon: <AlertCircle className="w-5 h-5 text-rose-400" />,
      titleColor: "text-rose-400",
    },
    apple: {
      bg: "bg-purple-500/10",
      border: "border-purple-500/20",
      icon: <Apple className="w-5 h-5 text-purple-400" />,
      titleColor: "text-purple-400",
    },
    android: {
      bg: "bg-slate-500/10",
      border: "border-slate-500/20",
      icon: <Smartphone className="w-5 h-5 text-slate-400" />,
      titleColor: "text-slate-400",
    },
  };

  const selected = variants[type];

  return (
    <div className={cn("my-6 rounded-lg border p-4 flex gap-4", selected.bg, selected.border, className)}>
      <div className="shrink-0 mt-0.5">{selected.icon}</div>
      <div className="flex-1 space-y-1.5">
        <h5 className={cn("font-medium leading-none", selected.titleColor)}>{title}</h5>
        <div className="text-sm text-muted-foreground leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
}
