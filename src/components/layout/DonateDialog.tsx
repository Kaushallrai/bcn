"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  QrCode,
  ShieldCheck,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { BCN_ORGANIZATION } from "@/data/organization";
import { cn } from "@/lib/utils";

type DonateStep = "give" | "details" | "confirmed";
type DonateMethod = "qr" | "office";

const EASE_OUT_QUART = [0.22, 1, 0.36, 1] as const;

const MINIMAL_INPUT_CLASS =
  "w-full bg-transparent border-0 border-b border-ink/20 rounded-none px-0 py-2.5 text-[14.5px] text-ink placeholder:text-mist/50 focus:outline-none focus:border-forest transition-colors";

const SLIDE_VARIANTS = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? 16 : -16,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? -16 : 16,
  }),
};

// Full-dialog celebration burst radiating across the entire modal
const CELEBRATION_PARTICLES = [
  { x: -240, y: -180, rotate: -145, color: "#2E6B4E", w: 12, h: 7, delay: 0.02 },
  { x: -185, y: -210, rotate: 95, color: "#C87D32", w: 10, h: 10, delay: 0.05 },
  { x: -115, y: -225, rotate: -70, color: "#E09B52", w: 14, h: 6, delay: 0.01 },
  { x: -45, y: -230, rotate: 120, color: "#9E3B2B", w: 9, h: 9, delay: 0.04 },
  { x: 35, y: -235, rotate: -110, color: "#2E6B4E", w: 13, h: 6, delay: 0.02 },
  { x: 110, y: -220, rotate: 85, color: "#C87D32", w: 11, h: 7, delay: 0.06 },
  { x: 185, y: -200, rotate: -135, color: "#E09B52", w: 12, h: 8, delay: 0.03 },
  { x: 245, y: -165, rotate: 160, color: "#2E6B4E", w: 10, h: 10, delay: 0.07 },
  { x: 265, y: -85, rotate: -95, color: "#9E3B2B", w: 14, h: 6, delay: 0.04 },
  { x: 270, y: 10, rotate: 130, color: "#C87D32", w: 11, h: 7, delay: 0.08 },
  { x: 250, y: 95, rotate: -65, color: "#E09B52", w: 12, h: 7, delay: 0.05 },
  { x: 195, y: 165, rotate: 115, color: "#2E6B4E", w: 10, h: 10, delay: 0.09 },
  { x: 115, y: 195, rotate: -140, color: "#C87D32", w: 13, h: 6, delay: 0.06 },
  { x: 30, y: 205, rotate: 75, color: "#9E3B2B", w: 9, h: 9, delay: 0.1 },
  { x: -55, y: 200, rotate: -85, color: "#E09B52", w: 14, h: 6, delay: 0.05 },
  { x: -135, y: 185, rotate: 145, color: "#2E6B4E", w: 11, h: 7, delay: 0.08 },
  { x: -205, y: 150, rotate: -120, color: "#C87D32", w: 10, h: 10, delay: 0.04 },
  { x: -255, y: 80, rotate: 95, color: "#9E3B2B", w: 13, h: 6, delay: 0.07 },
  { x: -270, y: -15, rotate: -155, color: "#E09B52", w: 11, h: 7, delay: 0.03 },
  { x: -255, y: -105, rotate: 110, color: "#2E6B4E", w: 12, h: 6, delay: 0.06 },
  // Inner secondary wave for layered depth
  { x: -145, y: -110, rotate: 65, color: "#E09B52", w: 9, h: 6, delay: 0.12 },
  { x: -75, y: -145, rotate: -95, color: "#2E6B4E", w: 10, h: 6, delay: 0.14 },
  { x: 80, y: -140, rotate: 125, color: "#C87D32", w: 9, h: 9, delay: 0.11 },
  { x: 150, y: -95, rotate: -75, color: "#9E3B2B", w: 11, h: 6, delay: 0.13 },
  { x: 160, y: 65, rotate: 140, color: "#2E6B4E", w: 10, h: 6, delay: 0.15 },
  { x: -155, y: 75, rotate: -115, color: "#C87D32", w: 9, h: 9, delay: 0.12 },
] as const;

function formatNpr(amount: number): string {
  return `NPR ${amount.toLocaleString("en-NP")}`;
}

interface DonateDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function DonateDialog({ open, onOpenChange }: DonateDialogProps) {
  const prefersReducedMotion = useReducedMotion();

  const [step, setStep] = useState<DonateStep>("give");
  const [direction, setDirection] = useState<1 | -1>(1);

  const [amountInput, setAmountInput] = useState("");
  const [method, setMethod] = useState<DonateMethod>("qr");

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");

  const parsedAmount = Math.max(0, Number(amountInput) || 0);
  const isAmountValid = parsedAmount >= 1;

