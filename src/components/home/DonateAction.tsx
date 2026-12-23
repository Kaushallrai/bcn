"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import { DonateDialog } from "@/components/layout/DonateDialog";

export function DonateAction({ label = "SUPPORT US", className, showIcon = true }: { label?: string; className?: string; showIcon?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)} aria-haspopup="dialog">
        {showIcon && <Heart aria-hidden size={15} />} {label}
      </button>
      <DonateDialog open={open} onOpenChange={setOpen} />
    </>
  );
}
