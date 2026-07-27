import { Link } from "react-router-dom";
import {
  Radio,
  Zap,
  ShieldCheck,
  Wand2,
  Radar,
  BarChart3,
  ArrowRight,
  CheckCircle2,
  Timer,
  Users,
} from "lucide-react";

const FEATURES = [
  {
    icon: Wand2,
    title: "NWS-style drafting assist",
    body: "Pick an event type and zones — StormRelay assembles a compliant headline and narrative in seconds, ready for a human to review and issue.",
  },
  {
    icon: Radio,
    title: "One send, every channel",
    body: "Wireless Emergency Alerts, SMS, push, email, outdoor sirens, and broadcast crawl text — dispatched together from a single composer, not eight separate tools.",
  },
  {
    icon: Radar,
    title: "Live coverage grid",
    body: "See every active watch, warning, and emergency plotted by severity the moment it goes out, without needing a GIS team to build the map.",
  },
  {
    icon: ShieldCheck,
    title: "Two-person confirmation",
    body: "High-severity alerts require a second authorized reviewer before dispatch — built for agencies that can't afford a fat-fingered warning.",
  },
  {
    icon: BarChart3,
    title: "Reach & acknowledgment analytics",
    body: "Track estimated population reach and acknowledgment rate per alert, per channel, per county — so you know what actually worked.",
  },
  {
    icon: Timer,
    title: "Scheduled & staged dispatch",
    body: "Queue advisories ahead of a forecast window, or stage a warning for instant one-click issue when conditions verify.",
  },
];

const STEPS = [
  { n: "01", title: "Select the event", body: "Choose the event type and affected counties from live-editable zone coverage." },
  { n: "02", title: "Review the draft", body: "Auto-drafted headline and narrative, editable in place, with a confidence and severity check." },
  { n: "03", title: "Dispatch everywhere", body: "Pick your channels and send — WEA, SMS, push, sirens, and broadcast crawl, all in one action." },
];

export function Landing() {
  return (
    <div className="min-h-screen bg-ink-950 text-slate-200">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,rgba(56,130,246,0.12),transparent_55%)]" />

      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-sky-400 to-orange-500">
            <Radio className="h-4.5 w-4.5 text-ink-950" strokeWidth={2.5} />
          </span>
          <span className="font-display text-xl font-semibold tracking-tight text-white">StormRelay</span>
        </div>
        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-400 md:flex">
          <a href="#features" className="hover:text-white">Features</a>
          <a href="#how" className="hover:text-white">How it works</a>
          <a href="#stats" className="hover:text-white">Impact</a>
        </nav>
        <Link
          to="/console"
          className="inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-ink-950 transition hover:bg-slate-200"
        >
          Open Console <ArrowRight className="h-4 w-4" />
        </Link>
      </header>

      <main className="relative z-10">
        <section className="mx-auto max-w-5xl px-6 pb-20 pt-16 text-center">
          <div className="animate-rise-in mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-ink-700 bg-ink-900/60 px-3 py-1 text-xs font-medium text-slate-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-signal-warning" />
            Built for emergency managers, campus safety, and local broadcast teams
          </div>
          <h1 className="animate-rise-in font-display text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl" style={{ animationDelay: "0.05s" }}>
            Draft, verify, and dispatch
            <br />
            severe weather alerts <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-orange-400">in seconds</span>
          </h1>
          <p className="animate-rise-in mx-auto mt-6 max-w-2xl text-lg text-slate-400" style={{ animationDelay: "0.1s" }}>
            StormRelay is the console for the people who <em>send</em> the warning, not just receive it —
            one composer, every channel, from Wireless Emergency Alerts to outdoor sirens.
          </p>
          <div className="animate-rise-in mt-9 flex items-center justify-center gap-3" style={{ animationDelay: "0.15s" }}>
            <Link
              to="/console"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-sky-400 to-orange-500 px-6 py-3 text-sm font-semibold text-ink-950 shadow-lg shadow-orange-500/20 transition hover:brightness-110"
            >
              Launch the Console <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#how"
              className="inline-flex items-center gap-2 rounded-lg border border-ink-700 bg-ink-900 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-ink-600"
            >
              See how it works
            </a>
          </div>
        </section>

        <section id="stats" className="border-y border-ink-800 bg-ink-900/40">
          <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 px-6 py-10 sm:grid-cols-4">
            {[
              { value: "8", label: "channels, one send" },
              { value: "<30s", label: "median draft-to-dispatch" },
              { value: "99.98%", label: "console uptime target" },
              { value: "2-person", label: "rule for critical alerts" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="font-display text-3xl font-semibold text-white">{s.value}</div>
                <div className="mt-1 text-xs uppercase tracking-wide text-slate-500">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="features" className="mx-auto max-w-7xl px-6 py-24">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-sky-400">Why StormRelay</span>
            <h2 className="font-display mt-3 text-3xl font-semibold text-white sm:text-4xl">
              Nothing else is built for the send side
            </h2>
            <p className="mt-4 text-slate-400">
              Consumer weather apps are built for people waiting to receive an alert. StormRelay is the
              other half of that story — the tool the duty meteorologist, PIO, or campus safety officer
              uses to get it out the door correctly, fast, and everywhere at once.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <div key={f.title} className="rounded-2xl border border-ink-800 bg-ink-900/60 p-6 transition hover:border-ink-700 hover:bg-ink-900">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-ink-800">
                  <f.icon className="h-5 w-5 text-sky-400" strokeWidth={2} />
                </div>
                <h3 className="font-display text-base font-semibold text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{f.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="how" className="border-t border-ink-800 bg-ink-900/30 py-24">
          <div className="mx-auto max-w-5xl px-6">
            <div className="mx-auto mb-14 max-w-xl text-center">
              <span className="text-xs font-semibold uppercase tracking-widest text-orange-400">Workflow</span>
              <h2 className="font-display mt-3 text-3xl font-semibold text-white">Three steps, not thirty</h2>
            </div>
            <div className="grid gap-8 sm:grid-cols-3">
              {STEPS.map((step) => (
                <div key={step.n} className="relative rounded-2xl border border-ink-800 bg-ink-950 p-6">
                  <div className="font-display text-4xl font-semibold text-ink-700">{step.n}</div>
                  <h3 className="font-display mt-3 text-lg font-semibold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-6 py-24">
          <div className="grid gap-6 rounded-3xl border border-ink-800 bg-gradient-to-br from-ink-900 to-ink-950 p-10 sm:grid-cols-2 sm:p-14">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-sky-400">Ready when the sky isn't</span>
              <h2 className="font-display mt-3 text-3xl font-semibold text-white">
                Open the console and issue your first alert
              </h2>
              <p className="mt-4 text-sm text-slate-400">
                This is a sandboxed concept build — no live NWS or IPAWS connection — so you can explore
                the full dispatch workflow risk-free.
              </p>
              <Link
                to="/console"
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-ink-950 hover:bg-slate-200"
              >
                Open Console <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <ul className="flex flex-col justify-center gap-3 text-sm text-slate-300">
              {[
                "Real-time zone coverage across 12 sample counties",
                "Draft-to-dispatch in under a minute",
                "Reach & acknowledgment analytics per channel",
                "Two-person rule for emergency-level alerts",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-signal-safe" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-ink-800 px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-xs text-slate-500 sm:flex-row">
          <div className="flex items-center gap-2">
            <Zap className="h-3.5 w-3.5" />
            StormRelay — a concept dispatch console. Not affiliated with NOAA, NWS, or FEMA.
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5" />
            Prototype build
          </div>
        </div>
      </footer>
    </div>
  );
}
