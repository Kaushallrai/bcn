"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

interface PublicationBookObjectProps {
  title: string;
  coverImage: string;
  spineColor: string;
  sizes: string;
  priority?: boolean;
  /** Visual thickness of the fore-edge page block in pixels */
  pageThickness?: number;
  className?: string;
  elevated?: boolean;
}

/**
 * Studio-lit physical monograph / printed report object:
 * - Exact 1260:1614 portrait book proportion
 * - Hardcover/softcover board overhang over a recessed ivory paper fore-edge block
 * - Left binding hinge crease with specular highlight and cloth spine tint
 * - Directional gallery skylight sheen + grounded studio shelf cast shadow
 */
export function PublicationBookObject({
  title,
  coverImage,
  spineColor,
  sizes,
  priority = false,
  pageThickness = 8,
  className,
  elevated = false,
}: PublicationBookObjectProps) {
  return (
    <div
      className={cn("relative select-none will-change-transform", className)}
      style={{
        paddingRight: `${pageThickness}px`,
      }}
    >
      {/* Grounded directional studio shelf shadow (zero CSS blur filter for 120fps GPU compositing) */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -bottom-[10px] left-[-2%] right-[-6%] h-[18px] transition-opacity duration-300",
          elevated ? "opacity-95" : "opacity-75"
        )}
        style={{
          background:
            "radial-gradient(ellipse 50% 45% at 50% 45%, rgba(19, 26, 22, 0.28) 0%, rgba(19, 26, 22, 0.12) 48%, rgba(19, 26, 22, 0) 76%)",
        }}
      />

      {/* Crisp bottom contact line where the book base meets the gallery shelf */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -bottom-[1px] left-[1%] right-[1px] h-[2px] rounded-full transition-opacity duration-300",
          elevated ? "bg-ink/25 opacity-60" : "bg-ink/35 opacity-95"
        )}
      />

      {/* Back cover lip peeking slightly behind the fore-edge pages */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[0.4%] bottom-[0.3%] right-[-1px] rounded-r-[2px]"
        style={{
          width: `${pageThickness + 1}px`,
          backgroundColor: spineColor,
          opacity: 0.72,
        }}
      />

      {/* Right-hand stacked ivory paper block (recessed 1.2% inside cover overhang) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[1.2%] bottom-[1.2%] right-[1px] overflow-hidden rounded-r-[1.5px]"
        style={{
          width: `${Math.max(3, pageThickness - 1)}px`,
          background:
            "linear-gradient(90deg, #CEC6B6 0%, #F4EFE5 24%, #E6DFD0 52%, #F7F3EA 78%, #C8BFAF 100%)",
          boxShadow:
            "inset 1.5px 0 2px rgba(19,26,22,0.22), inset 0 1px 1px rgba(19,26,22,0.12), inset 0 -1px 1px rgba(19,26,22,0.12)",
        }}
      >
        {/* Ultra-fine horizontal paper-leaf striations */}
        <div
          className="h-full w-full opacity-50"
          style={{
            backgroundImage:
              "repeating-linear-gradient(180deg, rgba(19,26,22,0.13) 0px, rgba(19,26,22,0.13) 1px, transparent 1px, transparent 2.5px)",
          }}
        />
      </div>

      {/* Main Front Cover Board */}
      <div
        className={cn(
          "relative aspect-[1260/1614] w-full overflow-hidden rounded-l-[2px] rounded-r-[2.5px] bg-paper transition-shadow duration-300",
          elevated
            ? "shadow-[-14px_18px_38px_rgba(19,26,22,0.20),-4px_6px_14px_rgba(19,26,22,0.12)]"
            : "shadow-[-10px_12px_26px_rgba(19,26,22,0.14),-2px_4px_10px_rgba(19,26,22,0.08)]"
        )}
      >
        <Image
          src={coverImage}
          alt={title}
          fill
          sizes={sizes}
          priority={priority}
          loading="eager"
          unoptimized
          draggable={false}
          className="object-cover"
        />

        {/* Subtle cloth/bound left spine wrap */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[3.4%] opacity-35 mix-blend-multiply"
          style={{
            background: `linear-gradient(90deg, ${spineColor} 0%, rgba(19,26,22,0.48) 45%, transparent 100%)`,
          }}
        />

        {/* Physical binding hinge groove + specular paper ridge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-[3.6%] w-[5px]"
          style={{
            background:
              "linear-gradient(90deg, rgba(19,26,22,0.24) 0%, rgba(255,255,255,0.34) 48%, rgba(19,26,22,0.06) 100%)",
          }}
        />

        {/* Uncoated paper studio skylight wash — harmonizes diverse covers onto parchment */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(122deg, rgba(250,248,243,0.13) 0%, rgba(250,248,243,0) 38%, rgba(19,26,22,0.055) 100%)",
          }}
        />

        {/* Crisp 1px museum print edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-l-[2px] rounded-r-[2.5px] ring-1 ring-inset ring-ink/12"
        />
      </div>
    </div>
  );
}
