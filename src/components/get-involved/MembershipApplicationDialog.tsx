"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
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
import {
  MEMBERSHIP_TIERS,
  NEWSLETTER_DELIVERY_OPTIONS,
  TITLE_OPTIONS,
  formatMembershipFee,
  type MembershipTierId,
  type NewsletterDeliveryId,
} from "@/data/membership";
import { BCN_ORGANIZATION } from "@/data/organization";
import { cn } from "@/lib/utils";

type ApplicationStep = "about" | "reach" | "confirmed";
type PaymentMethod = "qr" | "office";

const EASE_OUT_QUART = [0.22, 1, 0.36, 1] as const;

const MINIMAL_INPUT_CLASS =
  "w-full bg-transparent border-0 border-b border-ink/20 rounded-none px-0 py-2 text-[14px] text-ink placeholder:text-mist/50 focus:outline-none focus:border-forest transition-colors";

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

const CELEBRATION_PARTICLES = [
  { x: -240, y: -180, rotate: -145, color: "#2E6B4E", w: 12, h: 7, delay: 0.02 },
  { x: -180, y: -210, rotate: 95, color: "#C87D32", w: 10, h: 10, delay: 0.05 },
  { x: -110, y: -225, rotate: -70, color: "#E09B52", w: 14, h: 6, delay: 0.01 },
  { x: -40, y: -230, rotate: 120, color: "#9E3B2B", w: 9, h: 9, delay: 0.04 },
  { x: 40, y: -235, rotate: -110, color: "#2E6B4E", w: 13, h: 6, delay: 0.02 },
  { x: 115, y: -220, rotate: 85, color: "#C87D32", w: 11, h: 7, delay: 0.06 },
  { x: 185, y: -200, rotate: -135, color: "#E09B52", w: 12, h: 8, delay: 0.03 },
  { x: 245, y: -160, rotate: 160, color: "#2E6B4E", w: 10, h: 10, delay: 0.07 },
  { x: 265, y: -75, rotate: -95, color: "#9E3B2B", w: 14, h: 6, delay: 0.04 },
  { x: 265, y: 20, rotate: 130, color: "#C87D32", w: 11, h: 7, delay: 0.08 },
  { x: 240, y: 105, rotate: -65, color: "#E09B52", w: 12, h: 7, delay: 0.05 },
  { x: 185, y: 170, rotate: 115, color: "#2E6B4E", w: 10, h: 10, delay: 0.09 },
  { x: 105, y: 195, rotate: -140, color: "#C87D32", w: 13, h: 6, delay: 0.06 },
  { x: 20, y: 205, rotate: 75, color: "#9E3B2B", w: 9, h: 9, delay: 0.1 },
  { x: -65, y: 200, rotate: -85, color: "#E09B52", w: 14, h: 6, delay: 0.05 },
  { x: -145, y: 180, rotate: 145, color: "#2E6B4E", w: 11, h: 7, delay: 0.08 },
  { x: -210, y: 145, rotate: -120, color: "#C87D32", w: 10, h: 10, delay: 0.04 },
  { x: -255, y: 75, rotate: 95, color: "#9E3B2B", w: 13, h: 6, delay: 0.07 },
  { x: -265, y: -20, rotate: -155, color: "#E09B52", w: 11, h: 7, delay: 0.03 },
  { x: -250, y: -110, rotate: 110, color: "#2E6B4E", w: 12, h: 6, delay: 0.06 },
] as const;

interface MembershipApplicationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialTierId: MembershipTierId;
}

