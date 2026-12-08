import dnssecIncident from "src/content/logs/2026/2026-10-13-dnssec-rollover";
import plex2shell from "src/content/logs/2026/2026-11-10-plex2shell";
import honeyHarvest from "src/content/logs/2026/2026-08-15-honey-harvest";
import mgBaselining from "src/content/logs/2026/2026-07-25-baselining-the-mg";
import mgBlasting from "src/content/logs/2026/2026-10-05-mg-blasting";
import mgGlider from "src/content/logs/2026/2026-08-30-mg-glider";
import mgSuspensionRestoration from "src/content/logs/2026/2026-12-07-mg-suspension-restoration";
import vaultPostmortem from "src/content/logs/2026/2026-08-09-vault-postmortem";

import type { LogEntry } from "src/content/logs/types";

export const logs: readonly LogEntry[] = [
  mgSuspensionRestoration,
  plex2shell,
  dnssecIncident,
  honeyHarvest,
  mgBaselining,
  mgBlasting,
  mgGlider,
  vaultPostmortem,
];

export function slugFromTitle(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function logSlug(log: LogEntry): string {
  return log.slug ?? log.date + "-" + slugFromTitle(log.title);
}

export const sortedLogs = [...logs].sort((a, b) =>
  b.date.localeCompare(a.date),
);
