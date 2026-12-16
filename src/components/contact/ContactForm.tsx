"use client";

import { useState } from "react";
import { useForm, Controller, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  RotateCcw,
  Send,
} from "lucide-react";
import { BCN_ORGANIZATION, ENQUIRY_SUBJECTS } from "@/data/organization";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const subjectValues = ENQUIRY_SUBJECTS.map((s) => s.value) as [
  (typeof ENQUIRY_SUBJECTS)[number]["value"],
  ...(typeof ENQUIRY_SUBJECTS)[number]["value"][],
];

const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Enter your name.")
    .max(120, "Name is too long."),
  email: z.string().trim().email("Enter a valid email."),
  phone: z
    .string()
    .trim()
    .max(30, "Phone number is too long.")
    .refine(
      (val) => val === "" || /^[+\d\s()-]{6,30}$/.test(val),
      "Enter a valid phone number."
    ),
  subject: z.enum(subjectValues, {
    message: "Select a topic.",
  }),
  message: z
    .string()
    .trim()
    .min(15, "Write at least 15 characters.")
    .max(2000, "Keep under 2,000 characters."),
  website: z.string().max(0).optional(),
});

type ContactFormValues = z.infer<typeof contactSchema>;

interface SubmittedState {
  referenceId: string;
  fullName: string;
  email: string;
  subjectLabel: string;
  deskEmail: string;
  message: string;
}

function createEnquiryReference(): string {
  const year = new Date().getFullYear();
  const suffix =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID().replace(/-/g, "").slice(0, 4).toUpperCase()
      : Date.now().toString(36).slice(-4).toUpperCase();
  return `BCN-${year}-${suffix}`;
}

const minimalFieldClass =
  "w-full font-sans bg-transparent border-0 border-b border-ink/20 rounded-none px-0 py-2.5 text-[14.5px] text-ink placeholder:text-mist/50 transition-colors duration-200 focus:outline-none focus:border-forest disabled:opacity-50";

