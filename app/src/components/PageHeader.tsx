import type { ReactNode } from "react";

export function PageHeader({
  title,
  subtitle,
  actions,
}: {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
}) {
  return (
    <header className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-4 border-b border-ink-800 bg-ink-950/90 px-6 py-4 backdrop-blur">
      <div>
        <div className="mb-1 flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-signal-safe/30 bg-signal-safe/10 px-2 py-0.5 text-[11px] font-medium text-signal-safe">
            <span className="h-1.5 w-1.5 rounded-full bg-signal-safe" />
            Sandbox Environment
          </span>
          <span className="font-mono text-[11px] text-slate-600">not connected to live NWS/IPAWS feeds</span>
        </div>
        <h1 className="font-display text-2xl font-semibold text-white">{title}</h1>
        {subtitle && <p className="mt-0.5 text-sm text-slate-400">{subtitle}</p>}
      </div>
      {actions && <div className="flex items-center gap-3">{actions}</div>}
    </header>
  );
}
