import { useEffect, useRef, useState } from "react";

// Google AdSense publisher client ID and approval flag.
// Keep VITE_ADSENSE_APPROVED unset (or false) until Google AdSense approves
// the domain and real ad unit slot IDs are configured. That prevents empty
// dashed placeholders and HTTP 400 ad-slot requests during review.
const CLIENT = import.meta.env?.VITE_ADSENSE_CLIENT as string | undefined;
const APPROVED = import.meta.env?.VITE_ADSENSE_APPROVED === "true";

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
  // Reject dummy sequential placeholder IDs such as 1111111111..9999999999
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

  // Never render empty placeholder boxes or invalid slot tags prior to approval.
  if (!mounted || !active) {
    return null;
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
