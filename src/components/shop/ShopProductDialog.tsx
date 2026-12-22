"use client";

import Image from "next/image";
import { useState } from "react";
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
  X,
} from "lucide-react";
import {
  MorphingDialog,
  MorphingDialogClose,
  MorphingDialogContainer,
  MorphingDialogContent,
  MorphingDialogTrigger,
  useMorphingDialog,
} from "@/components/ui/morphing-dialog";
import { formatNpr, type ShopProduct } from "@/data/shopProducts";
import { BCN_ORGANIZATION } from "@/data/organization";
import { cn } from "@/lib/utils";

type DialogStep = "details" | "customer" | "payment" | "confirmed";
type PaymentMethod = "qr" | "cod" | "pickup";

const EASE_OUT_QUART = [0.22, 1, 0.36, 1] as const;

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] as const;

function OdometerDigit({ digit }: { digit: number }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <span className="inline-block tabular-nums">{digit}</span>;
  }

  return (
    <span className="relative inline-block h-[1.15em] w-[0.62em] overflow-hidden align-bottom leading-[1.15em]">
      <span
        style={{ transform: `translate3d(0, ${-digit * 10}%, 0)` }}
        className="flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
      >
        {DIGITS.map((d) => (
          <span
            key={d}
            className="flex h-[1.15em] items-center justify-center tabular-nums"
          >
            {d}
          </span>
        ))}
      </span>
    </span>
  );
}

export function RollingNumber({
  value,
  className,
}: {
  value: number;
  className?: string;
}) {
  const digitsStr = value.toLocaleString("en-NP");

  return (
    <span
      aria-label={digitsStr}
      className={cn("inline-flex items-baseline tabular-nums", className)}
    >
      <span aria-hidden="true" className="inline-flex items-baseline">
        {digitsStr.split("").map((char, idx) => {
          const parsed = Number(char);
          if (char >= "0" && char <= "9" && !Number.isNaN(parsed)) {
            const placeKey = digitsStr.length - idx;
            return <OdometerDigit key={`d-${placeKey}`} digit={parsed} />;
          }
          return (
            <span key={`sep-${digitsStr.length - idx}`} className="inline-block">
              {char}
            </span>
          );
        })}
      </span>
    </span>
  );
}

export function RollingNpr({
  amount,
  className,
}: {
  amount: number;
  className?: string;
}) {
  const digitsStr = amount.toLocaleString("en-NP");

  return (
    <span
      aria-label={formatNpr(amount)}
      className={cn("inline-flex items-baseline tabular-nums", className)}
    >
      <span className="mr-[0.35em]">NPR</span>
      <span aria-hidden="true" className="inline-flex items-baseline">
        {digitsStr.split("").map((char, idx) => {
          const parsed = Number(char);
          if (char >= "0" && char <= "9" && !Number.isNaN(parsed)) {
            // Key from the right (place value) so units/tens/hundreds stay stable when digit count grows
            const placeKey = digitsStr.length - idx;
            return <OdometerDigit key={`d-${placeKey}`} digit={parsed} />;
          }
          return (
            <span key={`sep-${digitsStr.length - idx}`} className="inline-block">
              {char}
            </span>
          );
        })}
      </span>
    </span>
  );
}

const MINIMAL_INPUT_CLASS =
  "w-full bg-transparent border-0 border-b border-ink/20 rounded-none px-0 py-2.5 text-[14.5px] text-ink placeholder:text-mist/50 focus:outline-none focus:border-forest transition-colors";

const PAYMENT_OPTIONS: {
  id: PaymentMethod;
  label: string;
  hint: string;
}[] = [
  {
    id: "qr",
    label: "QR Payment",
    hint: "eSewa, Fonepay or mobile banking",
  },
  {
    id: "cod",
    label: "Cash on delivery",
    hint: "Pay when your order arrives",
  },
  {
    id: "pickup",
    label: "Office collection",
    hint: "Pay at BCN Lazimpat, Kathmandu",
  },
];

interface ShopProductCardProps {
  product: ShopProduct;
  isRecentlyAdded: boolean;
  onAddToCart: (product: ShopProduct, size?: string, quantity?: number) => void;
}

