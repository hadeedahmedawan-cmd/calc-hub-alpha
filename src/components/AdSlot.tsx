import { useEffect, useRef, useState } from "react";

const CLIENT =
  (import.meta.env?.VITE_ADSENSE_CLIENT as string | undefined) || "ca-pub-2022406685075970";
const APPROVED = import.meta.env?.VITE_ADSENSE_APPROVED === "true";

// Shows a clean reserved "Advertisement" slot box until real AdSense units are active.
// Set to false when you want unapproved empty boxes hidden.
const SHOW_RESERVED_SPACE = false;

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

type Props = {
  slot?: string;
  format?: "auto" | "fluid" | "rectangle" | "horizontal" | "vertical";
  layout?: "in-article" | "in-feed";
  className?: string;
  minHeight?: number;
  label?: string;
};

function isValidAdSlotId(slot: string | undefined): slot is string {
  if (!slot) return false;
  if (/^(\d)\1{5,}$/.test(slot.trim())) return false;
  return /^\d{6,16}$/.test(slot.trim());
}

export function AdSlot({
  slot,
  format = "auto",
  layout,
  className = "",
  minHeight = 90,
  label = "Advertisement",
}: Props) {
  const [mounted, setMounted] = useState(false);
  const pushedRef = useRef(false);

  const active = Boolean(CLIENT && APPROVED && isValidAdSlotId(slot));

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || !active || pushedRef.current) return;
    pushedRef.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      /* no-op: AdSense script not ready yet */
    }
  }, [mounted, active]);

  if (!mounted || !active) {
    if (!SHOW_RESERVED_SPACE) {
      return null;
    }
    return (
      <aside
        aria-label={label}
        className={
          "my-6 flex w-full items-center justify-center rounded-xl border border-dashed border-border bg-card/60 text-xs uppercase tracking-wider text-muted-foreground " +
          className
        }
        style={{ minHeight }}
      >
        <span>{label}</span>
      </aside>
    );
  }

  return (
    <aside
      aria-label={label}
      suppressHydrationWarning
      className={"my-6 w-full overflow-hidden rounded-lg " + className}
      style={{ minHeight }}
    >
      <ins
        className="adsbygoogle"
        style={{ display: "block", minHeight }}
        data-ad-client={CLIENT}
        data-ad-slot={slot}
        data-ad-format={format}
        data-ad-layout={layout}
        data-full-width-responsive="true"
      />
    </aside>
  );
}
