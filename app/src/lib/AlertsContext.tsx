import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { ALERTS as SEED_ALERTS } from "./data";
import type { Alert } from "./types";

interface AlertsContextValue {
  alerts: Alert[];
  addAlert: (alert: Alert) => void;
}

const AlertsContext = createContext<AlertsContextValue | null>(null);

export function AlertsProvider({ children }: { children: ReactNode }) {
  const [alerts, setAlerts] = useState<Alert[]>(SEED_ALERTS);

  const value = useMemo(
    () => ({
      alerts,
      addAlert: (alert: Alert) => setAlerts((prev) => [alert, ...prev]),
    }),
    [alerts]
  );

  return <AlertsContext.Provider value={value}>{children}</AlertsContext.Provider>;
}

export function useAlerts() {
  const ctx = useContext(AlertsContext);
  if (!ctx) throw new Error("useAlerts must be used within AlertsProvider");
  return ctx;
}
