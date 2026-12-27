"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLenis } from "lenis/react";
import { Tabs } from "radix-ui";
import groups from "@/data/about.json";
import styles from "./page.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const chapters = {
  story: "Our story",
  purpose: "Our purpose",
  history: "History",
  people: "Our people",
  partners: "Partners",
};

const INITIAL_VISIBLE_PEOPLE = 12;

function scrollBehavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "instant"
    : "smooth";
}

function getScrolledStickyOffset(): number {
  const header = document.querySelector<HTMLElement>("[data-hero-nav]");
  const bar = document.querySelector<HTMLElement>("[data-about-chapters]");
  const barHeight = bar ? Math.round(bar.getBoundingClientRect().height) : 51;
  // Navbar shrinks once window.scrollY > 48; when calculating targets from the top
  // of the page or during initial ScrollTrigger layout, use its settled scrolled height.
  const settledHeaderHeight =
    window.scrollY > 48 && header
      ? Math.round(header.getBoundingClientRect().height)
      : window.innerWidth >= 1024
        ? 65
        : 69;
  return settledHeaderHeight + barHeight;
}

export function ScrollToSectionLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  const lenis = useLenis();

  function handleClick(event: React.MouseEvent<HTMLAnchorElement>) {
    if (!href.startsWith("#")) return;
    const id = href.slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    const offset = getScrolledStickyOffset();
    if (lenis) {
      lenis.scrollTo(target, { offset: -offset, duration: 0.9 });
    } else {
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: scrollBehavior() });
    }
    history.replaceState(history.state, "", href);
  }

  return (
    <a href={href} className={className} onClick={handleClick}>
      {children}
    </a>
  );
}

export function Chapters() {
  const nav = useRef<HTMLElement>(null);
  const lenis = useLenis();
  const [active, setActive] = useState("story");
  const [darkTone, setDarkTone] = useState(false);

  const syncMetrics = useCallback(() => {
    const header = document.querySelector<HTMLElement>("[data-hero-nav]");
    const bar = nav.current;
    if (!header || !bar) return;
    const headerHeight = Math.round(header.getBoundingClientRect().height);
    const barHeight = Math.round(bar.getBoundingClientRect().height);
    bar.style.top = `${headerHeight}px`;
    document.documentElement.style.setProperty(
      "--about-sticky-offset",
      `${headerHeight + barHeight}px`,
    );
  }, []);

  useEffect(() => {
    const header = document.querySelector<HTMLElement>("[data-hero-nav]");
    const bar = nav.current;
    if (!header || !bar) return;

    const sections = Object.keys(chapters)
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const themedSections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-nav-theme]"),
    );

    const resize = new ResizeObserver(() => {
      syncMetrics();
    });
    resize.observe(header);
    resize.observe(bar);
    syncMetrics();

    let rafId: number | null = null;
    function evaluate() {
      rafId = null;
      if (!bar) return;
      const barRect = bar.getBoundingClientRect();
      const line = barRect.bottom + 24;

      const current =
        sections
          .filter((section) => section.getBoundingClientRect().top <= line)
          .pop()?.id ?? "story";
      setActive(current);

      const probeY = barRect.top + barRect.height / 2;
      let isDark = false;
      for (const section of themedSections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          isDark = section.getAttribute("data-nav-theme") === "dark";
          break;
        }
      }
      setDarkTone(isDark);
    }

    function onScroll() {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(evaluate);
    }

    evaluate();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", syncMetrics, { passive: true });
    return () => {
      resize.disconnect();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", syncMetrics);
    };
  }, [syncMetrics]);

  useEffect(() => {
    const bar = nav.current;
    const item = bar?.querySelector<HTMLElement>("[aria-current]");
    if (bar && item && bar.scrollWidth > bar.clientWidth + 4) {
      bar.scrollTo({
        left: item.offsetLeft - (bar.clientWidth - item.clientWidth) / 2,
        behavior: scrollBehavior(),
      });
    }
  }, [active]);

  function handleChapterClick(
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) {
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    const offset = getScrolledStickyOffset();
    if (lenis) {
      lenis.scrollTo(target, { offset: -offset, duration: 0.9 });
    } else {
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: scrollBehavior() });
    }
    history.replaceState(history.state, "", `#${id}`);
  }

  return (
    <nav
      ref={nav}
      data-about-chapters
      data-tone={darkTone ? "dark" : "light"}
      aria-label="About sections"
      className={styles.nav}
    >
      <div className={styles.navInner}>
        {Object.entries(chapters).map(([id, title]) => (
          <a
            key={id}
            href={"#" + id}
            aria-current={active === id ? "location" : undefined}
            onClick={(event) => handleChapterClick(event, id)}
          >
            {title}
          </a>
        ))}
      </div>
    </nav>
  );
}

