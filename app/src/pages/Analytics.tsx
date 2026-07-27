import { useMemo } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { PageHeader } from "../components/PageHeader";
import { useAlerts } from "../lib/AlertsContext";
import { CHANNEL_LABEL, SEVERITY_STYLES, type Severity } from "../lib/types";

const SEVERITY_HEX: Record<Severity, string> = {
  advisory: "#3ba7ff",
  watch: "#f5b400",
  warning: "#f0432c",
  emergency: "#b30f22",
};

export function Analytics() {
  const { alerts } = useAlerts();

  const bySeverity = useMemo(() => {
    return (Object.keys(SEVERITY_STYLES) as Severity[]).map((sev) => ({
      severity: SEVERITY_STYLES[sev].label,
      reach: alerts.filter((a) => a.severity === sev).reduce((s, a) => s + a.reach, 0),
      fill: SEVERITY_HEX[sev],
    }));
  }, [alerts]);

  const byChannel = useMemo(() => {
    return Object.entries(CHANNEL_LABEL)
      .map(([key, label]) => ({
        name: label,
        value: alerts.filter((a) => a.channels.includes(key as keyof typeof CHANNEL_LABEL)).length,
      }))
      .filter((d) => d.value > 0);
  }, [alerts]);

  const dispatched = alerts.filter((a) => a.status !== "draft" && a.status !== "scheduled");
  const avgAck = dispatched.length
    ? Math.round(dispatched.reduce((s, a) => s + a.acknowledgedRate, 0) / dispatched.length)
    : 0;
  const avgConfidence = dispatched.length
    ? Math.round(dispatched.reduce((s, a) => s + a.confidence, 0) / dispatched.length)
    : 0;
  const totalReach = dispatched.reduce((s, a) => s + a.reach, 0);

  const donutColors = ["#3ba7ff", "#38bdf8", "#22c58b", "#f5b400", "#f0432c", "#a78bfa", "#f97316", "#94a3b8"];

  return (
    <>
      <PageHeader title="Analytics" subtitle="Reach and acknowledgment across every alert issued." />
      <div className="flex-1 space-y-6 px-6 py-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { label: "Total estimated reach", value: totalReach.toLocaleString() },
            { label: "Avg. acknowledgment rate", value: `${avgAck}%` },
            { label: "Avg. dispatch confidence", value: `${avgConfidence}%` },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl border border-ink-800 bg-ink-900/50 p-5">
              <div className="text-xs font-medium uppercase tracking-wide text-slate-500">{s.label}</div>
              <div className="font-display mt-2 text-2xl font-semibold text-white">{s.value}</div>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-ink-800 bg-ink-900/50 p-5">
            <h3 className="font-display mb-4 text-sm font-semibold text-white">Reach by severity</h3>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={bySeverity}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1b2438" vertical={false} />
                <XAxis dataKey="severity" stroke="#47526e" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#47526e" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `${v / 1000}k`} />
                <Tooltip
                  contentStyle={{ background: "#0f1524", border: "1px solid #1b2438", borderRadius: 8, fontSize: 12 }}
                  labelStyle={{ color: "#e7ebf3" }}
                  formatter={(v) => Number(v).toLocaleString()}
                />
                <Bar dataKey="reach" radius={[6, 6, 0, 0]}>
                  {bySeverity.map((d) => (
                    <Cell key={d.severity} fill={d.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="rounded-2xl border border-ink-800 bg-ink-900/50 p-5">
            <h3 className="font-display mb-4 text-sm font-semibold text-white">Alerts by channel</h3>
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={byChannel} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={2}>
                  {byChannel.map((d, i) => (
                    <Cell key={d.name} fill={donutColors[i % donutColors.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: "#0f1524", border: "1px solid #1b2438", borderRadius: 8, fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-400">
              {byChannel.map((d, i) => (
                <span key={d.name} className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full" style={{ background: donutColors[i % donutColors.length] }} />
                  {d.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-ink-800 bg-ink-900/50 p-5">
          <h3 className="font-display mb-4 text-sm font-semibold text-white">Acknowledgment rate by alert</h3>
          <div className="space-y-3">
            {dispatched.map((a) => (
              <div key={a.id} className="flex items-center gap-3">
                <span className="w-24 shrink-0 font-mono text-xs text-slate-500">{a.id}</span>
                <span className="w-44 shrink-0 truncate text-xs text-slate-300">{a.eventType}</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-ink-800">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${a.acknowledgedRate}%`, background: SEVERITY_HEX[a.severity] }}
                  />
                </div>
                <span className="w-10 shrink-0 text-right font-mono text-xs text-slate-400">{a.acknowledgedRate}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
