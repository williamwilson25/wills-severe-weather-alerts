import { Link } from "react-router-dom";
import { ZONES } from "../lib/data";
import { useAlerts } from "../lib/AlertsContext";
import { PageHeader } from "../components/PageHeader";
import { RadarSweep } from "../components/RadarSweep";
import { SeverityBadge, StatusPill } from "../components/SeverityBadge";
import { CHANNEL_LABEL } from "../lib/types";
import { ArrowUpRight, Plus, Users, Siren, Gauge, MapPinned } from "lucide-react";

function formatReach(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${Math.round(n / 1000)}K`;
  return String(n);
}

function timeAgo(iso: string) {
  const diffMin = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (diffMin < 0) {
    const min = Math.abs(diffMin);
    return min < 60 ? `in ${min}m` : `in ${Math.round(min / 60)}h`;
  }
  if (diffMin < 60) return `${diffMin}m ago`;
  return `${Math.round(diffMin / 60)}h ago`;
}

export function Overview() {
  const { alerts } = useAlerts();
  const active = alerts.filter((a) => a.status === "active");
  const scheduled = alerts.filter((a) => a.status === "scheduled");
  const totalReach = active.reduce((s, a) => s + a.reach, 0);
  const totalPop = ZONES.reduce((s, z) => s + z.population, 0);

  const stats = [
    { label: "Active alerts", value: String(active.length), icon: Siren, tone: "text-signal-warning" },
    { label: "Population covered", value: formatReach(totalPop), icon: MapPinned, tone: "text-sky-400" },
    { label: "Current reach", value: formatReach(totalReach), icon: Users, tone: "text-signal-safe" },
    { label: "Scheduled", value: String(scheduled.length), icon: Gauge, tone: "text-signal-watch" },
  ];

  return (
    <>
      <PageHeader
        title="Overview"
        subtitle="Live status across every active watch, warning, and emergency."
        actions={
          <Link
            to="/console/compose"
            className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-sm font-semibold text-ink-950 hover:bg-slate-200"
          >
            <Plus className="h-4 w-4" /> New Alert
          </Link>
        }
      />

      <div className="flex-1 space-y-6 px-6 py-6">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl border border-ink-800 bg-ink-900/50 p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium uppercase tracking-wide text-slate-500">{s.label}</span>
                <s.icon className={`h-4 w-4 ${s.tone}`} />
              </div>
              <div className="font-display mt-2 text-2xl font-semibold text-white">{s.value}</div>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="rounded-2xl border border-ink-800 bg-ink-900/50">
            <div className="flex items-center justify-between border-b border-ink-800 px-5 py-4">
              <h2 className="font-display text-sm font-semibold text-white">Active &amp; scheduled alerts</h2>
              <Link to="/console/history" className="flex items-center gap-1 text-xs font-medium text-sky-400 hover:text-sky-300">
                View full log <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>
            <div className="divide-y divide-ink-800">
              {[...active, ...scheduled].map((alert) => (
                <div key={alert.id} className="flex flex-wrap items-center gap-4 px-5 py-4">
                  <SeverityBadge severity={alert.severity} />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium text-white">{alert.eventType}</div>
                    <div className="truncate text-xs text-slate-500">
                      {alert.zones.map((z) => `${z.county}, ${z.state}`).join(" · ")}
                    </div>
                  </div>
                  <div className="hidden font-mono text-xs text-slate-500 sm:block">{timeAgo(alert.issuedAt)}</div>
                  <div className="hidden text-xs text-slate-500 md:block">{formatReach(alert.reach)} reached</div>
                  <StatusPill status={alert.status} />
                </div>
              ))}
            </div>
          </div>

          <RadarSweep alerts={alerts} />
        </div>

        <div className="rounded-2xl border border-ink-800 bg-ink-900/50 p-5">
          <h2 className="font-display mb-4 text-sm font-semibold text-white">Channel activity, last 24h</h2>
          <div className="flex flex-wrap gap-2">
            {Object.entries(CHANNEL_LABEL).map(([key, label]) => {
              const count = alerts.filter((a) => a.channels.includes(key as keyof typeof CHANNEL_LABEL)).length;
              return (
                <div key={key} className="flex items-center gap-2 rounded-full border border-ink-700 bg-ink-950 px-3 py-1.5 text-xs text-slate-300">
                  {label}
                  <span className="rounded-full bg-ink-800 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">{count}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
