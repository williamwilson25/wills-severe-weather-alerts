import type { Alert, Channel, EventType, Severity, Zone } from "./types";

export const ZONES: Zone[] = [
  { id: "z1", county: "Cook County", state: "IL", population: 5150233 },
  { id: "z2", county: "Harris County", state: "TX", population: 4780600 },
  { id: "z3", county: "Maricopa County", state: "AZ", population: 4585871 },
  { id: "z4", county: "Wayne County", state: "MI", population: 1749343 },
  { id: "z5", county: "Jefferson County", state: "KY", population: 782969 },
  { id: "z6", county: "Tulsa County", state: "OK", population: 669279 },
  { id: "z7", county: "Shelby County", state: "TN", population: 910096 },
  { id: "z8", county: "Mecklenburg County", state: "NC", population: 1129196 },
  { id: "z9", county: "Sedgwick County", state: "KS", population: 523824 },
  { id: "z10", county: "Hillsborough County", state: "FL", population: 1516989 },
  { id: "z11", county: "Douglas County", state: "NE", population: 584526 },
  { id: "z12", county: "Jackson County", state: "MO", population: 717204 },
];

export const EVENT_SEVERITY: Record<EventType, Severity> = {
  "Tornado Warning": "emergency",
  "Severe Thunderstorm Warning": "warning",
  "Flash Flood Warning": "warning",
  "Winter Storm Warning": "warning",
  "Tropical Storm Watch": "watch",
  "Extreme Heat Advisory": "advisory",
  "High Wind Warning": "warning",
  "Coastal Flood Advisory": "advisory",
};

export const EVENT_TEMPLATES: Record<EventType, string> = {
  "Tornado Warning":
    "A confirmed tornado was located near {location}, moving {direction} at {speed} mph. TAKE COVER NOW — move to a basement or an interior room on the lowest floor away from windows.",
  "Severe Thunderstorm Warning":
    "A severe thunderstorm capable of producing damaging winds and quarter-size hail was located over {location}, moving {direction} at {speed} mph.",
  "Flash Flood Warning":
    "Doppler radar indicated thunderstorms producing heavy rain across {location}. Flash flooding is already occurring or imminent. Turn around, don't drown.",
  "Winter Storm Warning":
    "Heavy snow and ice accumulation expected across {location}. Travel could be very difficult to impossible. Avoid unnecessary travel.",
  "Tropical Storm Watch":
    "Tropical storm conditions are possible across {location} within the next 48 hours. Complete preparations before conditions deteriorate.",
  "Extreme Heat Advisory":
    "Dangerously hot conditions expected across {location} with heat index values up to {speed} degrees. Limit outdoor activity.",
  "High Wind Warning":
    "Sustained winds of {speed} mph with higher gusts expected across {location}. Damage to roofs, trees, and power lines is likely.",
  "Coastal Flood Advisory":
    "Minor coastal flooding expected across {location} near the times of high tide.",
};

const ALL_CHANNELS: Channel[] = [
  "wireless-emergency-alert",
  "sms",
  "email",
  "push",
  "social",
  "broadcast-crawl",
  "outdoor-siren",
  "website-banner",
];

function fillTemplate(eventType: EventType, zones: Zone[]) {
  const location = zones.map((z) => `${z.county}, ${z.state}`).join("; ");
  return EVENT_TEMPLATES[eventType]
    .replaceAll("{location}", location)
    .replaceAll("{direction}", "northeast")
    .replaceAll("{speed}", String(35 + Math.round(Math.random() * 40)));
}

function minutesAgo(min: number) {
  return new Date(Date.now() - min * 60_000).toISOString();
}
function minutesFromNow(min: number) {
  return new Date(Date.now() + min * 60_000).toISOString();
}

function buildAlert(
  id: string,
  eventType: EventType,
  zoneIdx: number[],
  status: Alert["status"],
  issuedMinAgo: number,
  expiresInMin: number,
  channels: Channel[],
  confidence: number,
  reach: number,
  ackRate: number
): Alert {
  const zones = zoneIdx.map((i) => ZONES[i]);
  const severity = EVENT_SEVERITY[eventType];
  return {
    id,
    eventType,
    severity,
    headline: `${eventType.toUpperCase()} — ${zones.map((z) => z.county).join(", ")}`,
    narrative: fillTemplate(eventType, zones),
    zones,
    channels,
    status,
    confidence,
    issuedAt: minutesAgo(issuedMinAgo),
    expiresAt: status === "expired" ? minutesAgo(issuedMinAgo - expiresInMin) : minutesFromNow(expiresInMin),
    issuedBy: "W. Wilson · Duty Meteorologist",
    reach,
    acknowledgedRate: ackRate,
    sourceVerified: true,
  };
}

export const ALERTS: Alert[] = [
  buildAlert(
    "AL-10492",
    "Tornado Warning",
    [0, 3],
    "active",
    6,
    25,
    ["wireless-emergency-alert", "outdoor-siren", "broadcast-crawl", "push", "sms"],
    96,
    812_400,
    71
  ),
  buildAlert(
    "AL-10488",
    "Flash Flood Warning",
    [9],
    "active",
    22,
    90,
    ["wireless-emergency-alert", "push", "sms", "website-banner"],
    88,
    291_800,
    58
  ),
  buildAlert(
    "AL-10481",
    "Severe Thunderstorm Warning",
    [1, 6],
    "active",
    41,
    35,
    ["push", "sms", "social", "website-banner"],
    91,
    534_200,
    63
  ),
  buildAlert(
    "AL-10475",
    "High Wind Warning",
    [2],
    "scheduled",
    -18,
    360,
    ["push", "email", "website-banner"],
    79,
    0,
    0
  ),
  buildAlert(
    "AL-10460",
    "Winter Storm Warning",
    [11, 8],
    "expired",
    540,
    300,
    ["push", "sms", "email", "broadcast-crawl"],
    93,
    701_900,
    82
  ),
  buildAlert(
    "AL-10452",
    "Extreme Heat Advisory",
    [10],
    "expired",
    900,
    600,
    ["push", "email", "social"],
    97,
    412_300,
    76
  ),
  buildAlert(
    "AL-10441",
    "Coastal Flood Advisory",
    [10],
    "expired",
    1400,
    240,
    ["email", "website-banner"],
    84,
    98_100,
    44
  ),
  buildAlert(
    "AL-10430",
    "Tropical Storm Watch",
    [10],
    "expired",
    2600,
    2880,
    ["push", "sms", "email", "broadcast-crawl", "social"],
    90,
    905_700,
    69
  ),
];

export const DRAFT_ALERT_DEFAULTS = {
  channels: ALL_CHANNELS,
};

export function reachEstimate(zones: Zone[], channels: Channel[]) {
  const base = zones.reduce((sum, z) => sum + z.population, 0);
  const channelFactor = Math.min(1, 0.18 + channels.length * 0.11);
  return Math.round(base * channelFactor);
}
