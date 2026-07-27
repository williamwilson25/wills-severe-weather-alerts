import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageHeader } from "../components/PageHeader";
import { SeverityBadge } from "../components/SeverityBadge";
import { useAlerts } from "../lib/AlertsContext";
import { EVENT_SEVERITY, EVENT_TEMPLATES, ZONES, reachEstimate } from "../lib/data";
import { CHANNEL_LABEL, type Alert, type Channel, type EventType } from "../lib/types";
import { CheckCircle2, ShieldAlert, Sparkles, Send, RotateCcw } from "lucide-react";

const EVENT_TYPES = Object.keys(EVENT_SEVERITY) as EventType[];
const CHANNELS = Object.keys(CHANNEL_LABEL) as Channel[];

const DEFAULT_CHANNELS: Channel[] = ["push", "sms", "email", "website-banner"];

function draftNarrative(eventType: EventType, zoneNames: string[]) {
  const location = zoneNames.join("; ") || "the selected area";
  return EVENT_TEMPLATES[eventType]
    .replaceAll("{location}", location)
    .replaceAll("{direction}", "northeast")
    .replaceAll("{speed}", "50");
}

export function Compose() {
  const navigate = useNavigate();
  const { addAlert } = useAlerts();

  const [eventType, setEventType] = useState<EventType>("Tornado Warning");
  const [zoneIds, setZoneIds] = useState<string[]>([ZONES[0].id]);
  const [channels, setChannels] = useState<Channel[]>(DEFAULT_CHANNELS);
  const [confirmed, setConfirmed] = useState(false);
  const [dispatched, setDispatched] = useState<Alert | null>(null);

  const severity = EVENT_SEVERITY[eventType];
  const zones = useMemo(() => ZONES.filter((z) => zoneIds.includes(z.id)), [zoneIds]);
  const narrative = useMemo(
    () => draftNarrative(eventType, zones.map((z) => `${z.county}, ${z.state}`)),
    [eventType, zones]
  );
  const [narrativeOverride, setNarrativeOverride] = useState<string | null>(null);
  const finalNarrative = narrativeOverride ?? narrative;

  const reach = reachEstimate(zones, channels);
  const requiresConfirmation = severity === "emergency" || severity === "warning";
  const canDispatch = zones.length > 0 && channels.length > 0 && (!requiresConfirmation || confirmed);

  function toggleZone(id: string) {
    setZoneIds((prev) => (prev.includes(id) ? prev.filter((z) => z !== id) : [...prev, id]));
  }
  function toggleChannel(c: Channel) {
    setChannels((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]));
  }

  function handleDispatch() {
    const now = new Date();
    const alert: Alert = {
      id: `AL-${Math.floor(10000 + Math.random() * 89999)}`,
      eventType,
      severity,
      headline: `${eventType.toUpperCase()} — ${zones.map((z) => z.county).join(", ")}`,
      narrative: finalNarrative,
      zones,
      channels,
      status: "active",
      confidence: 90,
      issuedAt: now.toISOString(),
      expiresAt: new Date(now.getTime() + 45 * 60_000).toISOString(),
      issuedBy: "W. Wilson · Duty Meteorologist",
      reach,
      acknowledgedRate: 0,
      sourceVerified: true,
    };
    addAlert(alert);
    setDispatched(alert);
  }

  function resetForm() {
    setDispatched(null);
    setNarrativeOverride(null);
    setConfirmed(false);
  }

  if (dispatched) {
    return (
      <>
        <PageHeader title="Compose Alert" subtitle="Dispatch confirmation" />
        <div className="flex flex-1 items-center justify-center px-6 py-16">
          <div className="w-full max-w-lg rounded-2xl border border-signal-safe/30 bg-signal-safe/5 p-8 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-signal-safe/10">
              <CheckCircle2 className="h-6 w-6 text-signal-safe" />
            </div>
            <h2 className="font-display text-xl font-semibold text-white">Alert dispatched</h2>
            <p className="mt-2 text-sm text-slate-400">
              {dispatched.id} sent across {dispatched.channels.length} channel{dispatched.channels.length === 1 ? "" : "s"} to an
              estimated {dispatched.reach.toLocaleString()} people.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <button
                onClick={resetForm}
                className="inline-flex items-center gap-1.5 rounded-lg border border-ink-700 bg-ink-900 px-4 py-2 text-sm font-medium text-slate-200 hover:border-ink-600"
              >
                <RotateCcw className="h-4 w-4" /> Compose another
              </button>
              <button
                onClick={() => navigate("/console")}
                className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-ink-950 hover:bg-slate-200"
              >
                View on dashboard
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeader title="Compose Alert" subtitle="Draft an alert, review, and dispatch across every channel." />
      <div className="grid flex-1 gap-6 px-6 py-6 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <section className="rounded-2xl border border-ink-800 bg-ink-900/50 p-5">
            <h3 className="font-display mb-3 text-sm font-semibold text-white">1. Event type</h3>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {EVENT_TYPES.map((type) => (
                <button
                  key={type}
                  onClick={() => setEventType(type)}
                  className={`rounded-lg border px-3 py-2.5 text-left text-xs font-medium transition ${
                    eventType === type
                      ? "border-sky-400/50 bg-sky-400/10 text-white"
                      : "border-ink-700 bg-ink-950 text-slate-400 hover:border-ink-600"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
            <div className="mt-3">
              <SeverityBadge severity={severity} />
            </div>
          </section>

          <section className="rounded-2xl border border-ink-800 bg-ink-900/50 p-5">
            <h3 className="font-display mb-3 text-sm font-semibold text-white">2. Affected zones</h3>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {ZONES.map((zone) => (
                <label
                  key={zone.id}
                  className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-xs transition ${
                    zoneIds.includes(zone.id) ? "border-sky-400/50 bg-sky-400/10 text-white" : "border-ink-700 bg-ink-950 text-slate-400"
                  }`}
                >
                  <input type="checkbox" className="hidden" checked={zoneIds.includes(zone.id)} onChange={() => toggleZone(zone.id)} />
                  <span className="truncate">
                    {zone.county}, {zone.state}
                  </span>
                </label>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-ink-800 bg-ink-900/50 p-5">
            <div className="mb-3 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-orange-400" />
              <h3 className="font-display text-sm font-semibold text-white">3. Drafted narrative</h3>
            </div>
            <textarea
              value={finalNarrative}
              onChange={(e) => setNarrativeOverride(e.target.value)}
              rows={4}
              className="w-full resize-none rounded-lg border border-ink-700 bg-ink-950 p-3 text-sm text-slate-200 outline-none focus:border-sky-400/60"
            />
            <p className="mt-2 text-xs text-slate-500">Auto-drafted from the event template — edit freely before dispatch.</p>
          </section>

          <section className="rounded-2xl border border-ink-800 bg-ink-900/50 p-5">
            <h3 className="font-display mb-3 text-sm font-semibold text-white">4. Dispatch channels</h3>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {CHANNELS.map((c) => (
                <label
                  key={c}
                  className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-xs transition ${
                    channels.includes(c) ? "border-orange-400/50 bg-orange-400/10 text-white" : "border-ink-700 bg-ink-950 text-slate-400"
                  }`}
                >
                  <input type="checkbox" className="hidden" checked={channels.includes(c)} onChange={() => toggleChannel(c)} />
                  {CHANNEL_LABEL[c]}
                </label>
              ))}
            </div>
          </section>
        </div>

        <aside className="h-fit space-y-4 lg:sticky lg:top-20">
          <div className="rounded-2xl border border-ink-800 bg-ink-900/50 p-5">
            <h3 className="font-display mb-3 text-sm font-semibold text-white">Preview</h3>
            <div className="rounded-lg border border-ink-700 bg-ink-950 p-4">
              <SeverityBadge severity={severity} size="sm" />
              <div className="mt-2 text-sm font-semibold text-white">{eventType.toUpperCase()}</div>
              <div className="mt-1 text-xs text-slate-500">
                {zones.length ? zones.map((z) => `${z.county}, ${z.state}`).join(" · ") : "No zones selected"}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-400">{finalNarrative}</p>
            </div>
            <dl className="mt-4 space-y-2 text-xs">
              <div className="flex justify-between">
                <dt className="text-slate-500">Estimated reach</dt>
                <dd className="font-mono text-slate-300">{reach.toLocaleString()}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Channels selected</dt>
                <dd className="font-mono text-slate-300">{channels.length}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Zones selected</dt>
                <dd className="font-mono text-slate-300">{zones.length}</dd>
              </div>
            </dl>
          </div>

          {requiresConfirmation && (
            <div className="rounded-2xl border border-signal-warning/30 bg-signal-warning/5 p-4">
              <div className="flex items-start gap-2">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-signal-warning" />
                <div>
                  <p className="text-xs font-medium text-white">Two-person confirmation required</p>
                  <p className="mt-1 text-xs text-slate-400">This severity requires a second authorized reviewer before dispatch.</p>
                </div>
              </div>
              <label className="mt-3 flex items-center gap-2 text-xs text-slate-300">
                <input type="checkbox" checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)} />
                A second reviewer has verified this alert
              </label>
            </div>
          )}

          <button
            disabled={!canDispatch}
            onClick={handleDispatch}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-sky-400 to-orange-500 px-4 py-3 text-sm font-semibold text-ink-950 transition disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Send className="h-4 w-4" /> Dispatch Alert
          </button>
        </aside>
      </div>
    </>
  );
}