  const handleOpenChange = (nextOpen: boolean) => {
    onOpenChange(nextOpen);
    if (!nextOpen) {
      window.setTimeout(() => {
        setStep("give");
        setDirection(1);
      }, 220);
    }
  };

  const goToDetails = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAmountValid) return;
    setDirection(1);
    setStep("details");
  };

  const handleSubmitDetails = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !isAmountValid) return;
    setDirection(1);
    setStep("confirmed");
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        data-lenis-prevent
        className="rounded-[28px] bg-paper text-ink border border-ink/12 shadow-xl sm:max-w-xl p-7 sm:p-9 overflow-hidden"
      >
        <DialogHeader className="sr-only">
          <DialogTitle>Make a donation to Bird Conservation Nepal</DialogTitle>
          <DialogDescription>
            Support bird surveys, habitat conservation, and training across
            Nepal via QR payment or at the BCN Kathmandu office.
          </DialogDescription>
        </DialogHeader>

        {/* Fixed height container so dialog size never shifts across any step or payment toggle */}
        <div className="h-[520px] sm:h-[500px] flex flex-col overflow-hidden">
          <AnimatePresence mode="wait" custom={direction} initial={false}>
            {step === "give" ? (
              <motion.form
                key="give"
                custom={direction}
                variants={prefersReducedMotion ? undefined : SLIDE_VARIANTS}
                initial={prefersReducedMotion ? undefined : "enter"}
                animate="center"
                exit={prefersReducedMotion ? undefined : "exit"}
                transition={{ duration: 0.22, ease: EASE_OUT_QUART }}
                onSubmit={goToDetails}
                className="flex h-full flex-col justify-between"
              >
                <div className="space-y-6">
                  {/* Header */}
                  <div className="space-y-2 pr-8">
                    <h2 className="font-display text-2xl sm:text-[2rem] font-medium leading-[1.08] text-ink">
                      Make a donation
                    </h2>
                    <p className="text-[13.5px] leading-relaxed text-mist">
                      Every rupee goes into surveys, habitat work, and training
                      — from the vulture safe zones of the Terai to the forests
                      of the high Himalaya.
                    </p>
                  </div>

                  {/* Custom NPR Amount Input */}
                  <div>
                    <label
                      htmlFor="donate-amount"
                      className="block text-[11px] font-medium uppercase tracking-[0.12em] text-mist"
                    >
                      Amount (NPR) <span className="text-crimson">*</span>
                    </label>
                    <input
                      id="donate-amount"
                      type="number"
                      min={1}
                      step={1}
                      required
                      value={amountInput}
                      onChange={(e) => setAmountInput(e.target.value)}
                      placeholder="Enter any amount in NPR"
                      className={cn(MINIMAL_INPUT_CLASS, "tabular-nums")}
                    />
                  </div>

                  {/* Payment Method Selector */}
                  <div className="space-y-3.5">
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setMethod("qr")}
                        className={cn(
                          "flex items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-[13px] font-medium transition-colors cursor-pointer",
                          method === "qr"
                            ? "border-forest bg-forest/8 text-forest"
                            : "border-ink/14 bg-transparent text-ink/75 hover:border-ink/35"
                        )}
                      >
                        <QrCode className="size-4 shrink-0" aria-hidden="true" />
                        <span>Scan QR code</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setMethod("office")}
                        className={cn(
                          "flex items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-[13px] font-medium transition-colors cursor-pointer",
                          method === "office"
                            ? "border-forest bg-forest/8 text-forest"
                            : "border-ink/14 bg-transparent text-ink/75 hover:border-ink/35"
                        )}
                      >
                        <Building2
                          className="size-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>Cash at office</span>
                      </button>
                    </div>

                    {/* Fixed-height Method Details Box so switching methods never shifts layout */}
                    <div className="h-[152px] rounded-2xl border border-ink/10 bg-parchment/55 px-4 py-3.5 flex items-center">
                      {method === "qr" ? (
                        <div className="flex items-center gap-5 w-full">
                          <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl bg-white p-1.5 border border-ink/10 shadow-xs">
                            <Image
                              src="/images/bcn/brand/qr-code.png"
                              alt="Bird Conservation Nepal official QR code"
                              fill
                              sizes="112px"
                              className="object-contain p-1"
                            />
                          </div>
                          <div className="space-y-1.5 text-left">
                            <p className="text-[13.5px] font-medium text-ink">
                              Scan with your mobile wallet
                            </p>
                            <p className="text-[12.5px] leading-relaxed text-mist">
                              Verify the payee shows{" "}
                              <strong className="font-semibold text-ink">
                                Bird Conservation Nepal
                              </strong>{" "}
                              before confirming.
                            </p>
                            <p className="flex items-center gap-1.5 text-[11.5px] text-mist pt-0.5">
                              <ShieldCheck
                                className="size-3.5 shrink-0 text-forest"
                                aria-hidden="true"
                              />
                              <span>
                                We never ask for PIN, OTP, or card details.
                              </span>
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-2 w-full px-1">
                          <p className="text-[13.5px] font-medium text-ink">
                            BCN Secretariat, Kathmandu
                          </p>
                          <p className="text-[12.5px] leading-relaxed text-mist">
                            {BCN_ORGANIZATION.address.full}
                          </p>
                          <p className="text-[12.5px] text-mist">
                            Phone:{" "}
                            <span className="text-ink font-medium">
                              {BCN_ORGANIZATION.phones
                                .map((p) => p.display)
                                .join(" / ")}
                            </span>{" "}
                            ·{" "}
                            <span className="text-ink font-medium">
                              {BCN_ORGANIZATION.emails.general}
                            </span>
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="pt-5 border-t border-ink/10 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <span className="block text-[11px] text-mist">
                      {method === "qr" ? "QR payment" : "Cash at office"}
                    </span>
                    <span className="font-sans text-sm font-semibold tabular-nums text-ink">
                      {isAmountValid ? formatNpr(parsedAmount) : "—"}
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={!isAmountValid}
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full py-3 px-6 bg-forest text-paper text-[13.5px] font-semibold hover:bg-forest-hover active:scale-[0.98] disabled:opacity-45 transition-[background-color,transform] duration-150 cursor-pointer"
                  >
                    {method === "qr" ? "I've paid — continue" : "Continue"}
                    <ArrowRight className="size-4 shrink-0" />
                  </button>
                </div>
              </motion.form>
            ) : step === "details" ? (
              <motion.form
                key="details"
                custom={direction}
                variants={prefersReducedMotion ? undefined : SLIDE_VARIANTS}
                initial={prefersReducedMotion ? undefined : "enter"}
                animate="center"
                exit={prefersReducedMotion ? undefined : "exit"}
                transition={{ duration: 0.22, ease: EASE_OUT_QUART }}
                onSubmit={handleSubmitDetails}
                className="flex h-full flex-col justify-between"
              >
                <div className="space-y-7">
                  {/* Header matches Step 1 position exactly — zero shift */}
                  <div className="space-y-2 pr-8">
                    <h2 className="font-display text-2xl sm:text-[2rem] font-medium leading-[1.08] text-ink">
                      Tell us about your donation
                    </h2>
                    <p className="text-[13.5px] leading-relaxed text-mist">
                      Share your details so our office can match your{" "}
                      <span className="font-medium text-ink tabular-nums">
                        {formatNpr(parsedAmount)}
                      </span>{" "}
                      gift and send your receipt.
                    </p>
                  </div>

                  {/* Minimal Underline Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-7 gap-y-6">
                    <div>
                      <label
                        htmlFor="donate-name"
                        className="block text-[11px] font-medium uppercase tracking-[0.12em] text-mist"
                      >
                        Full name <span className="text-crimson">*</span>
                      </label>
                      <input
                        id="donate-name"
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
                        htmlFor="donate-phone"
                        className="block text-[11px] font-medium uppercase tracking-[0.12em] text-mist"
                      >
                        Contact number <span className="text-crimson">*</span>
                      </label>
                      <input
                        id="donate-phone"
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
                        htmlFor="donate-email"
                        className="block text-[11px] font-medium uppercase tracking-[0.12em] text-mist"
                      >
                        Email <span className="text-mist/70">(optional)</span>
                      </label>
                      <input
                        id="donate-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="For receipt & thank-you"
                        className={MINIMAL_INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="donate-address"
                        className="block text-[11px] font-medium uppercase tracking-[0.12em] text-mist"
                      >
                        Address <span className="text-mist/70">(optional)</span>
                      </label>
                      <input
                        id="donate-address"
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="City or district"
                        className={MINIMAL_INPUT_CLASS}
                      />
                    </div>
                  </div>
                </div>

                {/* Footer with crisp Back button + Submit CTA */}
                <div className="pt-5 border-t border-ink/10 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      setDirection(-1);
                      setStep("give");
                    }}
                    className="inline-flex items-center gap-2 rounded-full border border-ink/18 px-5 py-3 text-[13.5px] font-medium text-ink transition-colors hover:border-ink/40 hover:bg-ink/[0.04] cursor-pointer"
                  >
                    <ArrowLeft className="size-4 shrink-0" />
                    Back
                  </button>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full py-3 px-6 bg-forest text-paper text-[13.5px] font-semibold hover:bg-forest-hover active:scale-[0.98] transition-[background-color,transform] duration-150 cursor-pointer"
                  >
                    Send these details
                    <ArrowRight className="size-4 shrink-0" />
                  </button>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="confirmed"
                custom={direction}
                variants={prefersReducedMotion ? undefined : SLIDE_VARIANTS}
                initial={prefersReducedMotion ? undefined : "enter"}
                animate="center"
                exit={prefersReducedMotion ? undefined : "exit"}
                transition={{ duration: 0.22, ease: EASE_OUT_QUART }}
                className="flex h-full flex-col justify-between"
              >
                <div className="flex flex-1 flex-col items-center justify-center text-center gap-5">
                  {/* Celebration Medallion + Full-Dialog Confetti Burst */}
                  <div className="relative flex items-center justify-center">
                    {!prefersReducedMotion && (
                      <>
                        {/* Double expanding celebration rings */}
                        <motion.span
                          aria-hidden="true"
                          initial={{ scale: 0.6, opacity: 0.7 }}
                          animate={{ scale: 3.4, opacity: 0 }}
                          transition={{ duration: 1.05, ease: EASE_OUT_QUART }}
                          className="pointer-events-none absolute size-16 rounded-full border-2 border-forest/45"
                        />
                        <motion.span
                          aria-hidden="true"
                          initial={{ scale: 0.6, opacity: 0.65 }}
                          animate={{ scale: 4.5, opacity: 0 }}
                          transition={{
                            duration: 1.25,
                            delay: 0.12,
                            ease: EASE_OUT_QUART,
                          }}
                          className="pointer-events-none absolute size-16 rounded-full border border-ochre/40"
                        />

                        {/* Big full-dialog confetti ribbons & dots */}
                        {CELEBRATION_PARTICLES.map((p, idx) => (
                          <motion.span
                            key={idx}
                            aria-hidden="true"
                            initial={{
                              x: 0,
                              y: 0,
                              scale: 0,
                              opacity: 1,
                              rotate: 0,
                            }}
                            animate={{
                              x: p.x,
                              y: p.y + 32,
                              scale: [0, 1.35, 1, 0.7],
                              opacity: [1, 1, 0.9, 0],
                              rotate: p.rotate,
                            }}
                            transition={{
                              duration: 1.35,
                              delay: p.delay,
                              ease: EASE_OUT_QUART,
                            }}
                            style={{
                              width: p.w,
                              height: p.h,
                              backgroundColor: p.color,
                              borderRadius: p.w === p.h ? "9999px" : "2px",
                            }}
                            className="pointer-events-none absolute z-20"
                          />
                        ))}
                      </>
                    )}

                    <motion.div
                      initial={
                        prefersReducedMotion
                          ? undefined
                          : { scale: 0.4, opacity: 0 }
                      }
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 320,
                        damping: 16,
                      }}
                      className="relative z-10 inline-flex h-16 w-16 items-center justify-center rounded-full bg-forest text-paper shadow-lg"
                    >
                      <Check className="size-8 stroke-[2.25]" />
                    </motion.div>
                  </div>

                  <div className="space-y-2 max-w-md">
                    <h2 className="font-display text-2xl sm:text-[2rem] font-medium text-ink">
                      Thank you, {fullName.trim().split(" ")[0]}!
                    </h2>
                    <p className="text-[13.5px] leading-relaxed text-mist">
                      Your generosity helps protect Nepal&apos;s birds and
                      habitats. Our Lazimpat office will confirm your gift
                      {email.trim()
                        ? ` and send a receipt to ${email.trim()}.`
                        : " against the payment record."}
                    </p>
                  </div>

                  <div className="w-full rounded-2xl border border-ink/10 bg-parchment/55 px-5 py-4 text-left space-y-2.5 text-[13px]">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-mist">Amount</span>
                      <span className="font-semibold tabular-nums text-ink">
                        {formatNpr(parsedAmount)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-mist">Method</span>
                      <span className="text-ink">
                        {method === "qr"
                          ? "Mobile wallet QR code"
                          : "Cash at BCN office"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-mist">Contact</span>
                      <span className="text-ink">{phone}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-ink/10 flex items-center justify-between gap-4">
                  <p className="text-[12px] text-mist">
                    Questions?{" "}
                    <Link
                      href="/contact"
                      onClick={() => handleOpenChange(false)}
                      className="text-forest underline underline-offset-4 hover:text-forest-hover"
                    >
                      Contact office
                    </Link>{" "}
                    · {BCN_ORGANIZATION.phones[0].display}
                  </p>

                  <button
                    type="button"
                    onClick={() => handleOpenChange(false)}
                    className="min-w-[130px] inline-flex items-center justify-center rounded-full py-3 px-6 bg-forest text-paper text-[13.5px] font-semibold hover:bg-forest-hover transition-colors cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </DialogContent>
    </Dialog>
  );
}
