"use client";

import React, {
  useCallback,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  motion,
  AnimatePresence,
  MotionConfig,
  usePresence,
  useReducedMotion,
  type Transition,
  type Variant,
} from "motion/react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";
import useClickOutside from "@/hooks/use-click-outside";
import { XIcon } from "lucide-react";

interface MorphingDialogContextType {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  uniqueId: string;
  triggerRef: React.RefObject<HTMLDivElement | null>;
}

const MorphingDialogContext =
  React.createContext<MorphingDialogContextType | null>(null);

function useMorphingDialog() {
  const context = useContext(MorphingDialogContext);
  if (!context) {
    throw new Error(
      "useMorphingDialog must be used within a MorphingDialogProvider"
    );
  }
  return context;
}

type MorphingDialogProviderProps = {
  children: React.ReactNode;
  transition?: Transition;
};

function MorphingDialogProvider({
  children,
  transition,
}: MorphingDialogProviderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const uniqueId = useId();
  const triggerRef = useRef<HTMLDivElement>(null);

  const contextValue = useMemo(
    () => ({ isOpen, setIsOpen, uniqueId, triggerRef }),
    [isOpen, uniqueId]
  );

  return (
    <MorphingDialogContext.Provider value={contextValue}>
      <MotionConfig transition={transition}>{children}</MotionConfig>
    </MorphingDialogContext.Provider>
  );
}

type MorphingDialogProps = {
  children: React.ReactNode;
  transition?: Transition;
};

function MorphingDialog({ children, transition }: MorphingDialogProps) {
  return (
    <MorphingDialogProvider transition={transition}>
      {children}
    </MorphingDialogProvider>
  );
}

type MorphingDialogTriggerProps = {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  triggerRef?: React.RefObject<HTMLDivElement | null>;
};

function MorphingDialogTrigger({
  children,
  className,
  style,
  triggerRef,
}: MorphingDialogTriggerProps) {
  const {
    setIsOpen,
    isOpen,
    uniqueId,
    triggerRef: contextTriggerRef,
  } = useMorphingDialog();

  const handleClick = useCallback(() => {
    setIsOpen(!isOpen);
  }, [isOpen, setIsOpen]);

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        setIsOpen(!isOpen);
      }
    },
    [isOpen, setIsOpen]
  );

  const setRefs = useCallback(
    (node: HTMLDivElement | null) => {
      contextTriggerRef.current = node;
      if (triggerRef) triggerRef.current = node;
    },
    [contextTriggerRef, triggerRef]
  );

  return (
    <div
      ref={setRefs}
      className={cn("relative cursor-pointer", className)}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      style={style}
      role="button"
      tabIndex={0}
      aria-haspopup="dialog"
      aria-expanded={isOpen}
      aria-controls={`motion-ui-morphing-dialog-content-${uniqueId}`}
    >
      {children}
    </div>
  );
}

const OPEN_EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
const CLOSE_EASE = "cubic-bezier(0.4, 0, 0.2, 1)";
const OPEN_DURATION = 420;
const CLOSE_DURATION = 300;

function readRadius(el: Element | null) {
  if (!el) return 0;
  return parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
}

/**
 * Geometry for the collapsed state: translate the panel so its centre sits on
 * the trigger's centre, then clip it down to the trigger's size. No scale is
 * involved, so text and images inside never distort.
 */
function getCollapsedState(
  panel: DOMRect,
  trigger: DOMRect,
  triggerRadius: number
) {
  const w = Math.min(trigger.width, panel.width);
  const h = Math.min(trigger.height, panel.height);
  const dx = trigger.left + trigger.width / 2 - (panel.left + panel.width / 2);
  const dy = trigger.top + trigger.height / 2 - (panel.top + panel.height / 2);
  const ix = (panel.width - w) / 2;
  const iy = (panel.height - h) / 2;
  return {
    transform: `translate(${dx}px, ${dy}px)`,
    clipPath: `inset(${iy}px ${ix}px ${iy}px ${ix}px round ${triggerRadius}px)`,
  };
}

function expandedClip(radius: number) {
  return `inset(0px 0px 0px 0px round ${radius}px)`;
}

type MorphingDialogContentProps = {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
};