export function MembershipApplicationDialog({
  open,
  onOpenChange,
  initialTierId,
}: MembershipApplicationDialogProps) {
  const prefersReducedMotion = useReducedMotion();

  const [step, setStep] = useState<ApplicationStep>("about");
  const [direction, setDirection] = useState<1 | -1>(1);

  const [tierId, setTierId] = useState<MembershipTierId>(initialTierId);
  const [title, setTitle] = useState("");
  const [fullName, setFullName] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [profession, setProfession] = useState("");
  const [workOrStudy, setWorkOrStudy] = useState("");
  const [organisationName, setOrganisationName] = useState("");

  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [newsletterDelivery, setNewsletterDelivery] =
    useState<NewsletterDeliveryId>("email");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("qr");

  useEffect(() => {
    if (open) {
      setTierId(initialTierId);
    }
  }, [open, initialTierId]);

  const activeTier =
    MEMBERSHIP_TIERS.find((t) => t.id === tierId) ?? MEMBERSHIP_TIERS[1];

  const handleOpenChange = (nextOpen: boolean) => {
    onOpenChange(nextOpen);
    if (!nextOpen) {
      window.setTimeout(() => {
        setStep("about");
        setDirection(1);
      }, 220);
    }
  };

  const handleAboutContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !dateOfBirth) return;
    if (activeTier.requiresOrganisation && !organisationName.trim()) return;
    setDirection(1);
    setStep("reach");
  };

  const handleSubmitApplication = (e: React.FormEvent) => {
    e.preventDefault();
    if (!address.trim() || !phone.trim() || !email.trim()) return;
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
          <DialogTitle>BCN Membership Application</DialogTitle>
          <DialogDescription>
            Apply to become a member of Bird Conservation Nepal.
          </DialogDescription>
        </DialogHeader>

        {/* Fixed-height container so dialog size never shifts across steps */}
        <div className="h-[550px] sm:h-[535px] flex flex-col overflow-hidden">
          <AnimatePresence mode="wait" custom={direction} initial={false}>
            {step === "about" ? (
              <motion.form
                key="about"
                custom={direction}
                variants={prefersReducedMotion ? undefined : SLIDE_VARIANTS}
                initial={prefersReducedMotion ? undefined : "enter"}
                animate="center"
                exit={prefersReducedMotion ? undefined : "exit"}
                transition={{ duration: 0.22, ease: EASE_OUT_QUART }}
                onSubmit={handleAboutContinue}
                className="flex h-full flex-col justify-between"
              >
                <div className="space-y-5 overflow-y-auto pr-1" data-lenis-prevent>
                  <div className="space-y-1.5 pr-8">
                    <h2 className="font-display text-2xl sm:text-[1.95rem] font-medium leading-[1.08] text-ink">
                      Membership application
                    </h2>
                    <p className="text-[13.5px] leading-relaxed text-mist">
                      Step 1 of 2 — Choose your membership category and tell us
                      about yourself.
                    </p>
                  </div>

                  {/* Tier Select */}
                  <div>
                    <label
                      htmlFor="member-tier"
                      className="block text-[11px] font-medium uppercase tracking-[0.12em] text-mist"
                    >
                      Category <span className="text-crimson">*</span>
                    </label>
                    <select
                      id="member-tier"
                      value={tierId}
                      onChange={(e) =>
                        setTierId(e.target.value as MembershipTierId)
                      }
                      className={cn(MINIMAL_INPUT_CLASS, "cursor-pointer")}
                    >
                      {MEMBERSHIP_TIERS.map((tier) => (
                        <option key={tier.id} value={tier.id}>
                          {tier.name} — {formatMembershipFee(tier.feeNpr)}{" "}
                          {tier.shortCadence}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Personal Details Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                    <div className="grid grid-cols-[76px_1fr] gap-3 sm:col-span-2">
                      <div>
                        <label
                          htmlFor="member-title"
                          className="block text-[11px] font-medium uppercase tracking-[0.12em] text-mist"
                        >
                          Title
                        </label>
                        <select
                          id="member-title"
                          value={title}
                          onChange={(e) => setTitle(e.target.value)}
                          className={cn(MINIMAL_INPUT_CLASS, "cursor-pointer")}
                        >
                          <option value="">—</option>
                          {TITLE_OPTIONS.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="member-fullname"
                          className="block text-[11px] font-medium uppercase tracking-[0.12em] text-mist"
                        >
                          Full name <span className="text-crimson">*</span>
                        </label>
                        <input
                          id="member-fullname"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Your full name"
                          className={MINIMAL_INPUT_CLASS}
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="member-dob"
                        className="block text-[11px] font-medium uppercase tracking-[0.12em] text-mist"
                      >
                        Date of birth <span className="text-crimson">*</span>
                      </label>
                      <input
                        id="member-dob"
                        type="date"
                        required
                        value={dateOfBirth}
                        onChange={(e) => setDateOfBirth(e.target.value)}
                        className={MINIMAL_INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="member-profession"
                        className="block text-[11px] font-medium uppercase tracking-[0.12em] text-mist"
                      >
                        Profession{" "}
                        <span className="text-mist/70">(optional)</span>
                      </label>
                      <input
                        id="member-profession"
                        type="text"
                        value={profession}
                        onChange={(e) => setProfession(e.target.value)}
                        placeholder="Student, researcher, guide..."
                        className={MINIMAL_INPUT_CLASS}
                      />
                    </div>

                    {activeTier.requiresOrganisation ? (
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="member-org"
                          className="block text-[11px] font-medium uppercase tracking-[0.12em] text-mist"
                        >
                          Name of institution / organisation{" "}
                          <span className="text-crimson">*</span>
                        </label>
                        <input
                          id="member-org"
                          type="text"
                          required
                          value={organisationName}
                          onChange={(e) => setOrganisationName(e.target.value)}
                          placeholder="Organisation or company name"
                          className={MINIMAL_INPUT_CLASS}
                        />
                      </div>
                    ) : (
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="member-work"
                          className="block text-[11px] font-medium uppercase tracking-[0.12em] text-mist"
                        >
                          Where you work or study{" "}
                          <span className="text-mist/70">(optional)</span>
                        </label>
                        <input
                          id="member-work"
                          type="text"
                          value={workOrStudy}
                          onChange={(e) => setWorkOrStudy(e.target.value)}
                          placeholder="University, school, or organisation"
                          className={MINIMAL_INPUT_CLASS}
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer */}
                <div className="pt-4 border-t border-ink/10 flex items-center justify-between gap-4 shrink-0">
                  <div className="min-w-0">
                    <span className="block truncate text-[11px] text-mist">
                      {activeTier.name}
                    </span>
                    <span className="font-sans text-sm font-semibold tabular-nums text-ink">
                      {formatMembershipFee(activeTier.feeNpr)}{" "}
                      <span className="text-xs font-normal text-mist">
                        {activeTier.shortCadence}
                      </span>
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full py-3 px-6 bg-forest text-paper text-[13.5px] font-semibold hover:bg-forest-hover active:scale-[0.98] transition-[background-color,transform] duration-150 cursor-pointer"
                  >
                    Continue
                    <ArrowRight className="size-4 shrink-0" />
                  </button>
                </div>
              </motion.form>
            ) : step === "reach" ? (
              <motion.form
                key="reach"
                custom={direction}
                variants={prefersReducedMotion ? undefined : SLIDE_VARIANTS}
                initial={prefersReducedMotion ? undefined : "enter"}
                animate="center"
                exit={prefersReducedMotion ? undefined : "exit"}
                transition={{ duration: 0.22, ease: EASE_OUT_QUART }}
                onSubmit={handleSubmitApplication}
                className="flex h-full flex-col justify-between"
              >
                <div className="space-y-4 overflow-y-auto pr-1" data-lenis-prevent>
                  <div className="space-y-1.5 pr-8">
                    <h2 className="font-display text-2xl sm:text-[1.95rem] font-medium leading-[1.08] text-ink">
                      Contact &amp; payment
                    </h2>
                    <p className="text-[13.5px] leading-relaxed text-mist">
                      Step 2 of 2 — How we can reach you and send{" "}
                      <em>Danphe</em> &amp; <em>Munal</em>.
                    </p>
                  </div>

                  {/* Reach Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
                    <div>
                      <label
                        htmlFor="member-phone"
                        className="block text-[11px] font-medium uppercase tracking-[0.12em] text-mist"
                      >
                        Contact number <span className="text-crimson">*</span>
                      </label>
                      <input
                        id="member-phone"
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
                        htmlFor="member-email"
                        className="block text-[11px] font-medium uppercase tracking-[0.12em] text-mist"
                      >
                        Email <span className="text-crimson">*</span>
                      </label>
                      <input
                        id="member-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className={MINIMAL_INPUT_CLASS}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="member-address"
                        className="block text-[11px] font-medium uppercase tracking-[0.12em] text-mist"
                      >
                        Address <span className="text-crimson">*</span>
                      </label>
                      <input
                        id="member-address"
                        type="text"
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Street, city, district"
                        className={MINIMAL_INPUT_CLASS}
                      />
                    </div>
                  </div>

                  {/* Newsletter Delivery Preference */}
                  <div className="space-y-2 pt-1">
                    <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-mist">
                      Danphe &amp; Munal delivery
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {NEWSLETTER_DELIVERY_OPTIONS.map((opt) => {
                        const active = newsletterDelivery === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setNewsletterDelivery(opt.id)}
                            className={cn(
                              "rounded-full border px-3.5 py-1.5 text-[12px] font-medium transition-colors cursor-pointer",
                              active
                                ? "border-forest bg-forest/8 text-forest"
                                : "border-ink/14 text-ink/75 hover:border-ink/35"
                            )}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Payment Option (QR or Office) */}
                  <div className="space-y-2.5 pt-0.5">
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod("qr")}
                        className={cn(
                          "flex items-center justify-center gap-2 rounded-full border px-3.5 py-2 text-[12.5px] font-medium transition-colors cursor-pointer",
                          paymentMethod === "qr"
                            ? "border-forest bg-forest/8 text-forest"
                            : "border-ink/14 text-ink/75 hover:border-ink/35"
                        )}
                      >
                        <QrCode className="size-3.5 shrink-0" />
                        <span>Scan QR code</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPaymentMethod("office")}
                        className={cn(
                          "flex items-center justify-center gap-2 rounded-full border px-3.5 py-2 text-[12.5px] font-medium transition-colors cursor-pointer",
                          paymentMethod === "office"
                            ? "border-forest bg-forest/8 text-forest"
                            : "border-ink/14 text-ink/75 hover:border-ink/35"
                        )}
                      >
                        <Building2 className="size-3.5 shrink-0" />
                        <span>Pay at office</span>
                      </button>
                    </div>

                    <div className="h-[104px] rounded-2xl border border-ink/10 bg-parchment/55 px-3.5 py-2.5 flex items-center">
                      {paymentMethod === "qr" ? (
                        <div className="flex items-center gap-4 w-full">
                          <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-white p-1 border border-ink/10">
                            <Image
                              src="/images/bcn/brand/qr-code.png"
                              alt="Bird Conservation Nepal official QR code"
                              fill
                              sizes="80px"
                              className="object-contain p-0.5"
                            />
                          </div>
                          <div className="space-y-1 text-[12px] leading-snug text-mist">
                            <p className="font-medium text-ink">
                              Confirm payee shows Bird Conservation Nepal
                            </p>
                            <p className="flex items-center gap-1.5 text-[11.5px]">
                              <ShieldCheck className="size-3.5 shrink-0 text-forest" />
                              <span>
                                Office confirms membership against payment
                                record.
                              </span>
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-1 text-[12px] text-mist px-1">
                          <p className="font-medium text-ink">
                            BCN Secretariat · {BCN_ORGANIZATION.address.street}
                          </p>
                          <p>{BCN_ORGANIZATION.address.full}</p>
                          <p>
                            Phone:{" "}
                            <span className="text-ink font-medium">
                              {BCN_ORGANIZATION.phones[0].display}
                            </span>{" "}
                            · {BCN_ORGANIZATION.emails.membership}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Footer with Back + Submit */}
                <div className="pt-4 border-t border-ink/10 flex items-center justify-between gap-4 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setDirection(-1);
                      setStep("about");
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
                    Send my application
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
                  {/* Full-Dialog Celebration Burst */}
                  <div className="relative flex items-center justify-center">
                    {!prefersReducedMotion && (
                      <>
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
                      Welcome to BCN, {fullName.trim().split(" ")[0]}!
                    </h2>
                    <p className="text-[13.5px] leading-relaxed text-mist">
                      Your membership application has been received. Our
                      Lazimpat office will confirm your membership and follow up
                      at <span className="text-ink font-medium">{email}</span>.
                    </p>
                  </div>

                  <div className="w-full rounded-2xl border border-ink/10 bg-parchment/55 px-5 py-4 text-left space-y-2.5 text-[13px]">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-mist">Membership</span>
                      <span className="font-medium text-ink">
                        {activeTier.name}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-mist">Fee</span>
                      <span className="font-semibold tabular-nums text-ink">
                        {formatMembershipFee(activeTier.feeNpr)}{" "}
                        {activeTier.shortCadence}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-mist">Newsletters</span>
                      <span className="text-ink">
                        {
                          NEWSLETTER_DELIVERY_OPTIONS.find(
                            (o) => o.id === newsletterDelivery
                          )?.label
                        }
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-ink/10 flex items-center justify-between gap-4 shrink-0">
                  <p className="text-[12px] text-mist">
                    Membership desk:{" "}
                    <Link
                      href="/contact"
                      onClick={() => handleOpenChange(false)}
                      className="text-forest underline underline-offset-4 hover:text-forest-hover"
                    >
                      {BCN_ORGANIZATION.emails.membership}
                    </Link>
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
