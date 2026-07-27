import { useMemo, useState } from "react";
import { PageHeader } from "../components/PageHeader";
import { SeverityBadge, StatusPill } from "../components/SeverityBadge";
import { useAlerts } from "../lib/AlertsContext";
import type { AlertStatus } from "../lib/types";
import { Search } from "lucide-react";

const FILTERS: { key: AlertStatus | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "scheduled", label: "Scheduled" },
  { key: "expired", label: "Expired" },
];

function formatDate(iso: string) {
  return new Date(iso).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function AlertLog() {
  const { alerts } = useAlerts();
  const [filter, setFilter] = useState<AlertStatus | "all">("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return alerts
      .filter((a) => filter === "all" || a.status === filter)
      .filter((a) => {
        if (!query.trim()) return true;
        const q = query.toLowerCase();
        return (
          a.eventType.toLowerCase().includes(q) ||
          a.id.toLowerCase().includes(q) ||
          a.zones.some((z) => z.county.toLowerCase().includes(q) || z.state.toLowerCase().includes(q))
        );
      })
      .sort((a, b) => new Date(b.issuedAt).getTime() - new Date(a.issuedAt).getTime());
  }, [alerts, filter, query]);

  return (
    <>
      <PageHeader title="Alert Log" subtitle="Full dispatch history, searchable and filterable." />
      <div className="flex-1 space-y-4 px-6 py-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-1 rounded-lg border border-ink-800 bg-ink-900 p-1">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                  filter === f.key ? "bg-ink-800 text-white" : "text-slate-500 hover:text-slate-300"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by event, ID, or county…"
              className="w-64 rounded-lg border border-ink-800 bg-ink-900 py-2 pl-9 pr-3 text-xs text-slate-200 outline-none focus:border-sky-400/50"
            />
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-ink-800 bg-ink-900/50">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-ink-800 text-xs uppercase tracking-wide text-slate-500">
                <th className="px-5 py-3 font-medium">ID</th>
                <th className="px-5 py-3 font-medium">Event</th>
                <th className="px-5 py-3 font-medium">Severity</th>
                <th className="px-5 py-3 font-medium">Zones</th>
                <th className="px-5 py-3 font-medium">Issued</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium text-right">Reach</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-800">
              {filtered.map((a) => (
                <tr key={a.id} className="transition hover:bg-ink-900">
                  <td className="px-5 py-3 font-mono text-xs text-slate-400">{a.id}</td>
                  <td className="px-5 py-3 font-medium text-white">{a.eventType}</td>
                  <td className="px-5 py-3">
                    <SeverityBadge severity={a.severity} size="sm" />
                  </td>
                  <td className="max-w-[220px] truncate px-5 py-3 text-xs text-slate-400">
                    {a.zones.map((z) => z.county).join(", ")}
                  </td>
                  <td className="px-5 py-3 font-mono text-xs text-slate-500">{formatDate(a.issuedAt)}</td>
                  <td className="px-5 py-3">
                    <StatusPill status={a.status} />
                  </td>
                  <td className="px-5 py-3 text-right font-mono text-xs text-slate-400">{a.reach.toLocaleString()}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-10 text-center text-sm text-slate-500">
                    No alerts match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
