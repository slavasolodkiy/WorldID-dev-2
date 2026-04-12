import { cn } from "@/lib/utils";

export type StatusVariant = "stable" | "draft" | "planned" | "not-canonical";

interface StatusBadgeProps {
  status: StatusVariant;
  label?: string;
  className?: string;
}

export function StatusBadge({ status, label, className }: StatusBadgeProps) {
  const variants = {
    stable: {
      bg: "bg-emerald-500/10",
      text: "text-emerald-400",
      border: "border-emerald-500/20",
      defaultLabel: "Stable",
    },
    draft: {
      bg: "bg-amber-500/10",
      text: "text-amber-400",
      border: "border-amber-500/20",
      defaultLabel: "Draft",
    },
    planned: {
      bg: "bg-blue-500/10",
      text: "text-blue-400",
      border: "border-blue-500/20",
      defaultLabel: "Planned",
    },
    "not-canonical": {
      bg: "bg-rose-500/10",
      text: "text-rose-400",
      border: "border-rose-500/20",
      defaultLabel: "Not Yet Canonical",
    },
  };

  const selected = variants[status];

  return (
    <span
      data-testid={`status-badge-${status}`}
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
        selected.bg,
        selected.text,
        selected.border,
        className
      )}
    >
      {label || selected.defaultLabel}
    </span>
  );
}
