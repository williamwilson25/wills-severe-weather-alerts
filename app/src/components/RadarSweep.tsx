import type { Alert } from "../lib/types";
import { SEVERITY_STYLES } from "../lib/types";

const SEVERITY_DOT: Record<string, string> = {
  advisory: "#3ba7ff",
  watch: "#f5b400",
  warning: "#f0432c",
  emergency: "#b30f22",
};

/**
 * Abstract radar-style visualization: alert zones are plotted on a polar grid
 * by severity (ring) and a pseudo-random bearing derived from the zone id,
 * so it stays stable across renders without needing real geodata.
 */
export function RadarSweep({ alerts }: { alerts: Alert[] }) {
  const points = alerts.flatMap((alert) =>
    alert.zones.map((zone) => {
      const hash = [...zone.id].reduce((h, c) => h * 31 + c.charCodeAt(0), 7);
      const angle = (hash % 360) * (Math.PI / 180);
      const ringBySeverity: Record<string, number> = { emergency: 0.32, warning: 0.52, watch: 0.72, advisory: 0.9 };
      const radius = ringBySeverity[alert.severity] * 46;
      const x = 50 + radius * Math.cos(angle);
      const y = 50 + radius * Math.sin(angle);
      return { x, y, alert, zone };
    })
  );

  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-ink-700 bg-[radial-gradient(circle_at_center,#0f1a2e_0%,#070a12_75%)]">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
        {[46, 34.5, 23, 11.5].map((r) => (
          <circle key={r} cx="50" cy="50" r={r} fill="none" stroke="#1b2438" strokeWidth="0.4" />
        ))}
        <line x1="4" y1="50" x2="96" y2="50" stroke="#1b2438" strokeWidth="0.3" />
        <line x1="50" y1="4" x2="50" y2="96" stroke="#1b2438" strokeWidth="0.3" />
      </svg>

      <div className="absolute inset-0 origin-center animate-radar-sweep opacity-70">
        <div
          className="absolute left-1/2 top-1/2 h-1/2 w-1/2 origin-top-left"
          style={{
            background: "conic-gradient(from 0deg, rgba(56,189,248,0.35), transparent 35%)",
          }}
        />
      </div>

      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
        {points.map(({ x, y, alert, zone }) => (
          <g key={zone.id + alert.id}>
            {alert.status === "active" && (
              <circle cx={x} cy={y} r="1.4" fill="none" stroke={SEVERITY_DOT[alert.severity]} strokeWidth="0.5" className="animate-pulse-ring" />
            )}
            <circle cx={x} cy={y} r="1.6" fill={SEVERITY_DOT[alert.severity]} stroke="#05070d" strokeWidth="0.4" />
          </g>
        ))}
      </svg>

      <div className="absolute left-3 top-3 font-mono text-[10px] uppercase tracking-widest text-slate-500">Live Coverage Grid</div>
      <div className="absolute bottom-3 left-3 flex gap-3 font-mono text-[10px] text-slate-500">
        {Object.entries(SEVERITY_STYLES).map(([key, s]) => (
          <span key={key} className="flex items-center gap-1">
            <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
            {s.label}
          </span>
        ))}
      </div>
    </div>
  );
}
