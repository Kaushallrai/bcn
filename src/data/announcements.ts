export type AnnouncementKind = "event" | "announcement";

export interface AnnouncementItem {
  /** Unique ID — changing this resets the dismissed state for returning visitors. */
  id: string;
  kind: AnnouncementKind;
  /** Short uppercase tag shown in the strip, e.g. "Event" or "Announcement". */
  label: string;
  /** Concise single-line headline for the top strip. */
  title: string;
  /** Optional display date, e.g. "18 Jan 2027" or "Jan 2027". */
  date?: string;
  /** Destination route (e.g. "/get-involved") or external URL. */
  href: string;
  /** Link label shown beside the headline. */
  ctaLabel?: string;
  /** Opens in a new tab when true. */
  external?: boolean;
  /** Toggle visibility without deleting the entry. */
  active: boolean;
  /** Optional ISO date string (YYYY-MM-DD); auto-hides after this date passes. */
  expiresAt?: string;
}

/**
 * Site-wide events & announcements.
 * The first active, non-expired item is shown in the top editorial strip.
 * This list can also power the upcoming Events & Announcements section in /get-involved.
 */
export const ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: "mid-winter-waterbird-census-2027",
    kind: "event",
    label: "Event",
    title: "Mid-Winter Waterbird Census 2027 — Volunteer Registration Open",
    date: "Jan 2027",
    href: "/get-involved",
    ctaLabel: "Details",
    active: false,
  },
];

export function getActiveAnnouncements(now: Date = new Date()): AnnouncementItem[] {
  return ANNOUNCEMENTS.filter((item) => {
    if (!item.active) return false;
    if (item.expiresAt) {
      const expiry = new Date(`${item.expiresAt}T23:59:59`);
      if (!Number.isNaN(expiry.getTime()) && now > expiry) {
        return false;
      }
    }
    return true;
  });
}

export function getActiveBannerAnnouncement(
  now: Date = new Date()
): AnnouncementItem | null {
  return getActiveAnnouncements(now)[0] ?? null;
}