function ProductDialogBody({
  product,
  onAddToCart,
}: {
  product: ShopProduct;
  onAddToCart: (product: ShopProduct, size?: string, quantity?: number) => void;
}) {
  const { setIsOpen } = useMorphingDialog();
  const prefersReducedMotion = useReducedMotion();

  const [step, setStep] = useState<DialogStep>("details");
  const [direction, setDirection] = useState<1 | -1>(1);
  const [selectedSize, setSelectedSize] = useState<string>(
    product.sizes?.[1] ?? product.sizes?.[0] ?? "M"
  );
  const [quantity, setQuantity] = useState<number>(1);

  // Customer details state
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("qr");

  const subtotal = product.priceNpr * quantity;

  const goToStep = (next: DialogStep, dir: 1 | -1) => {
    setDirection(dir);
    setStep(next);
  };

  const handleCustomerContinue = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim() || !address.trim()) {
      return;
    }
    goToStep("payment", 1);
  };

  const handlePlaceOrder = () => {
    goToStep("confirmed", 1);
  };

  const handleCloseReset = () => {
    setIsOpen(false);
    window.setTimeout(() => {
      setStep("details");
      setQuantity(1);
    }, 240);
  };

  const slideVariants = {
    enter: (dir: number) =>
      prefersReducedMotion
        ? { opacity: 0 }
        : { opacity: 0, x: dir > 0 ? 20 : -20 },
    center: { opacity: 1, x: 0 },
    exit: (dir: number) =>
      prefersReducedMotion
        ? { opacity: 0 }
        : { opacity: 0, x: dir > 0 ? -20 : 20 },
  };

  return (
    <MorphingDialogContainer>
      <MorphingDialogContent className="pointer-events-auto relative flex h-[88vh] md:h-[495px] max-h-[90vh] w-[94vw] max-w-[840px] flex-col overflow-hidden rounded-2xl border border-ink/12 bg-paper text-ink shadow-xl">
        <MorphingDialogClose className="right-5 top-5 z-30 inline-flex size-8 items-center justify-center rounded-full bg-paper/90 text-ink/70 border border-ink/10 hover:text-ink hover:bg-parchment transition-colors cursor-pointer">
          <X className="size-4" aria-hidden="true" />
        </MorphingDialogClose>

        <div className="grid flex-1 min-h-0 grid-cols-1 md:grid-cols-[310px_1fr] overflow-y-auto md:overflow-hidden">
          {/* Left Panel: Clean Full-Height Product Visual */}
          <div className="relative h-60 md:h-full w-full overflow-hidden bg-parchment border-b md:border-b-0 md:border-r border-ink/10">
            <Image
              src={product.image}
              alt={product.imageAlt}
              fill
              decoding="async"
              sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover object-center"
            />
          </div>

          {/* Right Panel: Fixed-Height Zero-Scroll 3-Step Flow */}
          <div
            data-lenis-prevent
            className="relative flex flex-col md:h-full md:overflow-hidden px-6 py-6 sm:px-8 sm:py-7"
          >
            <AnimatePresence mode="wait" custom={direction} initial={false}>
              {step === "details" ? (
                <motion.div
                  key="details"
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.22, ease: EASE_OUT_QUART }}
                  className="flex flex-1 flex-col justify-between gap-4"
                >
                  <div className="space-y-3.5">
                    <div className="space-y-2 pr-9">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-mist">
                          {product.category}
                        </span>
                        <span className="font-sans text-sm font-semibold text-forest">
                          {formatNpr(product.priceNpr)}
                        </span>
                      </div>
                      <h2 className="font-display text-2xl sm:text-[1.9rem] font-medium leading-[1.12] text-ink">
                        {product.name}
                      </h2>
                    </div>

                    <p className="text-[13.5px] leading-[1.65] text-ink/75">
                      {product.description}
                    </p>
                  </div>

                  {/* Circular Size Pills + Quantity Stepper (centered between description & subtotal) */}
                  <div className="flex flex-wrap items-end gap-7">
                      {product.sizes ? (
                        <div className="space-y-2">
                          <span className="block text-xs font-medium text-mist">
                            Size
                          </span>
                          <div className="flex items-center gap-2.5">
                            {product.sizes.map((size) => (
                              <button
                                key={size}
                                type="button"
                                onClick={() => setSelectedSize(size)}
                                className={cn(
                                  "size-9 rounded-full text-xs font-sans border flex items-center justify-center transition-colors cursor-pointer",
                                  selectedSize === size
                                    ? "border-forest bg-forest text-paper"
                                    : "border-ink/18 text-ink hover:border-forest hover:text-forest"
                                )}
                              >
                                {size}
                              </button>
                            ))}
                          </div>
                        </div>
                      ) : null}

                      <div className="space-y-2">
                        <span className="block text-xs font-medium text-mist">
                          Quantity
                        </span>
                        <div className="inline-flex items-center rounded-full border border-ink/18 bg-parchment/50 p-0.5">
                          <button
                            type="button"
                            onClick={() =>
                              setQuantity((q) => Math.max(1, q - 1))
                            }
                            aria-label="Decrease quantity"
                            className="inline-flex size-8 items-center justify-center rounded-full text-ink/70 hover:bg-paper hover:text-ink transition-colors cursor-pointer"
                          >
                            <Minus className="size-3.5" />
                          </button>
                          <span className="w-8 text-center font-sans text-xs font-medium text-ink tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setQuantity((q) => Math.min(20, q + 1))
                            }
                            aria-label="Increase quantity"
                            className="inline-flex size-8 items-center justify-center rounded-full text-ink/70 hover:bg-paper hover:text-ink transition-colors cursor-pointer"
                          >
                            <Plus className="size-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3.5 pt-4 border-t border-ink/10">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium uppercase tracking-[0.1em] text-mist">
                        Subtotal
                      </span>
                      <RollingNpr
                        amount={subtotal}
                        className="font-sans text-base font-semibold text-ink"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => goToStep("customer", 1)}
                        className="inline-flex items-center justify-center gap-2 rounded-full py-2.5 px-4 bg-forest text-paper text-[13.5px] font-semibold hover:bg-forest-hover active:scale-[0.98] transition-[background-color,border-color,color,transform] duration-150 cursor-pointer"
                      >
                        Buy now
                        <ArrowUpRight className="size-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          onAddToCart(
                            product,
                            product.sizes ? selectedSize : undefined,
                            quantity
                          );
                          handleCloseReset();
                        }}
                        className="inline-flex items-center justify-center gap-2 rounded-full py-2.5 px-4 bg-parchment text-ink border border-ink/16 text-[13.5px] font-medium hover:border-forest hover:text-forest active:scale-[0.98] transition-[background-color,border-color,color,transform] duration-150 cursor-pointer"
                      >
                        <ShoppingBag className="size-4" />
                        Add to bag
                      </button>
                    </div>

                    <p className="text-center text-[11.5px] text-forest/90">
                      {product.conservationNote}
                    </p>
                  </div>
                </motion.div>
              ) : step === "customer" ? (
                <motion.form
                  key="customer"
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.22, ease: EASE_OUT_QUART }}
                  onSubmit={handleCustomerContinue}
                  className="flex flex-1 flex-col justify-between gap-6"
                >
                  <div className="space-y-1.5 pr-8">
                    <button
                      type="button"
                      onClick={() => goToStep("details", -1)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-mist hover:text-ink transition-colors mb-1 cursor-pointer"
                    >
                      <ArrowLeft className="size-3.5" />
                      Back to product
                    </button>
                    <h2 className="font-display text-2xl sm:text-[1.95rem] font-medium text-ink">
                      Your details
                    </h2>
                    <p className="text-[13.5px] leading-relaxed text-mist">
                      We need these to get your order to you. The office will
                      confirm it and arrange delivery or collection.
                    </p>
                  </div>

                  {/* Minimal Underline Inputs (centered between header & footer) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-7 gap-y-5">
                    <div>
                      <label
                        htmlFor={`order-name-${product.id}`}
                        className="block text-[11px] font-medium uppercase tracking-[0.1em] text-mist"
                      >
                        Full name <span className="text-crimson">*</span>
                      </label>
                      <input
                        id={`order-name-${product.id}`}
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
                        htmlFor={`order-phone-${product.id}`}
                        className="block text-[11px] font-medium uppercase tracking-[0.1em] text-mist"
                      >
                        Phone <span className="text-crimson">*</span>
                      </label>
                      <input
                        id={`order-phone-${product.id}`}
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
                        htmlFor={`order-email-${product.id}`}
                        className="block text-[11px] font-medium uppercase tracking-[0.1em] text-mist"
                      >
                        Email <span className="text-crimson">*</span>
                      </label>
                      <input
                        id={`order-email-${product.id}`}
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
                        htmlFor={`order-address-${product.id}`}
                        className="block text-[11px] font-medium uppercase tracking-[0.1em] text-mist"
                      >
                        Delivery address{" "}
                        <span className="text-crimson">*</span>
                      </label>
                      <input
                        id={`order-address-${product.id}`}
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
                      <span
                        title={`${quantity} × ${product.name}`}
                        className="block truncate text-[11px] text-mist cursor-default"
                      >
                        {quantity} × {product.name}
                      </span>
                      <span className="font-sans text-sm font-semibold text-ink">
                        {formatNpr(subtotal)}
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
              ) : step === "payment" ? (
                <motion.div
                  key="payment"
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.22, ease: EASE_OUT_QUART }}
                  className="flex flex-1 flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <div className="space-y-1 pr-8">
                      <button
                        type="button"
                        onClick={() => goToStep("customer", -1)}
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

                  {/* Unified Fixed-Height Detail Box (centered between tab pills & border-top) */}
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
                              <span className="mx-0.5 font-sans font-semibold text-forest">
                                {formatNpr(subtotal)}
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
                                <span className="mx-0.5 font-sans font-semibold text-forest">
                                  {formatNpr(subtotal)}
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
                                <span className="mx-0.5 font-sans font-semibold text-forest">
                                  {formatNpr(subtotal)}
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
                      onClick={handlePlaceOrder}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full py-3 px-6 bg-forest text-paper text-[13.5px] font-semibold hover:bg-forest-hover active:scale-[0.98] transition-[background-color,border-color,color,transform] duration-150 cursor-pointer"
                    >
                      Place order · {formatNpr(subtotal)}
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
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.22, ease: EASE_OUT_QUART }}
                  className="flex flex-1 flex-col justify-center py-6 space-y-5"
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
                      <span className="text-ink font-medium">{fullName}</span>.
                      We have logged your order for{" "}
                      <span className="text-ink font-medium">
                        {quantity} × {product.name}
                        {product.sizes ? ` (${selectedSize})` : ""}
                      </span>{" "}
                      ({formatNpr(subtotal)}). Our Lazimpat office will reach
                      out via{" "}
                      <span className="text-ink font-medium">{phone}</span> or{" "}
                      <span className="text-ink font-medium">{email}</span> to
                      confirm delivery or collection.
                    </p>
                  </div>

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
                      onClick={handleCloseReset}
                      className="inline-flex items-center justify-center rounded-full py-2.5 px-6 bg-canopy text-paper text-[13px] font-medium hover:bg-forest transition-colors cursor-pointer"
                    >
                      Back to shop
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </MorphingDialogContent>
    </MorphingDialogContainer>
  );
}

