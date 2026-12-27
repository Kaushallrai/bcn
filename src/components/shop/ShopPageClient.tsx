"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Minus,
  Plus,
  QrCode,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Navbar } from "@/components/layout/Navbar";
import { ShopHero } from "@/components/shop/ShopHero";
import { RollingNpr, RollingNumber, ShopProductCard } from "@/components/shop/ShopProductDialog";
import {
  SHOP_CATEGORIES,
  SHOP_PRODUCTS,
  formatNpr,
  type ShopCategory,
  type ShopProduct,
} from "@/data/shopProducts";
import { BCN_ORGANIZATION } from "@/data/organization";
import { cn } from "@/lib/utils";
import { useCart, type CartLine } from "@/components/providers/CartProvider";

interface ToastItem {
  id: number;
  productName: string;
  priceNpr: number;
  image: string;
  size?: string;
}

type CartDialogStep = "customer" | "payment" | "confirmed";
type PaymentMethod = "qr" | "cod" | "pickup";

const EASE_OUT_QUART = [0.22, 1, 0.36, 1] as const;

const MINIMAL_INPUT_CLASS =
  "w-full bg-transparent border-0 border-b border-ink/20 rounded-none px-0 py-2.5 text-[14.5px] text-ink placeholder:text-mist/50 focus:outline-none focus:border-forest transition-colors";

const PAYMENT_OPTIONS: {
  id: PaymentMethod;
  label: string;
}[] = [
  { id: "qr", label: "QR Payment" },
  { id: "cod", label: "Cash on delivery" },
  { id: "pickup", label: "Office collection" },
];

