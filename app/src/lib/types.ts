export type Severity = "advisory" | "watch" | "warning" | "emergency";

export type Channel =
  | "wireless-emergency-alert"
  | "sms"
  | "email"
  | "push"
  | "social"
  | "broadcast-crawl"
  | "outdoor-siren"
  | "website-banner";

export type AlertStatus = "draft" | "scheduled" | "active" | "expired" | "cancelled";

export type EventType =
  | "Tornado Warning"
  | "Severe Thunderstorm Warning"
  | "Flash Flood Warning"
  | "Winter Storm Warning"
  | "Tropical Storm Watch"
  | "Extreme Heat Advisory"
  | "High Wind Warning"
  | "Coastal Flood Advisory";

export interface Zone {
  id: string;
  county: string;
  state: string;
  population: number;
}

export interface Alert {
  id: string;
  eventType: EventType;
  severity: Severity;
  headline: string;
  narrative: string;
  zones: Zone[];
  channels: Channel[];
  status: AlertStatus;
  confidence: number;
  issuedAt: string;
  expiresAt: string;
  issuedBy: string;
  reach: number;
  acknowledgedRate: number;
  sourceVerified: boolean;
}

export const CHANNEL_LABEL: Record<Channel, string> = {
  "wireless-emergency-alert": "Wireless Emergency Alert",
  sms: "SMS",
  email: "Email",
  push: "Push Notification",
  social: "Social Broadcast",
  "broadcast-crawl": "TV/Radio Crawl",
  "outdoor-siren": "Outdoor Sirens",
  "website-banner": "Website Banner",
};

export const SEVERITY_STYLES: Record<
  Severity,
  { label: string; dot: string; text: string; bg: string; border: string }
> = {
  advisory: {
    label: "Advisory",
    dot: "bg-signal-advisory",
    text: "text-signal-advisory",
    bg: "bg-signal-advisory/10",
    border: "border-signal-advisory/30",
  },
  watch: {
    label: "Watch",
    dot: "bg-signal-watch",
    text: "text-signal-watch",
    bg: "bg-signal-watch/10",
    border: "border-signal-watch/30",
  },
  warning: {
    label: "Warning",
    dot: "bg-signal-warning",
    text: "text-signal-warning",
    bg: "bg-signal-warning/10",
    border: "border-signal-warning/30",
  },
  emergency: {
    label: "Emergency",
    dot: "bg-signal-emergency",
    text: "text-signal-emergency",
    bg: "bg-signal-emergency/10",
    border: "border-signal-emergency/30",
  },
};
