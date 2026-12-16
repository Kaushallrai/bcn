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

interface CartLine {
  key: string;
  product: ShopProduct;
  size?: string;
  quantity: number;
}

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
  const [cart, setCart] = useState<CartLine[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [bagPulseKey, setBagPulseKey] = useState(0);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const toastIdRef = useRef(0);

  // Multi-step checkout dialog state triggered from the bag drawer
  const [checkoutDialogOpen, setCheckoutDialogOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<CartDialogStep>("customer");
  const [checkoutDirection, setCheckoutDirection] = useState<1 | -1>(1);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("qr");
  const [confirmedSnapshot, setConfirmedSnapshot] = useState<{
    items: CartLine[];
    totalNpr: number;
  } | null>(null);
  const stepContentRef = useRef<HTMLDivElement>(null);
  const [dialogContentHeight, setDialogContentHeight] = useState<
    number | "auto"
  >("auto");

  useEffect(() => {
    if (!checkoutDialogOpen) {
      setDialogContentHeight("auto");
      return;
    }
    const el = stepContentRef.current;
    if (!el) return;

    const updateHeight = () => {
      setDialogContentHeight(el.offsetHeight);
    };
    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    observer.observe(el);
    return () => observer.disconnect();
  }, [checkoutDialogOpen, checkoutStep]);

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

  const goToCheckoutStep = (next: CartDialogStep, dir: 1 | -1) => {
    setCheckoutDirection(dir);
    setCheckoutStep(next);
  };

  const handleCustomerContinue = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !email.trim() || !address.trim()) {
      return;
    }
    goToCheckoutStep("payment", 1);
  };

  const handlePlaceCartOrder = () => {
    if (cart.length === 0) return;
    setConfirmedSnapshot({ items: cart, totalNpr: subtotalNpr });
    setCart([]);
    goToCheckoutStep("confirmed", 1);
  };

  const handleCheckoutCloseReset = (closeBag = false) => {
    setCheckoutDialogOpen(false);
    if (closeBag) setBagOpen(false);
    setTimeout(() => {
      setCheckoutStep("customer");
      setCheckoutDirection(1);
    }, 220);
  };

  const checkoutSlideVariants = {
    enter: (dir: 1 | -1) =>
      prefersReducedMotion
        ? { opacity: 0 }
        : { opacity: 0, x: dir * 24 },
    center: { opacity: 1, x: 0 },
    exit: (dir: 1 | -1) =>
      prefersReducedMotion
        ? { opacity: 0 }
        : { opacity: 0, x: dir * -24 },
  };

  return (
    <>
      <Navbar cartCount={totalItems} onCartClick={() => setBagOpen(true)} />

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
                      <span className="ml-1.5 font-mono text-[11px] text-mist/80">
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

      {/* Responsive Swipeable Cart Drawer (bottom sheet on mobile, right drawer on desktop) */}
      <AnimatePresence>
        {bagOpen ? (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Conservation Bag"
            className={cn(
              "fixed inset-0 z-50 flex",
              isMobile ? "items-end justify-center" : "items-stretch justify-end"
            )}
          >
            {/* Simple opacity backdrop (no heavy blur) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
              onClick={() => setBagOpen(false)}
              className="fixed inset-0 bg-canopy/45"
            />

            {/* Drawer panel — responsive swipeDirection ("down" on mobile, "right" on desktop) */}
            <motion.aside
              key={isMobile ? "mobile-drawer" : "desktop-drawer"}
              data-lenis-prevent
              drag={prefersReducedMotion ? false : isMobile ? "y" : "x"}
              dragConstraints={isMobile ? { top: 0 } : { left: 0 }}
              dragElastic={
                isMobile
                  ? { top: 0.06, bottom: 0.45 }
                  : { left: 0.06, right: 0.45 }
              }
              onDragEnd={(_, info) => {
                if (isMobile) {
                  if (info.offset.y > 90 || info.velocity.y > 400) {
                    setBagOpen(false);
                  }
                } else if (info.offset.x > 100 || info.velocity.x > 400) {
                  setBagOpen(false);
                }
              }}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : isMobile
                    ? { y: "calc(100% + 24px)" }
                    : { x: "calc(100% + 24px)" }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : isMobile
                    ? { y: 0 }
                    : { x: 0 }
              }
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : isMobile
                    ? {
                        y: "calc(100% + 24px)",
                        transition: {
                          duration: 0.22,
                          ease: [0.32, 0.72, 0, 1],
                        },
                      }
                    : {
                        x: "calc(100% + 24px)",
                        transition: {
                          duration: 0.22,
                          ease: [0.32, 0.72, 0, 1],
                        },
                      }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0.12 }
                  : { duration: 0.32, ease: [0.32, 0.72, 0, 1] }
              }
              className={cn(
                "relative z-10 flex flex-col overflow-hidden bg-paper text-ink border border-ink/12 shadow-xl",
                isMobile
                  ? "w-full max-h-[88dvh] rounded-t-[28px] border-b-0"
                  : "my-3 mr-3 h-[calc(100%-1.5rem)] w-full max-w-md rounded-[28px]"
              )}
            >
              {isMobile ? (
                <div className="flex justify-center pt-3 pb-1 shrink-0 cursor-grab active:cursor-grabbing">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-11 rounded-full bg-ink/18"
                  />
                </div>
              ) : null}
              <div className="flex items-start justify-between gap-4 px-6 pt-6 pb-5 border-b border-ink/10">
                <div>
                  <h2 className="font-display text-2xl font-medium text-ink">
                    Conservation Bag
                  </h2>
                  <p className="mt-1 text-[13px] text-mist">
                    100% of net proceeds support Bird Conservation Nepal.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setBagOpen(false)}
                  aria-label="Close bag"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-mist hover:text-ink hover:bg-parchment transition-colors cursor-pointer"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-5">
                {cart.length === 0 ? (
                  <div className="py-16 text-center space-y-3">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-parchment text-mist/60 mx-auto">
                      <ShoppingBag className="h-5 w-5" />
                    </div>
                    <p className="font-display text-xl text-ink">
                      Your bag is empty
                    </p>
                    <p className="text-[13px] text-mist max-w-xs mx-auto">
                      Explore field guides, canvas totes, and outdoor layers
                      crafted to support Nepal&apos;s birds.
                    </p>
                  </div>
                ) : (
                  <ul className="space-y-3">
                    <AnimatePresence initial={false}>
                      {cart.map((line) => (
                        <motion.li
                          key={line.key}
                          initial={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { opacity: 0, y: 8 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, x: 18 }
                          }
                          transition={{ duration: 0.2, ease: EASE_OUT_QUART }}
                          className="p-3.5 rounded-2xl bg-parchment/50 border border-ink/8 flex gap-3.5"
                        >
                          <div className="relative h-16 w-16 shrink-0 rounded-xl bg-parchment overflow-hidden border border-ink/8">
                            <Image
                              src={line.product.image}
                              alt={line.product.imageAlt}
                              fill
                              sizes="64px"
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="font-display text-[16px] leading-snug text-ink">
                                {line.product.name}
                              </h4>
                              <button
                                type="button"
                                onClick={() => removeLine(line.key)}
                                aria-label={`Remove ${line.product.name}`}
                                className="rounded-full p-1 text-mist hover:text-crimson hover:bg-crimson/8 transition-colors cursor-pointer"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <p className="font-sans text-xs tabular-nums text-mist mt-0.5">
                              {formatNpr(line.product.priceNpr)}
                              {line.size ? ` · Size ${line.size}` : ""}
                            </p>

                            <div className="mt-2.5 flex items-center justify-between">
                              <div className="inline-flex items-center rounded-full border border-ink/15 bg-paper overflow-hidden">
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(line.key, -1)}
                                  aria-label="Decrease quantity"
                                  className="px-2.5 py-1 text-ink/70 hover:text-ink hover:bg-parchment transition-colors cursor-pointer"
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="px-2.5 font-sans text-xs font-medium tabular-nums text-ink">
                                  <RollingNumber value={line.quantity} />
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(line.key, 1)}
                                  aria-label="Increase quantity"
                                  className="px-2.5 py-1 text-ink/70 hover:text-ink hover:bg-parchment transition-colors cursor-pointer"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>
                              <span className="font-sans text-xs font-medium tabular-nums text-ink">
                                <RollingNpr
                                  amount={line.product.priceNpr * line.quantity}
                                />
                              </span>
                            </div>
                          </div>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>
                )}
              </div>

              {cart.length > 0 ? (
                <div className="border-t border-ink/10 px-6 py-5 bg-parchment/60 space-y-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-sm text-mist">Subtotal</span>
                    <span className="font-sans text-base font-medium tabular-nums text-ink">
                      <RollingNpr amount={subtotalNpr} />
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setCheckoutStep("customer");
                      setCheckoutDirection(1);
                      setCheckoutDialogOpen(true);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full py-3 px-5 bg-forest text-paper text-[13.5px] font-semibold tracking-[0.02em] hover:bg-forest-hover active:scale-[0.98] transition-[background-color,border-color,color,transform] duration-150 cursor-pointer"
                  >
                    Buy now
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              ) : null}
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>

      {/* Cart Checkout Dialog (same multi-step flow as ShopProductDialog, text item list only) */}
      <Dialog
        open={checkoutDialogOpen}
        onOpenChange={(open) => {
          if (!open) {
            handleCheckoutCloseReset(false);
          } else {
            setCheckoutDialogOpen(true);
          }
        }}
      >
        <DialogContent
          data-lenis-prevent
          className="rounded-[28px] bg-paper text-ink border border-ink/12 shadow-xl sm:max-w-xl max-h-[90vh] overflow-y-auto p-6 sm:p-8"
        >
          <DialogHeader className="sr-only">
            <DialogTitle>Cart checkout</DialogTitle>
            <DialogDescription>
              Complete your details and payment preference for your bag items.
            </DialogDescription>
          </DialogHeader>

          <motion.div
            animate={
              prefersReducedMotion || dialogContentHeight === "auto"
                ? undefined
                : { height: dialogContentHeight }
            }
            transition={{ duration: 0.28, ease: EASE_OUT_QUART }}
            className="overflow-hidden"
          >
            <div ref={stepContentRef}>
              <AnimatePresence
                mode="wait"
                custom={checkoutDirection}
                initial={false}
              >
            {checkoutStep === "customer" ? (
              <motion.form
                key="customer"
                custom={checkoutDirection}
                variants={checkoutSlideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.22, ease: EASE_OUT_QUART }}
                onSubmit={handleCustomerContinue}
                className="flex flex-col justify-between gap-6"
              >
                <div className="space-y-1.5 pr-8">
                  <h2 className="font-display text-2xl sm:text-[1.95rem] font-medium text-ink">
                    Your details
                  </h2>
                  <p className="text-[13.5px] leading-relaxed text-mist">
                    We need these to get your order to you. The office will
                    confirm it and arrange delivery or collection.
                  </p>
                </div>

                {/* Text-only list of items in bag (no pictures) */}
                <div className="rounded-2xl border border-ink/10 bg-parchment/55 px-4 py-3 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.1em] text-mist">
                    <span>
                      Items ({totalItems})
                    </span>
                    <span className="font-sans font-semibold text-ink tabular-nums">
                      <RollingNpr amount={subtotalNpr} />
                    </span>
                  </div>
                  <ul className="divide-y divide-ink/8 max-h-32 overflow-y-auto pr-1">
                    {cart.map((line) => (
                      <li
                        key={line.key}
                        className="py-1.5 flex items-baseline justify-between gap-3 text-[13px]"
                      >
                        <span className="text-ink truncate">
                          <span className="font-medium tabular-nums">
                            {line.quantity} ×
                          </span>{" "}
                          {line.product.name}
                          {line.size ? (
                            <span className="text-mist"> ({line.size})</span>
                          ) : null}
                        </span>
                        <span className="shrink-0 font-sans text-xs font-medium tabular-nums text-mist">
                          {formatNpr(line.product.priceNpr * line.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Minimal Underline Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-7 gap-y-5">
                  <div>
                    <label
                      htmlFor="cart-order-name"
                      className="block text-[11px] font-medium uppercase tracking-[0.1em] text-mist"
                    >
                      Full name <span className="text-crimson">*</span>
                    </label>
                    <input
                      id="cart-order-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className={MINIMAL_INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="cart-order-phone"
                      className="block text-[11px] font-medium uppercase tracking-[0.1em] text-mist"
                    >
                      Phone <span className="text-crimson">*</span>
                    </label>
                    <input
                      id="cart-order-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+977 98..."
                      className={MINIMAL_INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="cart-order-email"
                      className="block text-[11px] font-medium uppercase tracking-[0.1em] text-mist"
                    >
                      Email <span className="text-crimson">*</span>
                    </label>
                    <input
                      id="cart-order-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className={MINIMAL_INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="cart-order-address"
                      className="block text-[11px] font-medium uppercase tracking-[0.1em] text-mist"
                    >
                      Delivery address <span className="text-crimson">*</span>
                    </label>
                    <input
                      id="cart-order-address"
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Street, city (or Lazimpat pickup)"
                      className={MINIMAL_INPUT_CLASS}
                    />
                  </div>
                </div>

                <div className="pt-5 border-t border-ink/10 grid grid-cols-2 items-center gap-4">
                  <div className="min-w-0">
                    <span className="block truncate text-[11px] text-mist">
                      {totalItems} {totalItems === 1 ? "item" : "items"} in bag
                    </span>
                    <span className="font-sans text-sm font-semibold tabular-nums text-ink">
                      {formatNpr(subtotalNpr)}
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full py-3 px-5 bg-forest text-paper text-[13.5px] font-semibold hover:bg-forest-hover active:scale-[0.98] transition-[background-color,border-color,color,transform] duration-150 cursor-pointer"
                  >
                    Continue to payment
                    <ArrowRight className="size-4 shrink-0" />
                  </button>
                </div>
              </motion.form>
            ) : checkoutStep === "payment" ? (
              <motion.div
                key="payment"
                custom={checkoutDirection}
                variants={checkoutSlideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.22, ease: EASE_OUT_QUART }}
                className="flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="space-y-1 pr-8">
                    <button
                      type="button"
                      onClick={() => goToCheckoutStep("customer", -1)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-mist hover:text-ink transition-colors mb-1 cursor-pointer"
                    >
                      <ArrowLeft className="size-3.5" />
                      Back to details
                    </button>
                    <h2 className="font-display text-2xl sm:text-[1.9rem] font-medium text-ink">
                      How will you pay?
                    </h2>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {PAYMENT_OPTIONS.map((option) => {
                      const active = paymentMethod === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => setPaymentMethod(option.id)}
                          className={cn(
                            "rounded-full border px-3 py-2 text-center text-xs font-medium transition-[background-color,border-color,color,transform] cursor-pointer whitespace-nowrap",
                            active
                              ? "border-forest bg-forest text-paper"
                              : "border-ink/16 bg-transparent text-ink/75 hover:border-forest hover:text-forest"
                          )}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Unified Fixed-Height Detail Box */}
                <div className="h-[188px] flex items-center rounded-2xl border border-ink/10 bg-parchment/65 px-3.5 py-3">
                  {paymentMethod === "qr" ? (
                    <div className="flex items-center gap-4 w-full h-full">
                      <div className="relative h-full aspect-square shrink-0 overflow-hidden rounded-xl bg-white border border-ink/10">
                        <Image
                          src="/images/bcn/brand/qr-code.png"
                          alt="Bird Conservation Nepal official QR payment code"
                          fill
                          decoding="async"
                          sizes="172px"
                          className="object-contain p-1"
                        />
                      </div>
                      <div className="space-y-2.5 min-w-0">
                        <p className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-ink">
                          <QrCode className="size-3.5 text-forest shrink-0" />
                          Official BCN QR
                        </p>
                        <p className="text-[12.5px] text-mist leading-[1.7]">
                          Scan with eSewa, Fonepay, or mobile banking to pay{" "}
                          <span className="mx-0.5 font-sans font-semibold tabular-nums text-forest">
                            {formatNpr(subtotalNpr)}
                          </span>
                          . Add your name in remarks.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2.5 px-1.5">
                      <p className="text-[13.5px] font-semibold text-ink">
                        {paymentMethod === "cod"
                          ? "Cash on delivery"
                          : "Office collection"}
                      </p>
                      <p className="text-[12.5px] text-mist leading-[1.7]">
                        {paymentMethod === "cod" ? (
                          <>
                            Pay{" "}
                            <span className="mx-0.5 font-sans font-semibold tabular-nums text-forest">
                              {formatNpr(subtotalNpr)}
                            </span>{" "}
                            in cash when our team delivers your order to{" "}
                            <span className="text-ink font-medium">
                              {address}
                            </span>
                            .
                          </>
                        ) : (
                          <>
                            Collect and pay{" "}
                            <span className="mx-0.5 font-sans font-semibold tabular-nums text-forest">
                              {formatNpr(subtotalNpr)}
                            </span>{" "}
                            at the BCN Secretariat in{" "}
                            <span className="text-ink font-medium">
                              {BCN_ORGANIZATION.address.street}, Kathmandu
                            </span>
                            .
                          </>
                        )}
                      </p>
                    </div>
                  )}
                </div>

                <div className="space-y-2.5 pt-4 border-t border-ink/10">
                  <button
                    type="button"
                    onClick={handlePlaceCartOrder}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full py-3 px-6 bg-forest text-paper text-[13.5px] font-semibold hover:bg-forest-hover active:scale-[0.98] transition-[background-color,border-color,color,transform] duration-150 cursor-pointer"
                  >
                    Place order · {formatNpr(subtotalNpr)}
                  </button>
                  <p className="text-center text-[11.5px] text-mist">
                    Nothing is charged by this website. The office will be in
                    touch to confirm your order.
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="confirmed"
                custom={checkoutDirection}
                variants={checkoutSlideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.22, ease: EASE_OUT_QUART }}
                className="flex flex-col justify-center py-4 space-y-5"
              >
                <div className="inline-flex size-11 items-center justify-center rounded-full bg-forest/12 text-forest">
                  <Check className="size-5" />
                </div>
                <div className="space-y-2">
                  <h2 className="font-display text-3xl font-medium text-ink">
                    Order request received
                  </h2>
                  <p className="text-sm leading-relaxed text-mist">
                    Thank you,{" "}
                    <span className="text-ink font-medium">{fullName}</span>. We
                    have logged your order (
                    <span className="font-sans font-medium tabular-nums text-ink">
                      {formatNpr(confirmedSnapshot?.totalNpr ?? 0)}
                    </span>
                    ). Our Lazimpat office will reach out via{" "}
                    <span className="text-ink font-medium">{phone}</span> or{" "}
                    <span className="text-ink font-medium">{email}</span> to
                    confirm delivery or collection.
                  </p>
                </div>

                {confirmedSnapshot && confirmedSnapshot.items.length > 0 ? (
                  <ul className="rounded-2xl border border-ink/10 bg-parchment/55 px-4 py-2.5 divide-y divide-ink/8 max-h-36 overflow-y-auto">
                    {confirmedSnapshot.items.map((line) => (
                      <li
                        key={line.key}
                        className="py-1.5 flex items-baseline justify-between gap-3 text-[13px]"
                      >
                        <span className="text-ink truncate">
                          <span className="font-medium tabular-nums">
                            {line.quantity} ×
                          </span>{" "}
                          {line.product.name}
                          {line.size ? (
                            <span className="text-mist"> ({line.size})</span>
                          ) : null}
                        </span>
                        <span className="shrink-0 font-sans text-xs font-medium tabular-nums text-mist">
                          {formatNpr(line.product.priceNpr * line.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                <p className="text-xs text-mist pt-3 border-t border-ink/10">
                  Questions? Call{" "}
                  <a
                    href={BCN_ORGANIZATION.phones[0].href}
                    className="text-forest underline underline-offset-4"
                  >
                    {BCN_ORGANIZATION.phones[0].display}
                  </a>{" "}
                  or email{" "}
                  <a
                    href={`mailto:${BCN_ORGANIZATION.emails.general}`}
                    className="text-forest underline underline-offset-4"
                  >
                    {BCN_ORGANIZATION.emails.general}
                  </a>
                  .
                </p>

                <div>
                  <button
                    type="button"
                    onClick={() => handleCheckoutCloseReset(true)}
                    className="inline-flex items-center justify-center rounded-full px-6 py-2.5 text-[13px] font-medium bg-canopy text-paper hover:bg-forest transition-colors cursor-pointer"
                  >
                    Continue browsing
                  </button>
                </div>
              </motion.div>
              )}
              </AnimatePresence>
            </div>
          </motion.div>
        </DialogContent>
      </Dialog>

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