export function ShopPageClient() {
  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);
  const [activeCategory, setActiveCategory] = useState<ShopCategory>("All");

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  const { cart, setCart, bagOpen, setBagOpen } = useCart();
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [bagPulseKey, setBagPulseKey] = useState(0);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const toastIdRef = useRef(0);

  // Close drawer on Escape and lock body scroll cleanly when drawer is open
  useEffect(() => {
    if (!bagOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setBagOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [bagOpen]);

  const filteredProducts = useMemo(() => {
    if (activeCategory === "All") return SHOP_PRODUCTS;
    return SHOP_PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const totalItems = useMemo(
    () => cart.reduce((sum, line) => sum + line.quantity, 0),
    [cart]
  );

  const subtotalNpr = useMemo(
    () =>
      cart.reduce(
        (sum, line) => sum + line.product.priceNpr * line.quantity,
        0
      ),
    [cart]
  );

  const dismissToast = (id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const addToCart = (product: ShopProduct, size?: string, quantity = 1) => {
    const resolvedSize = product.sizes
      ? (size ?? product.sizes[1] ?? "M")
      : undefined;
    const key = resolvedSize ? `${product.id}:${resolvedSize}` : product.id;

    setCart((prev) => {
      const existing = prev.find((line) => line.key === key);
      if (existing) {
        return prev.map((line) =>
          line.key === key
            ? { ...line, quantity: line.quantity + quantity }
            : line
        );
      }
      return [...prev, { key, product, size: resolvedSize, quantity }];
    });

    setRecentlyAddedId(product.id);
    setBagPulseKey((k) => k + 1);

    const nextToastId = ++toastIdRef.current;
    setToasts((prev) => [
      ...prev.slice(-2),
      {
        id: nextToastId,
        productName: product.name,
        priceNpr: product.priceNpr,
        image: product.image,
        size: resolvedSize,
      },
    ]);

    window.setTimeout(() => {
      setRecentlyAddedId((current) => (current === product.id ? null : current));
    }, 1200);

    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== nextToastId));
    }, 3200);
  };

  const updateQuantity = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((line) =>
          line.key === key
            ? { ...line, quantity: line.quantity + delta }
            : line
        )
        .filter((line) => line.quantity > 0)
    );
  };

  const removeLine = (key: string) => {
    setCart((prev) => prev.filter((line) => line.key !== key));
  };

  return (
    <>
      <Navbar />

      <main>
        {/* Full-bleed 60% viewport hero with BCN, BirdLife International & ZEISS logos */}
        <ShopHero />

        {/* Minimal Catalogue Section */}
        <section
          data-nav-theme="light"
          aria-label="Shop catalogue"
          className="bg-parchment text-ink py-12 sm:py-16"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 xl:px-12">
            {/* Minimal Filter Bar + Animated Bag Trigger */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-ink/12">
              <div
                role="tablist"
                aria-label="Filter products by category"
                className="flex flex-wrap items-center gap-x-6 gap-y-2"
              >
                {SHOP_CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;
                  const count =
                    category === "All"
                      ? SHOP_PRODUCTS.length
                      : SHOP_PRODUCTS.filter((p) => p.category === category)
                          .length;

                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(category)}
                      className={cn(
                        "relative pb-2 text-[13px] sm:text-[14px] font-medium transition-colors duration-200 cursor-pointer",
                        isActive ? "text-ink" : "text-mist hover:text-ink"
                      )}
                    >
                      {category}
                      <span className="ml-1.5 font-sans text-[11px] text-mist/80">
                        {count}
                      </span>
                      {isActive ? (
                        <motion.span
                          layoutId="shop-active-tab"
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.24,
                            ease: EASE_OUT_QUART,
                          }}
                          className="absolute inset-x-0 bottom-0 h-[1.5px] bg-forest"
                        />
                      ) : null}
                    </button>
                  );
                })}
              </div>

              {/* Bag Drawer Trigger with lightweight scale pulse on add */}
              <motion.button
                key={bagPulseKey}
                type="button"
                onClick={() => setBagOpen(true)}
                initial={
                  bagPulseKey > 0 && !prefersReducedMotion
                    ? { scale: 1.05 }
                    : false
                }
                animate={{ scale: 1 }}
                transition={{ duration: 0.24, ease: EASE_OUT_QUART }}
                className="inline-flex items-center self-start md:self-auto gap-2.5 px-4 py-2 text-[13px] font-medium text-ink bg-paper border border-ink/14 hover:border-ink/35 active:scale-[0.98] transition-colors duration-200 cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4 text-forest" />
                <span>Your bag</span>
                <span className="font-sans text-[12px] font-medium tabular-nums text-ink bg-parchment px-1.5 py-0.5 leading-none">
                  <RollingNumber value={totalItems} />
                </span>
                {subtotalNpr > 0 ? (
                  <span className="hidden sm:inline font-sans text-[12px] tabular-nums text-mist pl-1 border-l border-ink/12">
                    <RollingNpr amount={subtotalNpr} />
                  </span>
                ) : null}
              </motion.button>
            </div>

            {/* Compact 4-Column Square Product Grid with MorphingDialog */}
            <div className="mt-9 sm:mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 sm:gap-x-6 gap-y-9 sm:gap-y-11">
              {filteredProducts.map((product) => (
                <ShopProductCard
                  key={product.id}
                  product={product}
                  isRecentlyAdded={recentlyAddedId === product.id}
                  onAddToCart={addToCart}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Quiet Editorial Cause & Fulfilment Band */}
        <section
          data-nav-theme="light"
          aria-label="How your purchase supports conservation"
          className="bg-parchment-deep text-ink border-t border-ink/10 py-14 sm:py-16"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 xl:px-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
              <div className="space-y-2">
                <h2 className="font-display text-2xl font-medium text-ink">
                  Every purchase funds the field
                </h2>
                <p className="text-sm leading-[1.68] text-mist">
                  Since 1982, Bird Conservation Nepal has worked with local
                  communities and national parks to safeguard Nepal&apos;s
                  wetlands, forests, and nine legally protected bird species.
                </p>
              </div>

              <div className="space-y-2 md:border-l md:border-ink/12 md:pl-10">
                <h2 className="font-display text-2xl font-medium text-ink">
                  Kathmandu pickup &amp; dispatch
                </h2>
                <p className="text-sm leading-[1.68] text-mist">
                  Collect your order directly at the BCN Secretariat in{" "}
                  {BCN_ORGANIZATION.address.street}, Kathmandu, or request
                  valley delivery when submitting your bag.
                </p>
              </div>

              <div className="space-y-2 md:border-l md:border-ink/12 md:pl-10">
                <h2 className="font-display text-2xl font-medium text-ink">
                  Bulk &amp; institutional orders
                </h2>
                <p className="text-sm leading-[1.68] text-mist">
                  Ordering field guides or merchandise for a school, trek
                  operator, or conservation group? Reach our desk directly.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1 pt-1 text-[13px] font-semibold text-forest underline underline-offset-4 hover:text-ink transition-colors"
                >
                  Contact BCN Secretariat
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Sonner-Style Minimal Toast Stack (bottom-right, compositor-only) */}
      <div
        aria-live="polite"
        aria-atomic="false"
        className="pointer-events-none fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2.5 max-w-[calc(100vw-2.5rem)]"
      >
        <AnimatePresence initial={false}>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 16, scale: 0.96 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 8, scale: 0.97 }
              }
              transition={{ duration: 0.22, ease: EASE_OUT_QUART }}
              className="pointer-events-auto flex items-center gap-3.5 w-[420px] max-w-full rounded-2xl bg-paper text-ink border border-ink/12 px-4 py-3.5 shadow-lg"
            >
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-parchment border border-ink/8">
                <Image
                  src={toast.image}
                  alt={toast.productName}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>

              <div className="min-w-0 flex-1 space-y-0.5">
                <p className="flex items-center gap-1.5 text-[11.5px] font-semibold text-forest">
                  <Check className="h-3.5 w-3.5" />
                  Added to bag
                </p>
                <p className="truncate text-[13.5px] font-medium text-ink">
                  {toast.productName}
                  {toast.size ? ` (${toast.size})` : ""}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  dismissToast(toast.id);
                  setBagOpen(true);
                }}
                className="shrink-0 whitespace-nowrap rounded-lg border border-forest/25 bg-transparent hover:border-forest hover:bg-forest/8 px-5 py-2 text-[12.5px] font-semibold text-forest transition-colors cursor-pointer"
              >
                View bag
              </button>

              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="shrink-0 rounded-full p-1.5 text-mist hover:text-ink hover:bg-parchment transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