export function Directory() {
  const lenis = useLenis();
  const [group, setGroup] = useState("council");
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  useEffect(() => {
    function openGroup() {
      const id = location.hash.slice(1);
      if (Object.hasOwn(groups, id)) {
        setGroup(id);
        const peopleEl = document.getElementById("people");
        if (!peopleEl) return;
        const offset = getScrolledStickyOffset();
        if (lenis) {
          lenis.scrollTo(peopleEl, { offset: -offset, duration: 0.8 });
        } else {
          const top =
            peopleEl.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: scrollBehavior() });
        }
      }
    }
    openGroup();
    window.addEventListener("hashchange", openGroup);
    return () => window.removeEventListener("hashchange", openGroup);
  }, [lenis]);

  function handleTabChange(id: string) {
    setGroup(id);
    history.replaceState(history.state, "", "#" + id);
    window.requestAnimationFrame(() => ScrollTrigger.refresh());
  }

  function toggleExpanded(id: string) {
    if (expanded[id]) {
      const tabs = document.querySelector<HTMLElement>(
        "#people [role=tablist]",
      );
      if (tabs) {
        const top =
          tabs.getBoundingClientRect().top +
          window.scrollY -
          getScrolledStickyOffset();
        if (lenis) lenis.scrollTo(top, { duration: 0.65 });
        else window.scrollTo({ top, behavior: scrollBehavior() });
      }
    }
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <Tabs.Root value={group} onValueChange={handleTabChange}>
      <Tabs.List aria-label="People by group" className={styles.tabs}>
        {Object.entries(groups).map(([id, { title, people }]) => (
          <Tabs.Trigger key={id} value={id}>
            {title} <sup>{people.length}</sup>
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {Object.entries(groups).map(([id, { title, people }]) => {
        const isExpanded = Boolean(expanded[id]);
        const hasMore = people.length > INITIAL_VISIBLE_PEOPLE;
        const rows = people.map(([name, role], i) => (
          <li key={name}>
            <span>{String(i + 1).padStart(2, "0")}</span>
            <div>
              {name}
              {role && <small>{role}</small>}
            </div>
          </li>
        ));

        return (
          <Tabs.Content key={id} value={id} className={styles.directoryPanel}>
            <ul className={styles.names} aria-label={title}>
              {rows.slice(0, INITIAL_VISIBLE_PEOPLE)}
            </ul>
            {hasMore && (
              <>
                <div
                  className={styles.more}
                  data-expanded={isExpanded}
                  inert={!isExpanded}
                >
                  <ul className={styles.names} aria-label={title}>
                    {rows.slice(INITIAL_VISIBLE_PEOPLE)}
                  </ul>
                </div>
                <div className={styles.directoryFooter}>
                  <p className={styles.directoryCount}>
                    Showing{" "}
                    {isExpanded ? people.length : INITIAL_VISIBLE_PEOPLE} of{" "}
                    {people.length} {title.toLowerCase()}
                  </p>
                  <button
                    type="button"
                    className={styles.directoryToggle}
                    aria-expanded={isExpanded}
                    onClick={() => toggleExpanded(id)}
                  >
                    {isExpanded
                      ? `Show fewer ${title.toLowerCase()} ↑`
                      : `Show all ${people.length} ${title.toLowerCase()} ↓`}
                  </button>
                </div>
              </>
            )}
          </Tabs.Content>
        );
      })}
    </Tabs.Root>
  );
}

export function Timeline({
  years,
  children,
}: {
  years: string[];
  children: React.ReactNode;
}) {
  const rail = useRef<HTMLOListElement>(null);
  const lenis = useLenis();
  const [active, setActive] = useState(0);
  const fill = useRef<HTMLDivElement>(null);
  const pin = useRef<ScrollTrigger | null>(null);

  useGSAP(
    () => {
      const list = rail.current;
      if (!list) return;
      const section = list.closest("section");
      if (!section) return;
      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference) and (min-height: 600px)",
        () => {
          list.scrollLeft = 0;
          list.classList.add(styles.pinned);
          const steps = years.length - 1;
          section.style.setProperty("--journey-distance", steps * 70 + "dvh");
          section.classList.add(styles.scrolling);
          const tween = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: section,
              start: () => `top ${getScrolledStickyOffset()}px`,
              end: () =>
                "+=" +
                (section.offsetHeight -
                  section.firstElementChild!.clientHeight),
              scrub: true,
              invalidateOnRefresh: true,
              onUpdate: ({ progress }) =>
                setActive(Math.round(progress * (years.length - 1))),
            },
          });
          tween.to(
            Array.from(list.children),
            { xPercent: -100 * steps, duration: steps },
            0,
          );
          tween.fromTo(
            fill.current,
            { scaleX: 0 },
            { scaleX: 1, duration: steps },
            0,
          );
          list.querySelectorAll("img").forEach((photo, i) => {
            // Each photograph is centered when its milestone reaches the viewport.
            const start = Math.max(0, i - 1);
            const end = Math.min(steps, i + 1);
            tween.fromTo(
              photo,
              { xPercent: (start - i) * 11, scale: 1.24 },
              { xPercent: (end - i) * 11, duration: end - start },
              start,
            );
          });
          pin.current = tween.scrollTrigger ?? null;
          return () => {
            pin.current = null;
            list.classList.remove(styles.pinned);
            section.classList.remove(styles.scrolling);
            section.style.removeProperty("--journey-distance");
          };
        },
      );
      return () => media.revert();
    },
    { scope: rail },
  );

  function move(index: number) {
    const clampedIndex = Math.max(0, Math.min(years.length - 1, index));
    const trigger = pin.current;
    if (trigger) {
      const fraction = years.length > 1 ? clampedIndex / (years.length - 1) : 0;
      const targetTop =
        clampedIndex === 0
          ? trigger.start
          : trigger.start + fraction * (trigger.end - trigger.start);

      if (lenis) {
        lenis.scrollTo(targetTop, { duration: 0.85 });
      } else {
        window.scrollTo({ top: targetTop, behavior: scrollBehavior() });
      }

      return;
    }

    const list = rail.current;
    if (list) {
      list.scrollTo({
        left: clampedIndex * list.clientWidth,
        behavior: scrollBehavior(),
      });
    }
  }

  return (
    <div className={styles.timeline}>
      <div className={styles.heading}>
        <h2>Our journey</h2>
        <div className={styles.arrows}>
          <output className={styles.count} aria-label="Milestone">
            {String(active + 1).padStart(2, "0")} /{" "}
            {String(years.length).padStart(2, "0")}
          </output>
          <button
            type="button"
            aria-label="Previous milestone"
            disabled={active === 0}
            onClick={() => move(active - 1)}
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Next milestone"
            disabled={active === years.length - 1}
            onClick={() => move(active + 1)}
          >
            →
          </button>
        </div>
      </div>
      <div className={styles.years}>
        <div className={styles.track} aria-hidden="true">
          <div ref={fill} />
        </div>
        {years.map((year, i) => (
          <button
            key={year}
            type="button"
            aria-current={i === active ? "step" : undefined}
            data-past={i < active || undefined}
            onClick={() => move(i)}
          >
            {year}
          </button>
        ))}
      </div>
      <ol
        ref={rail}
        aria-label="Conservation milestones"
        className={styles.rail}
        tabIndex={0}
        onFocus={(event) => {
          if (event.target.closest("a")) move(years.length - 1);
        }}
        data-lenis-prevent-horizontal
        onScroll={({ currentTarget: list }) => {
          if (pin.current) return;
          const progress =
            list.scrollLeft / Math.max(1, list.scrollWidth - list.clientWidth);
          if (fill.current)
            fill.current.style.transform = "scaleX(" + progress + ")";
          setActive(Math.round(progress * (years.length - 1)));
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            move(active + (event.key === "ArrowRight" ? 1 : -1));
          }
        }}
      >
        {children}
      </ol>
    </div>
  );
}
