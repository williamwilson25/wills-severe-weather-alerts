import { SEVERITY_STYLES, type Severity } from "../lib/types";

export function SeverityBadge({ severity, size = "md" }: { severity: Severity; size?: "sm" | "md" }) {
  const s = SEVERITY_STYLES[severity];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-medium ${s.bg} ${s.border} ${s.text} ${
        size === "sm" ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-xs"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  );
}

export function StatusPill({ status }: { status: string }) {
  const map: Record<string, string> = {
    active: "bg-signal-safe/10 text-signal-safe border-signal-safe/30",
    scheduled: "bg-signal-advisory/10 text-signal-advisory border-signal-advisory/30",
    draft: "bg-ink-500/20 text-slate-300 border-ink-500/40",
    expired: "bg-ink-600/30 text-slate-400 border-ink-600/50",
    cancelled: "bg-ink-600/30 text-slate-500 border-ink-600/50",
  };
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium capitalize ${map[status] ?? map.draft}`}>
      {status}
    </span>
  );
}
