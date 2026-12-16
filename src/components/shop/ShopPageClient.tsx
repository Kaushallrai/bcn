"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Check,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { ShopHero } from "@/components/shop/ShopHero";
import {
  SHOP_CATEGORIES,
  SHOP_PRODUCTS,
  formatNpr,
  type ShopCategory,
  type ShopProduct,
} from "@/data/shopProducts";
import { BCN_ORGANIZATION } from "@/data/organization";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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

const EASE_OUT_QUART = [0.22, 1, 0.36, 1] as const;

export function ShopPageClient() {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<ShopCategory>("All");
  const [cart, setCart] = useState<CartLine[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ShopProduct | null>(
    null
  );
  const [selectedSize, setSelectedSize] = useState<string>("M");
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [bagPulseKey, setBagPulseKey] = useState(0);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const toastIdRef = useRef(0);

  // Order request state inside the bag drawer
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [orderSubmitted, setOrderSubmitted] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerContact, setCustomerContact] = useState("");
  const [fulfillment, setFulfillment] = useState<"pickup" | "delivery">(
    "pickup"
  );
  const [orderNote, setOrderNote] = useState("");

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

  const addToCart = (product: ShopProduct, size?: string) => {
    const resolvedSize = product.sizes
      ? (size ?? product.sizes[1] ?? "M")
      : undefined;
    const key = resolvedSize ? `${product.id}:${resolvedSize}` : product.id;

    setCart((prev) => {
      const existing = prev.find((line) => line.key === key);
      if (existing) {
        return prev.map((line) =>
          line.key === key ? { ...line, quantity: line.quantity + 1 } : line
        );
      }
      return [...prev, { key, product, size: resolvedSize, quantity: 1 }];
    });

    setOrderSubmitted(false);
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

  const openProductDetail = (product: ShopProduct) => {
    setSelectedProduct(product);
    setSelectedSize(product.sizes?.[1] ?? product.sizes?.[0] ?? "M");
  };

  const handleOrderSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!customerName.trim() || !customerContact.trim() || cart.length === 0) {
      return;
    }
    setOrderSubmitted(true);
    setShowOrderForm(false);
    setCart([]);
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
                <span className="font-mono text-[12px] text-ink bg-parchment px-1.5 py-0.5 leading-none">
                  {totalItems}
                </span>
                {subtotalNpr > 0 ? (
                  <span className="hidden sm:inline font-mono text-[12px] text-mist pl-1 border-l border-ink/12">
                    {formatNpr(subtotalNpr)}
                  </span>
                ) : null}
              </motion.button>
            </div>

            {/* Compact 4-Column Square Product Grid */}
            <div className="mt-9 sm:mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 sm:gap-x-6 gap-y-9 sm:gap-y-11">
              {filteredProducts.map((product) => {
                const isAdded = recentlyAddedId === product.id;

                return (
                  <article key={product.id} className="group flex flex-col">
                    {/* Square 1:1 Photo Frame */}
                    <button
                      type="button"
                      onClick={() => openProductDetail(product)}
                      className="relative aspect-square w-full overflow-hidden bg-paper text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
                    >
                      <Image
                        src={product.image}
                        alt={product.imageAlt}
                        fill
                        sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        className="object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                      />
                    </button>

                    {/* Compact Product Metadata */}
                    <div className="pt-3 flex-1 flex flex-col justify-between">
                      <div>
                        <button
                          type="button"
                          onClick={() => openProductDetail(product)}
                          className="text-left font-display text-[1.1rem] sm:text-[1.2rem] font-medium leading-[1.2] text-ink hover:text-forest transition-colors duration-200 cursor-pointer"
                        >
                          {product.name}
                        </button>
                        <p className="mt-1 line-clamp-1 text-[12.5px] text-mist">
                          {product.shortNote}
                        </p>
                      </div>

                      <div className="mt-3 pt-2.5 border-t border-ink/10 flex items-center justify-between gap-2">
                        <span className="font-mono text-[12.5px] font-medium text-ink">
                          {formatNpr(product.priceNpr)}
                        </span>

                        <button
                          type="button"
                          onClick={() => addToCart(product)}
                          className={cn(
                            "inline-flex items-center gap-1 text-[12px] sm:text-[12.5px] font-medium transition-all duration-200 active:scale-95 cursor-pointer",
                            isAdded
                              ? "text-forest"
                              : "text-ink hover:text-forest"
                          )}
                        >
                          <AnimatePresence mode="wait" initial={false}>
                            {isAdded ? (
                              <motion.span
                                key="added"
                                initial={
                                  prefersReducedMotion
                                    ? { opacity: 1 }
                                    : { opacity: 0, scale: 0.8 }
                                }
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                transition={{ duration: 0.18 }}
                                className="inline-flex items-center gap-1"
                              >
                                <Check className="h-3.5 w-3.5" />
                                Added
                              </motion.span>
                            ) : (
                              <motion.span
                                key="add"
                                initial={
                                  prefersReducedMotion
                                    ? { opacity: 1 }
                                    : { opacity: 0, scale: 0.85 }
                                }
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.85 }}
                                transition={{ duration: 0.16 }}
                                className="inline-flex items-center gap-1"
                              >
                                <Plus className="h-3.5 w-3.5" />
                                Add
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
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

      {/* Lightweight GPU-Friendly Slide-Over Cart Drawer */}
      <AnimatePresence>
        {bagOpen ? (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Conservation Bag"
            className="fixed inset-0 z-50 flex justify-end"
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

            {/* Drawer panel — compositor-only x transform */}
            <motion.aside
              data-lenis-prevent
              initial={prefersReducedMotion ? { opacity: 0 } : { x: "100%" }}
              animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { x: "100%" }}
              transition={{
                duration: prefersReducedMotion ? 0.12 : 0.28,
                ease: EASE_OUT_QUART,
              }}
              className="relative z-10 flex h-full w-full max-w-md flex-col bg-paper text-ink border-l border-ink/12 shadow-[0_0_40px_rgba(11,25,18,0.18)] will-change-transform"
            >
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
                  className="inline-flex h-8 w-8 items-center justify-center text-mist hover:text-ink transition-colors cursor-pointer"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-5">
                {orderSubmitted ? (
                  <motion.div
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 10 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.24, ease: EASE_OUT_QUART }}
                    className="py-10 space-y-4"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-forest/12 text-forest">
                      <Check className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-2xl font-medium text-ink">
                      Order enquiry received
                    </h3>
                    <p className="text-sm leading-relaxed text-mist">
                      Thank you,{" "}
                      <span className="text-ink font-medium">
                        {customerName}
                      </span>
                      . Our Lazimpat secretariat team will confirm stock and{" "}
                      {fulfillment === "pickup"
                        ? "office pickup hours"
                        : "delivery details"}{" "}
                      via{" "}
                      <span className="text-ink font-medium">
                        {customerContact}
                      </span>
                      .
                    </p>
                    <p className="text-xs text-mist pt-2 border-t border-ink/10">
                      Need immediate assistance? Call{" "}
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
                    <button
                      type="button"
                      onClick={() => {
                        setOrderSubmitted(false);
                        setBagOpen(false);
                      }}
                      className="mt-2 inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-medium bg-canopy text-paper hover:bg-forest transition-colors cursor-pointer"
                    >
                      Continue browsing
                    </button>
                  </motion.div>
                ) : cart.length === 0 ? (
                  <div className="py-16 text-center space-y-3">
                    <ShoppingBag className="h-7 w-7 text-mist/50 mx-auto" />
                    <p className="font-display text-xl text-ink">
                      Your bag is empty
                    </p>
                    <p className="text-[13px] text-mist max-w-xs mx-auto">
                      Explore field guides, canvas totes, and outdoor layers
                      crafted to support Nepal&apos;s birds.
                    </p>
                  </div>
                ) : showOrderForm ? (
                  <motion.form
                    id="bcn-shop-order-form"
                    onSubmit={handleOrderSubmit}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, x: 14 }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.22, ease: EASE_OUT_QUART }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-between pb-3 border-b border-ink/10">
                      <span className="text-xs font-medium uppercase tracking-[0.12em] text-mist">
                        Pickup &amp; Delivery Request
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowOrderForm(false)}
                        className="text-xs text-forest underline underline-offset-4 cursor-pointer"
                      >
                        Edit bag
                      </button>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="shop-customer-name"
                        className="block text-xs font-medium text-ink"
                      >
                        Full name
                      </label>
                      <input
                        id="shop-customer-name"
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Your name"
                        className="w-full bg-parchment/70 border border-ink/15 px-3.5 py-2.5 text-sm text-ink placeholder:text-mist/60 focus:outline-none focus:border-forest"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="shop-customer-contact"
                        className="block text-xs font-medium text-ink"
                      >
                        Phone or email
                      </label>
                      <input
                        id="shop-customer-contact"
                        type="text"
                        required
                        value={customerContact}
                        onChange={(e) => setCustomerContact(e.target.value)}
                        placeholder="+977 98... or email@example.com"
                        className="w-full bg-parchment/70 border border-ink/15 px-3.5 py-2.5 text-sm text-ink placeholder:text-mist/60 focus:outline-none focus:border-forest"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <span className="block text-xs font-medium text-ink">
                        Fulfilment preference
                      </span>
                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => setFulfillment("pickup")}
                          className={cn(
                            "px-3 py-2 text-xs font-medium border text-left transition-colors cursor-pointer",
                            fulfillment === "pickup"
                              ? "border-forest bg-forest/8 text-ink"
                              : "border-ink/15 text-mist hover:text-ink"
                          )}
                        >
                          Lazimpat office pickup
                        </button>
                        <button
                          type="button"
                          onClick={() => setFulfillment("delivery")}
                          className={cn(
                            "px-3 py-2 text-xs font-medium border text-left transition-colors cursor-pointer",
                            fulfillment === "delivery"
                              ? "border-forest bg-forest/8 text-ink"
                              : "border-ink/15 text-mist hover:text-ink"
                          )}
                        >
                          Kathmandu delivery
                        </button>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="shop-order-note"
                        className="block text-xs font-medium text-ink"
                      >
                        Delivery address or note (optional)
                      </label>
                      <textarea
                        id="shop-order-note"
                        rows={2}
                        value={orderNote}
                        onChange={(e) => setOrderNote(e.target.value)}
                        placeholder="Preferred pickup time or Kathmandu address"
                        className="w-full bg-parchment/70 border border-ink/15 px-3.5 py-2.5 text-sm text-ink placeholder:text-mist/60 focus:outline-none focus:border-forest resize-none"
                      />
                    </div>
                  </motion.form>
                ) : (
                  <ul className="divide-y divide-ink/10">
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
                          className="py-4 flex gap-4"
                        >
                          <div className="relative h-16 w-16 shrink-0 bg-parchment overflow-hidden">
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
                                className="text-mist hover:text-crimson transition-colors p-0.5 cursor-pointer"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <p className="font-mono text-xs text-mist mt-0.5">
                              {formatNpr(line.product.priceNpr)}
                              {line.size ? ` · Size ${line.size}` : ""}
                            </p>

                            <div className="mt-2.5 flex items-center justify-between">
                              <div className="inline-flex items-center border border-ink/15">
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(line.key, -1)}
                                  aria-label="Decrease quantity"
                                  className="px-2 py-1 text-ink/70 hover:text-ink hover:bg-parchment transition-colors cursor-pointer"
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="px-3 font-mono text-xs text-ink">
                                  {line.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(line.key, 1)}
                                  aria-label="Increase quantity"
                                  className="px-2 py-1 text-ink/70 hover:text-ink hover:bg-parchment transition-colors cursor-pointer"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>
                              <span className="font-mono text-xs font-medium text-ink">
                                {formatNpr(
                                  line.product.priceNpr * line.quantity
                                )}
                              </span>
                            </div>
                          </div>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>
                )}
              </div>

              {cart.length > 0 && !orderSubmitted ? (
                <div className="border-t border-ink/12 px-6 py-5 bg-parchment/60 space-y-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-sm text-mist">Subtotal</span>
                    <span className="font-mono text-base font-medium text-ink">
                      {formatNpr(subtotalNpr)}
                    </span>
                  </div>

                  {showOrderForm ? (
                    <button
                      type="submit"
                      form="bcn-shop-order-form"
                      className="w-full py-3 px-5 bg-forest text-paper text-[13px] font-semibold tracking-[0.04em] hover:bg-forest-hover active:scale-[0.99] transition-all duration-150 cursor-pointer"
                    >
                      Submit order request
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowOrderForm(true)}
                      className="w-full py-3 px-5 bg-canopy text-paper text-[13px] font-semibold tracking-[0.04em] hover:bg-forest active:scale-[0.99] transition-all duration-150 cursor-pointer"
                    >
                      Request pickup or delivery
                    </button>
                  )}
                </div>
              ) : null}
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>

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
              className="pointer-events-auto flex items-center gap-3 w-[340px] max-w-full bg-canopy text-parchment border border-parchment/14 px-3.5 py-3 shadow-[0_12px_32px_rgba(11,25,18,0.28)] will-change-transform"
            >
              <div className="relative h-10 w-10 shrink-0 overflow-hidden bg-canopy-mid">
                <Image
                  src={toast.image}
                  alt={toast.productName}
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              </div>

              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1.5 text-[11px] font-medium text-ochre-light">
                  <Check className="h-3 w-3" />
                  Added to bag
                </p>
                <p className="truncate text-[13px] font-medium text-paper">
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
                className="shrink-0 text-[12px] font-semibold text-parchment underline underline-offset-4 hover:text-ochre-light transition-colors cursor-pointer"
              >
                View bag
              </button>

              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="shrink-0 text-parchment/55 hover:text-parchment transition-colors cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Product Detail Quick-View Modal */}
      <Dialog
        open={selectedProduct !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedProduct(null);
        }}
      >
        <DialogContent
          data-lenis-prevent
          className="max-w-2xl bg-paper text-ink border border-ink/12 p-0 overflow-hidden gap-0"
        >
          {selectedProduct ? (
            <div className="grid grid-cols-1 sm:grid-cols-2">
              <div className="relative aspect-square bg-parchment">
                <Image
                  src={selectedProduct.image}
                  alt={selectedProduct.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, 340px"
                  className="object-cover"
                />
              </div>

              <div className="p-6 flex flex-col justify-between gap-5">
                <div className="space-y-3.5">
                  <DialogHeader className="text-left space-y-1">
                    <p className="text-xs font-medium text-mist">
                      {selectedProduct.category}
                    </p>
                    <DialogTitle className="font-display text-2xl font-medium leading-tight text-ink">
                      {selectedProduct.name}
                    </DialogTitle>
                    <p className="font-mono text-sm font-medium text-forest pt-0.5">
                      {formatNpr(selectedProduct.priceNpr)}
                    </p>
                  </DialogHeader>

                  <DialogDescription className="text-[13.5px] leading-[1.6] text-ink/80">
                    {selectedProduct.description}
                  </DialogDescription>

                  <ul className="space-y-1.5 pt-2 border-t border-ink/10">
                    {selectedProduct.specs.map((spec) => (
                      <li
                        key={spec}
                        className="text-xs text-mist flex items-start gap-2"
                      >
                        <span className="mt-1.5 h-1 w-1 rounded-full bg-forest shrink-0" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>

                  {selectedProduct.sizes ? (
                    <div className="space-y-2 pt-1">
                      <span className="block text-xs font-medium text-ink">
                        Size
                      </span>
                      <div className="flex items-center gap-2">
                        {selectedProduct.sizes.map((size) => (
                          <button
                            key={size}
                            type="button"
                            onClick={() => setSelectedSize(size)}
                            className={cn(
                              "h-8 w-10 text-xs font-mono border transition-colors cursor-pointer",
                              selectedSize === size
                                ? "border-canopy bg-canopy text-paper"
                                : "border-ink/15 text-ink hover:border-ink/40"
                            )}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>

                <div className="space-y-3 pt-3 border-t border-ink/10">
                  <p className="text-xs text-forest leading-relaxed">
                    {selectedProduct.conservationNote}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      addToCart(selectedProduct, selectedSize);
                      setSelectedProduct(null);
                    }}
                    className="w-full py-2.5 px-5 bg-canopy text-paper text-[13px] font-semibold tracking-[0.03em] hover:bg-forest active:scale-[0.99] transition-all duration-150 cursor-pointer"
                  >
                    Add to bag · {formatNpr(selectedProduct.priceNpr)}
                  </button>
                </div>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