function MorphingDialogContent({
  children,
  className,
  style,
}: MorphingDialogContentProps) {
  const { setIsOpen, isOpen, uniqueId, triggerRef } = useMorphingDialog();
  const containerRef = useRef<HTMLDivElement>(null);
  const [firstFocusableElement, setFirstFocusableElement] =
    useState<HTMLElement | null>(null);
  const [lastFocusableElement, setLastFocusableElement] =
    useState<HTMLElement | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
      if (event.key === "Tab") {
        if (!firstFocusableElement || !lastFocusableElement) return;

        if (event.shiftKey) {
          if (document.activeElement === firstFocusableElement) {
            event.preventDefault();
            lastFocusableElement.focus();
          }
        } else {
          if (document.activeElement === lastFocusableElement) {
            event.preventDefault();
            firstFocusableElement.focus();
          }
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [setIsOpen, firstFocusableElement, lastFocusableElement]);

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("overflow-hidden");
      const focusableElements = containerRef.current?.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusableElements && focusableElements.length > 0) {
        setFirstFocusableElement(focusableElements[0] as HTMLElement);
        setLastFocusableElement(
          focusableElements[focusableElements.length - 1] as HTMLElement
        );
        (focusableElements[0] as HTMLElement).focus({ preventScroll: true });
      }
    } else {
      document.body.classList.remove("overflow-hidden");
      triggerRef.current?.focus({ preventScroll: true });
    }
  }, [isOpen, triggerRef]);

  useClickOutside(containerRef, () => {
    if (isOpen) {
      setIsOpen(false);
    }
  });

  const [isPresent, safeToRemove] = usePresence();
  const reduceMotion = useReducedMotion();
  const runningRef = useRef<Animation[]>([]);

  useLayoutEffect(() => {
    const panel = containerRef.current;
    if (!panel) return;
    const trigger = triggerRef.current;

    const cancelRunning = () => {
      runningRef.current.forEach((a) => a.cancel());
      runningRef.current = [];
    };

    if (isPresent) {
      cancelRunning();

      if (reduceMotion || !trigger) {
        runningRef.current = [
          panel.animate([{ opacity: 0 }, { opacity: 1 }], {
            duration: 180,
            easing: "ease-out",
            fill: "backwards",
          }),
        ];
        return;
      }

      // Native WAAPI keeps the morph on the compositor (transform, clip-path,
      // opacity), so it stays smooth while React mounts the dialog body.
      const from = getCollapsedState(
        panel.getBoundingClientRect(),
        trigger.getBoundingClientRect(),
        readRadius(trigger)
      );
      const morph = panel.animate(
        [
          { transform: from.transform, clipPath: from.clipPath },
          {
            transform: "translate(0px, 0px)",
            clipPath: expandedClip(readRadius(panel)),
          },
        ],
        { duration: OPEN_DURATION, easing: OPEN_EASE, fill: "backwards" }
      );
      const fade = panel.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 140,
        easing: "linear",
        fill: "backwards",
      });
      runningRef.current = [morph, fade];
      return;
    }

    // Closing: morph back into wherever the trigger sits now, starting from
    // the current (possibly mid-flight) frame.
    const computed = getComputedStyle(panel);
    const currentTransform =
      computed.transform === "none" ? "translate(0px, 0px)" : computed.transform;
    const currentClip =
      computed.clipPath === "none"
        ? expandedClip(readRadius(panel))
        : computed.clipPath;
    const currentOpacity = parseFloat(computed.opacity);
    cancelRunning();

    const done = () => safeToRemove?.();

    if (reduceMotion || !trigger) {
      const fade = panel.animate(
        [{ opacity: currentOpacity }, { opacity: 0 }],
        { duration: 150, easing: "ease-out", fill: "forwards" }
      );
      runningRef.current = [fade];
      fade.finished.then(done, done);
      return;
    }

    const to = getCollapsedState(
      panel.getBoundingClientRect(),
      trigger.getBoundingClientRect(),
      readRadius(trigger)
    );
    const morph = panel.animate(
      [
        { transform: currentTransform, clipPath: currentClip },
        { transform: to.transform, clipPath: to.clipPath },
      ],
      { duration: CLOSE_DURATION, easing: CLOSE_EASE, fill: "forwards" }
    );
    const fade = panel.animate(
      [{ opacity: currentOpacity }, { opacity: 0 }],
      {
        duration: 120,
        delay: CLOSE_DURATION - 120,
        easing: "linear",
        fill: "both",
      }
    );
    runningRef.current = [morph, fade];
    Promise.all([morph.finished, fade.finished]).then(done, done);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPresent]);

  return (
    <div
      ref={containerRef}
      data-lenis-prevent
      className={cn("overflow-hidden will-change-[transform,clip-path]", className)}
      style={style}
      role="dialog"
      aria-modal="true"
      aria-labelledby={`motion-ui-morphing-dialog-title-${uniqueId}`}
      aria-describedby={`motion-ui-morphing-dialog-description-${uniqueId}`}
    >
      {children}
    </div>
  );
}

