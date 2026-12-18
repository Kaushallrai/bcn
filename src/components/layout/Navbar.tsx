"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, ShoppingBag, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { AnnouncementBanner } from "@/components/layout/AnnouncementBanner";
import { DonateDialog } from "@/components/layout/DonateDialog";
import { cn } from "@/lib/utils";

const LEFT_NAV = [
  { label: "About", href: "/about" },
  { label: "Birds", href: "/birds" },
  { label: "Projects", href: "/our-work" },
  { label: "News", href: "/news" },
  { label: "Publications", href: "/publications" },
] as const;

const RIGHT_NAV = [
  { label: "Get Involved", href: "/get-involved" },
  { label: "Shop", href: "/shop" },
  { label: "Contact", href: "/contact" },
] as const;

export function Navbar({
  cartCount = 0,
  tone = "dark",
  onCartClick,
}: {
  cartCount?: number;
  tone?: "dark" | "light";
  onCartClick?: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [donateOpen, setDonateOpen] = useState(false);
  const [observedTone, setObservedTone] = useState<"dark" | "light" | null>(
    null
  );
  const isLight = (observedTone ?? tone) === "light";

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-nav-theme]")
    );
    let rafId: number | null = null;

    const evaluateNavState = () => {
      rafId = null;
      setScrolled(window.scrollY > 48);

      if (sections.length === 0) return;
      const probeY = 44;
      let matchedTheme: "dark" | "light" | null = null;
      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          const theme = section.getAttribute("data-nav-theme");
          if (theme === "dark" || theme === "light") {
            matchedTheme = theme;
          }
          break;
        }
      }
      setObservedTone(matchedTheme);
    };

    const scheduleEvaluate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(evaluateNavState);
    };

    const observer =
      sections.length > 0
        ? new IntersectionObserver(scheduleEvaluate, {
            rootMargin: "-44px 0px -88% 0px",
            threshold: [0, 0.1],
          })
        : null;

    sections.forEach((section) => observer?.observe(section));
    scheduleEvaluate();

    window.addEventListener("scroll", scheduleEvaluate, { passive: true });
    window.addEventListener("resize", scheduleEvaluate, { passive: true });
    return () => {
      observer?.disconnect();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleEvaluate);
      window.removeEventListener("resize", scheduleEvaluate);
    };
  }, []);

  return (
    <header
      data-hero-nav
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ease-out",
        isLight
          ? scrolled
            ? "bg-parchment/96 border-b border-ink/10 shadow-sm"
            : "bg-gradient-to-b from-parchment/85 via-parchment/45 to-transparent"
          : scrolled
            ? "bg-canopy/95 border-b border-parchment/12 shadow-md"
            : "bg-gradient-to-b from-black/55 via-black/20 to-transparent"
      )}
    >
      <AnnouncementBanner />
      <nav
        aria-label="Primary Navigation"
        className={cn(
          "mx-auto max-w-[1440px] px-5 sm:px-8 xl:px-12 transition-[padding] duration-300",
          scrolled ? "py-3.5" : "py-5 lg:py-6"
        )}
      >
        {/* Single Floating Desktop Bar: 4 Left · Centred BCN Logo · 4 Right (+ Cart Icon) */}
        <div className="hidden lg:grid lg:grid-cols-[1fr_auto_1fr] items-center gap-6 xl:gap-10">
          {/* Left 4 Links */}
          <ul className="flex items-center justify-start gap-6 xl:gap-9">
            {LEFT_NAV.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className={cn(
                    "group relative py-1 text-[11px] xl:text-[12px] font-semibold uppercase tracking-[0.22em] transition-colors whitespace-nowrap",
                    isLight
                      ? "text-[#1A1F24]/80 hover:text-[#1A1F24]"
                      : "text-white/85 hover:text-white"
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "pointer-events-none absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100",
                      isLight ? "bg-[#C26D3A]" : "bg-ochre-light"
                    )}
                  />
                </Link>
              </li>
            ))}
          </ul>

          {/* Centred Official BCN Logo */}
          <Link
            href="/"
            aria-label="BirdLife Nepal — Bird Conservation Nepal Home"
            className="flex items-center justify-center px-3 transition-opacity hover:opacity-90"
          >
            <Image
              src="/images/bcn/brand/logo.png"
              alt="Bird Conservation Nepal (BCN)"
              width={1600}
              height={691}
              priority
              className={cn(
                "w-auto object-contain transition-[height,opacity] duration-300",
                isLight ? "brightness-0 opacity-90" : "",
                scrolled ? "h-8 xl:h-9" : "h-10 xl:h-11"
              )}
            />
          </Link>

          {/* Right 4 Items (Get Involved, Shop, Contact, Donate) + Minimal Cart Icon */}
          <div className="flex items-center justify-end gap-6 xl:gap-8">
            <ul className="flex items-center gap-6 xl:gap-8">
              {RIGHT_NAV.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className={cn(
                      "group relative py-1 text-[11px] xl:text-[12px] font-semibold uppercase tracking-[0.22em] transition-colors whitespace-nowrap",
                      isLight
                        ? "text-[#171A1C]/85 hover:text-[#171A1C]"
                        : "text-white/85 hover:text-white"
                    )}
                  >
                    {item.label}
                    <span
                      className={cn(
                        "pointer-events-none absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100",
                        isLight ? "bg-forest" : "bg-ochre-light"
                      )}
                    />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setDonateOpen(true)}
                className={cn(
                  "inline-flex items-center justify-center rounded-full px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] transition-all duration-300 cursor-pointer",
                  isLight
                    ? "bg-forest text-white border border-forest hover:bg-forest-hover hover:border-forest-hover"
                    : "text-white bg-forest border border-white/25 hover:bg-forest-hover hover:border-white/50"
                )}
              >
                Donate
              </button>

              {onCartClick ? (
                <button
                  type="button"
                  onClick={onCartClick}
                  aria-label={`Open shopping bag with ${cartCount} items`}
                  className={cn(
                    "relative inline-flex items-center justify-center transition-all duration-150 active:scale-95 cursor-pointer",
                    isLight
                      ? "text-[#1A1F24]/80 hover:text-forest"
                      : "text-white/85 hover:text-ochre-light"
                  )}
                >
                  <ShoppingBag className="size-4.5 stroke-[1.75]" />
                  {cartCount > 0 && (
                    <motion.span
                      key={cartCount}
                      initial={{ scale: 0.65 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute -top-2 -right-2 size-4 rounded-full bg-ochre text-[9px] font-mono font-semibold text-paper flex items-center justify-center"
                    >
                      {cartCount}
                    </motion.span>
                  )}
                </button>
              ) : (
                <Link
                  href="/shop"
                  aria-label={`Visit shop (${cartCount} items in bag)`}
                  className={cn(
                    "relative inline-flex items-center justify-center transition-colors",
                    isLight
                      ? "text-[#1A1F24]/80 hover:text-forest"
                      : "text-white/85 hover:text-ochre-light"
                  )}
                >
                  <ShoppingBag className="size-4.5 stroke-[1.75]" />
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 size-4 rounded-full bg-ochre text-[9px] font-mono font-semibold text-paper flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Mobile & Tablet 3-Slot Bar */}
        <div className="flex lg:hidden items-center justify-between gap-3">
          <Sheet>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                className={cn(
                  "inline-flex items-center justify-center size-10 transition-colors",
                  isLight
                    ? "text-[#1A1F24]/85 hover:text-[#1A1F24]"
                    : "text-white/90 hover:text-white"
                )}
              >
                <Menu className="size-6 stroke-[1.5]" />
              </button>
            </SheetTrigger>
            <SheetContent
              side="left"
              className="bg-canopy text-parchment border-r border-parchment/15 p-0 w-[86vw] max-w-sm"
            >
              <div className="flex flex-col h-full p-6 overflow-y-auto">
                <SheetHeader className="pb-6 border-b border-parchment/15 text-left">
                  <SheetTitle className="sr-only">
                    BirdLife Nepal Navigation
                  </SheetTitle>
                  <SheetDescription className="sr-only">
                    Explore Bird Conservation Nepal programmes, birds,
                    publications, shop, and support options.
                  </SheetDescription>
                  <Image
                    src="/images/bcn/brand/logo.png"
                    alt="Bird Conservation Nepal"
                    width={1600}
                    height={691}
                    className="h-9 w-auto object-contain object-left"
                  />
                </SheetHeader>

                <div className="py-6 flex-1 flex flex-col gap-1">
                  {[
                    ...LEFT_NAV,
                    { label: "Chhimeki Chara", href: "/birds/chhimeki-chara" },
                    ...RIGHT_NAV,
                    { label: `Cart (${cartCount})`, href: "/cart" },
                  ].map((item) => (
                    <SheetClose asChild key={item.label}>
                      <Link
                        href={item.href}
                        className="flex items-center justify-between py-3.5 border-b border-parchment/10 text-xs uppercase tracking-[0.2em] text-parchment/85 hover:text-ochre-light transition-colors"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="size-4 opacity-40" />
                      </Link>
                    </SheetClose>
                  ))}
                </div>

                <div className="pt-4 space-y-3 border-t border-parchment/15">
                  <SheetClose asChild>
                    <button
                      type="button"
                      onClick={() => setDonateOpen(true)}
                      className="flex w-full items-center justify-center py-3 bg-ochre text-paper text-xs font-semibold uppercase tracking-[0.22em] hover:bg-ochre-light hover:text-canopy transition-colors cursor-pointer"
                    >
                      Donate to Conservation
                    </button>
                  </SheetClose>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-parchment/50">
                    Uttardhoka, Lazimpat, Kathmandu · 01-4517805
                  </p>
                </div>
              </div>
            </SheetContent>
          </Sheet>

          <Link href="/" aria-label="BirdLife Nepal Home" className="shrink-0">
            <Image
              src="/images/bcn/brand/logo.png"
              alt="Bird Conservation Nepal"
              width={1600}
              height={691}
              priority
              className={cn(
                "h-8 sm:h-9 w-auto object-contain",
                isLight && "brightness-0 opacity-90"
              )}
            />
          </Link>

          <div className="flex items-center gap-2.5">
            {onCartClick ? (
              <button
                type="button"
                onClick={onCartClick}
                aria-label={`Open shopping bag with ${cartCount} items`}
                className={cn(
                  "relative inline-flex items-center justify-center size-9 transition-all duration-150 active:scale-95 cursor-pointer",
                  isLight
                    ? "text-[#1A1F24]/80 hover:text-forest"
                    : "text-white/90 hover:text-ochre-light"
                )}
              >
                <ShoppingBag className="size-4.5" />
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0.65 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute top-0.5 right-0.5 size-4 rounded-full bg-ochre text-[10px] font-mono text-paper flex items-center justify-center"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </button>
            ) : (
              <Link
                href="/shop"
                aria-label={`Visit shop (${cartCount} items in bag)`}
                className={cn(
                  "relative inline-flex items-center justify-center size-9 transition-colors",
                  isLight
                    ? "text-[#1A1F24]/80 hover:text-forest"
                    : "text-white/90 hover:text-ochre-light"
                )}
              >
                <ShoppingBag className="size-4.5" />
                {cartCount > 0 && (
                  <span className="absolute top-0.5 right-0.5 size-4 rounded-full bg-ochre text-[10px] font-mono text-paper flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
            )}
            <button
              type="button"
              onClick={() => setDonateOpen(true)}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer",
                isLight
                  ? "bg-forest text-white hover:bg-forest-hover"
                  : "bg-forest text-white border border-white/25 hover:bg-forest-hover"
              )}
            >
              Donate
            </button>
          </div>
        </div>
      </nav>
      <DonateDialog open={donateOpen} onOpenChange={setDonateOpen} />
    </header>
  );
}
