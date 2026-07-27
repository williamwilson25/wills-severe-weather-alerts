import { NavLink, Outlet, Link } from "react-router-dom";
import { LayoutDashboard, SquarePen, History, BarChart3, Radio, Settings, LifeBuoy } from "lucide-react";

const NAV = [
  { to: "/console", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/console/compose", label: "Compose Alert", icon: SquarePen },
  { to: "/console/history", label: "Alert Log", icon: History },
  { to: "/console/analytics", label: "Analytics", icon: BarChart3 },
];

export function AppLayout() {
  return (
    <div className="flex min-h-screen bg-ink-950 text-slate-200">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-ink-800 bg-ink-900 px-4 py-5 md:flex">
        <Link to="/" className="mb-8 flex items-center gap-2 px-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-sky-400 to-orange-500">
            <Radio className="h-4 w-4 text-ink-950" strokeWidth={2.5} />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-white">StormRelay</span>
        </Link>

        <nav className="flex flex-1 flex-col gap-1">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive ? "bg-ink-800 text-white" : "text-slate-400 hover:bg-ink-800/60 hover:text-slate-200"
                }`
              }
            >
              <item.icon className="h-4 w-4" strokeWidth={2} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex flex-col gap-1 border-t border-ink-800 pt-3">
          <a className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-500 hover:bg-ink-800/60 hover:text-slate-300" href="#">
            <Settings className="h-4 w-4" /> Settings
          </a>
          <a className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-500 hover:bg-ink-800/60 hover:text-slate-300" href="#">
            <LifeBuoy className="h-4 w-4" /> Support
          </a>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <Outlet />
      </div>
    </div>
  );
}