type MorphingDialogContainerProps = {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
};

function MorphingDialogContainer({
  children,
  className,
}: MorphingDialogContainerProps) {
  const { isOpen, uniqueId } = useMorphingDialog();

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence initial={false} mode="sync">
      {isOpen && (
        <>
          <motion.div
            key={`backdrop-${uniqueId}`}
            className="fixed inset-0 z-[70] h-full w-full bg-[#0B1912]/72"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: CLOSE_DURATION / 1000, ease: "easeOut" } }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          />
          <div
            className={cn(
              "fixed inset-0 z-[75] flex items-center justify-center p-3 sm:p-6 lg:p-8",
              className
            )}
          >
            {children}
          </div>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
}

type MorphingDialogTitleProps = {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
};

function MorphingDialogTitle({
  children,
  className,
  style,
}: MorphingDialogTitleProps) {
  return (
    <div className={className} style={style}>
      {children}
    </div>
  );
}

type MorphingDialogSubtitleProps = {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
};

function MorphingDialogSubtitle({
  children,
  className,
  style,
}: MorphingDialogSubtitleProps) {
  return (
    <div className={className} style={style}>
      {children}
    </div>
  );
}

type MorphingDialogDescriptionProps = {
  children: React.ReactNode;
  className?: string;
  /** @deprecated No-op: shared layout morphing was removed to stop stretching. */
  disableLayoutAnimation?: boolean;
  variants?: {
    initial: Variant;
    animate: Variant;
    exit: Variant;
  };
};

function MorphingDialogDescription({
  children,
  className,
  variants,
}: MorphingDialogDescriptionProps) {
  const { uniqueId } = useMorphingDialog();

  return (
    <motion.div
      key={`dialog-description-${uniqueId}`}
      variants={variants}
      className={className}
      initial="initial"
      animate="animate"
      exit="exit"
      id={`motion-ui-morphing-dialog-description-${uniqueId}`}
    >
      {children}
    </motion.div>
  );
}

type MorphingDialogImageProps = {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
};

function MorphingDialogImage({
  src,
  alt,
  className,
  style,
}: MorphingDialogImageProps) {
  return (
    <motion.img
      src={src}
      alt={alt}
      className={cn(className)}
      style={style}
    />
  );
}

type MorphingDialogCloseProps = {
  children?: React.ReactNode;
  className?: string;
  variants?: {
    initial: Variant;
    animate: Variant;
    exit: Variant;
  };
};

function MorphingDialogClose({
  children,
  className,
  variants,
}: MorphingDialogCloseProps) {
  const { setIsOpen, uniqueId } = useMorphingDialog();

  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, [setIsOpen]);

  return (
    <motion.button
      onClick={handleClose}
      type="button"
      aria-label="Close dialog"
      key={`dialog-close-${uniqueId}`}
      className={cn("absolute right-4 top-4 z-30", className)}
      initial="initial"
      animate="animate"
      exit="exit"
      variants={variants}
    >
      {children || <XIcon size={20} />}
    </motion.button>
  );
}

export {
  MorphingDialog,
  MorphingDialogTrigger,
  MorphingDialogContainer,
  MorphingDialogContent,
  MorphingDialogClose,
  MorphingDialogTitle,
  MorphingDialogSubtitle,
  MorphingDialogDescription,
  MorphingDialogImage,
  useMorphingDialog,
};
