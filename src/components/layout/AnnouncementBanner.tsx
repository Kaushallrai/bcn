"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { ArrowRight, Calendar, Megaphone, X } from "lucide-react";
import { getActiveBannerAnnouncement } from "@/data/announcements";
import { cn } from "@/lib/utils";

/**
 * In-memory dismissal store:
 * - Persists across client-side route transitions (closing on one page closes it for all pages).
 * - Resets on full browser refresh so the banner reappears after every refresh.
 */
let dismissedForSession = false;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return dismissedForSession;
}

function getServerSnapshot() {
  return false;
}

function dismissBanner() {
  dismissedForSession = true;
  listeners.forEach((listener) => listener());
}

const ALLOWED_BANNER_PATHS = [
  "/",
  "/shop",
  "/contact",
  "/news-publications",
  "/news",
  "/get-involved",
] as const;

function isBannerRoute(pathname: string | null): boolean {
  if (!pathname) return false;
  if (pathname === "/") return true;
  return ALLOWED_BANNER_PATHS.some(
    (route) => route !== "/" && (pathname === route || pathname.startsWith(`${route}/`))
  );
}

export function AnnouncementBanner() {
  const pathname = usePathname();
  const announcement = getActiveBannerAnnouncement();
  const dismissed = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  if (!announcement || dismissed || !isBannerRoute(pathname)) return null;

  const isEvent = announcement.kind === "event";
  const linkClasses =
    "inline-flex shrink-0 items-center gap-1 text-[13px] font-semibold text-forest underline underline-offset-4 decoration-forest/50 transition-colors hover:text-ink hover:decoration-ink";

  return (
    <div
      role="region"
      aria-label="Site announcement"
      className="relative w-full bg-[linear-gradient(90deg,#F5F2EB_0%,#E6CCA9_55%,#D4985A_100%)] text-ink"
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-2.5 sm:px-8 xl:px-12">
        <div className="flex min-w-0 flex-1 items-center justify-center gap-2.5 sm:gap-3.5">
          <span
            className={cn(
              "inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.02em]",
              isEvent ? "bg-forest text-paper" : "bg-ochre text-paper"
            )}
          >
            {isEvent ? (
              <Calendar className="h-3 w-3" aria-hidden="true" />
            ) : (
              <Megaphone className="h-3 w-3" aria-hidden="true" />
            )}
            {announcement.label}
          </span>

          <p className="truncate text-[13px] sm:text-[14px] font-medium text-ink">
            {announcement.title}
            {announcement.date ? (
              <span className="hidden md:inline font-normal text-ink/70 ml-1.5">
                ({announcement.date})
              </span>
            ) : null}
          </p>

          {announcement.external ? (
            <a
              href={announcement.href}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClasses}
            >
              {announcement.ctaLabel ?? "View details"}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <Link href={announcement.href} className={linkClasses}>
              {announcement.ctaLabel ?? "View details"}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>

        <button
          type="button"
          onClick={dismissBanner}
          aria-label="Dismiss announcement"
          className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-ink/60 transition-colors hover:bg-ink/10 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/50 cursor-pointer"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