export function ShopProductCard({
  product,
  isRecentlyAdded,
  onAddToCart,
}: ShopProductCardProps) {
  const prefersReducedMotion = useReducedMotion();

  const handlePredecode = () => {
    if (typeof window === "undefined") return;
    const img = new window.Image();
    img.src = product.image;
    img.decode?.().catch(() => {});
  };

  return (
    <article
      className="group flex flex-col"
      onMouseEnter={handlePredecode}
      onTouchStart={handlePredecode}
    >
      <MorphingDialog
        transition={{
          type: "spring",
          stiffness: 520,
          damping: 38,
          mass: 0.65,
        }}
      >
        <MorphingDialogTrigger className="block w-full text-left bg-paper">
          <div className="relative aspect-square w-full overflow-hidden bg-paper">
            <Image
              src={product.image}
              alt={product.imageAlt}
              fill
              sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
          </div>
        </MorphingDialogTrigger>

        <ProductDialogBody product={product} onAddToCart={onAddToCart} />
      </MorphingDialog>

      {/* Card Title & Short Note (outside morph trigger so it never stretches) */}
      <div className="pt-3 flex-1">
        <h3 className="font-display text-[1.1rem] sm:text-[1.2rem] font-medium leading-[1.2] text-ink">
          {product.name}
        </h3>
        <p className="mt-1 line-clamp-1 text-[12.5px] text-mist">
          {product.shortNote}
        </p>
      </div>

      {/* Bottom Price + Quick Add Row */}
      <div className="mt-3 pt-2.5 border-t border-ink/10 flex items-center justify-between gap-2">
        <span className="font-sans text-[12.5px] font-medium text-ink">
          {formatNpr(product.priceNpr)}
        </span>

        <button
          type="button"
          onClick={() => onAddToCart(product)}
          className={cn(
            "inline-flex items-center gap-1 text-[12px] sm:text-[12.5px] font-medium transition-[background-color,border-color,color,transform] duration-200 active:scale-95 cursor-pointer",
            isRecentlyAdded ? "text-forest" : "text-ink hover:text-forest"
          )}
        >
          <AnimatePresence mode="wait" initial={false}>
            {isRecentlyAdded ? (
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
                className="inline-flex items-center gap-1.5"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                Add to bag
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </article>
  );
}
