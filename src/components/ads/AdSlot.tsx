"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

type AdSlotProps = {
  slot?: string;
  format?: "auto" | "rectangle" | "horizontal" | "vertical";
  className?: string;
  label?: string;
};

const CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

export function AdSlot({
  slot,
  format = "auto",
  className = "",
  label = "Advertisement",
}: AdSlotProps) {
  const pushed = useRef(false);
  const configured =
    Boolean(CLIENT) && !CLIENT?.includes("XXXX") && Boolean(slot);

  useEffect(() => {
    if (!configured || pushed.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushed.current = true;
    } catch {
      // Ad blockers or missing script — ignore
    }
  }, [configured]);

  if (!configured) {
    return (
      <aside
        className={`ad-placeholder border border-dashed border-[var(--border)] bg-[var(--surface-muted)] ${className}`}
        aria-label={label}
      >
        <div className="flex min-h-[90px] flex-col items-center justify-center gap-1 px-4 py-6 text-center">
          <span className="text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">
            {label}
          </span>
          <span className="text-xs text-[var(--muted)]">
            Google AdSense space — replace{" "}
            <code className="font-mono text-[11px]">NEXT_PUBLIC_ADSENSE_*</code>{" "}
            after approval
          </span>
        </div>
      </aside>
    );
  }

  return (
    <aside className={className} aria-label={label}>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={CLIENT}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </aside>
  );
}