export function ContactForm() {
  const [submitted, setSubmitted] = useState<SubmittedState | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      subject: "conservation",
      message: "",
      website: "",
    },
  });

  const selectedSubjectValue = useWatch({ control, name: "subject" });
  const messageValue = useWatch({ control, name: "message" }) ?? "";
  const activeSubject =
    ENQUIRY_SUBJECTS.find((item) => item.value === selectedSubjectValue) ??
    ENQUIRY_SUBJECTS[0];

  const onSubmit = async (data: ContactFormValues) => {
    setSubmitError(null);

    if (data.website && data.website.length > 0) {
      return;
    }

    try {
      await new Promise((resolve) => setTimeout(resolve, 400));

      const subjectObj =
        ENQUIRY_SUBJECTS.find((item) => item.value === data.subject) ??
        ENQUIRY_SUBJECTS[0];

      setSubmitted({
        referenceId: createEnquiryReference(),
        fullName: data.fullName,
        email: data.email,
        subjectLabel: subjectObj.label,
        deskEmail: subjectObj.deskEmail,
        message: data.message,
      });
    } catch {
      setSubmitError(`Could not send. Email ${BCN_ORGANIZATION.emails.general}.`);
    }
  };

  const handleReset = () => {
    setSubmitted(null);
    setSubmitError(null);
    reset();
  };

  if (submitted) {
    const mailtoHref = `mailto:${submitted.deskEmail}?subject=${encodeURIComponent(
      `[${submitted.referenceId}] ${submitted.subjectLabel}`
    )}&body=${encodeURIComponent(
      `From: ${submitted.fullName} (${submitted.email})\n\n${submitted.message}`
    )}`;

    return (
      <div
        role="status"
        aria-live="polite"
        className="py-4 space-y-6"
      >
        <div className="flex items-start gap-3.5">
          <CheckCircle2
            className="size-6 text-forest shrink-0 mt-1"
            aria-hidden="true"
          />
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-forest">
              {submitted.referenceId}
            </p>
            <h2 className="font-display font-semibold uppercase tracking-[0.04em] text-3xl sm:text-4xl text-ink">
              Thank You, {submitted.fullName}
            </h2>
            <p className="text-sm sm:text-base text-mist">
              Ready for{" "}
              <span className="font-medium text-ink">
                {submitted.deskEmail}
              </span>
              .
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <a
            href={mailtoHref}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-forest px-7 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-paper hover:bg-canopy transition-colors"
          >
            <Mail className="size-3.5" aria-hidden="true" />
            <span>Open Email</span>
          </a>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-ink/25 px-7 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-ink hover:border-forest hover:text-forest transition-colors"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            <span>New Enquiry</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-label="Send an enquiry to Bird Conservation Nepal"
      className="space-y-8"
    >
      <div className="space-y-3 pb-5 border-b border-border">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display font-semibold uppercase tracking-[0.05em] text-3xl sm:text-4xl text-ink">
            Write to Us
          </h2>
          <span className="inline-flex items-center gap-2 rounded-full bg-forest/10 px-3.5 py-1.5 text-xs font-medium text-forest">
            <Mail className="size-3.5" aria-hidden="true" />
            <span>{activeSubject.deskEmail}</span>
          </span>
        </div>
        <p className="text-sm sm:text-[15px] leading-relaxed text-mist max-w-2xl">
          Send conservation enquiries, bird sightings, publication requests,
          membership questions, or partnership proposals to our Kathmandu
          secretariat. Choose a topic below to route your message to the right
          BCN desk.
        </p>
      </div>

      {submitError && (
        <div
          role="alert"
          className="flex items-center gap-2.5 text-sm text-crimson"
        >
          <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Leave blank</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
        <div className="space-y-1">
          <Label
            htmlFor="contact-fullName"
            className="font-sans text-[11px] font-medium uppercase tracking-[0.1em] text-mist"
          >
            Full Name <span className="text-crimson">*</span>
          </Label>
          <input
            id="contact-fullName"
            type="text"
            autoComplete="name"
            aria-invalid={errors.fullName ? "true" : "false"}
            aria-describedby={
              errors.fullName ? "contact-fullName-error" : undefined
            }
            disabled={isSubmitting}
            className={minimalFieldClass}
            {...register("fullName")}
          />
          {errors.fullName && (
            <p
              id="contact-fullName-error"
              role="alert"
              className="flex items-center gap-1.5 pt-1 text-xs text-crimson"
            >
              <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.fullName.message}</span>
            </p>
          )}
        </div>

        <div className="space-y-1">
          <Label
            htmlFor="contact-email"
            className="font-sans text-[11px] font-medium uppercase tracking-[0.1em] text-mist"
          >
            Email Address <span className="text-crimson">*</span>
          </Label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            aria-invalid={errors.email ? "true" : "false"}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            disabled={isSubmitting}
            className={minimalFieldClass}
            {...register("email")}
          />
          {errors.email && (
            <p
              id="contact-email-error"
              role="alert"
              className="flex items-center gap-1.5 pt-1 text-xs text-crimson"
            >
              <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.email.message}</span>
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
        <div className="space-y-1">
          <Label
            htmlFor="contact-phone"
            className="font-sans text-[11px] font-medium uppercase tracking-[0.1em] text-mist"
          >
            Phone <span className="font-normal normal-case tracking-normal">(Optional)</span>
          </Label>
          <input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            aria-invalid={errors.phone ? "true" : "false"}
            aria-describedby={errors.phone ? "contact-phone-error" : undefined}
            disabled={isSubmitting}
            className={minimalFieldClass}
            {...register("phone")}
          />
          {errors.phone && (
            <p
              id="contact-phone-error"
              role="alert"
              className="flex items-center gap-1.5 pt-1 text-xs text-crimson"
            >
              <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.phone.message}</span>
            </p>
          )}
        </div>

        <div className="space-y-1">
          <Label
            htmlFor="contact-subject"
            className="font-sans text-[11px] font-medium uppercase tracking-[0.1em] text-mist"
          >
            Enquiry Topic <span className="text-crimson">*</span>
          </Label>
          <Controller
            name="subject"
            control={control}
            render={({ field }) => (
              <Select
                value={field.value}
                onValueChange={field.onChange}
                disabled={isSubmitting}
              >
                <SelectTrigger
                  id="contact-subject"
                  aria-invalid={errors.subject ? "true" : "false"}
                  aria-describedby={
                    errors.subject ? "contact-subject-error" : undefined
                  }
                  className="h-auto rounded-none border-0 border-b border-ink/25 bg-transparent px-0 py-2.5 text-base text-ink shadow-none focus-visible:border-forest focus-visible:ring-0"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ENQUIRY_SUBJECTS.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.subject && (
            <p
              id="contact-subject-error"
              role="alert"
              className="flex items-center gap-1.5 pt-1 text-xs text-crimson"
            >
              <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.subject.message}</span>
            </p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <Label
            htmlFor="contact-message"
            className="font-sans text-[11px] font-medium uppercase tracking-[0.1em] text-mist"
          >
            Message <span className="text-crimson">*</span>
          </Label>
          <span className="text-xs text-mist">
            {messageValue.length} / 2,000
          </span>
        </div>
        <p className="text-xs leading-relaxed text-mist">
          {activeSubject.guidance}
        </p>
        <textarea
          id="contact-message"
          rows={4}
          aria-invalid={errors.message ? "true" : "false"}
          aria-describedby={
            errors.message ? "contact-message-error" : undefined
          }
          disabled={isSubmitting}
          className={`${minimalFieldClass} min-h-28 resize-y`}
          {...register("message")}
        />
        {errors.message && (
          <p
            id="contact-message-error"
            role="alert"
            className="flex items-center gap-1.5 pt-1 text-xs text-crimson"
          >
            <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.message.message}</span>
          </p>
        )}
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs text-mist leading-relaxed">
          For urgent office or wildlife queries, call{" "}
          <a
            href={BCN_ORGANIZATION.phones[0].href}
            className="font-medium text-ink underline underline-offset-4 hover:text-forest"
          >
            {BCN_ORGANIZATION.phones[0].display}
          </a>
          .
        </p>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-full bg-forest px-9 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-paper transition-colors duration-300 hover:bg-canopy disabled:opacity-50 shrink-0"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              <span>Sending</span>
            </>
          ) : (
            <>
              <span>Send Enquiry</span>
              <Send className="size-3.5" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
