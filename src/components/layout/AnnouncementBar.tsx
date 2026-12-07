"use client";

import React, { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

// Initial static countdown (15d 04h 50m 22s = 1,313,422s) avoids SSR/CSR hydration mismatch
const INITIAL_SECONDS = 15 * 86400 + 4 * 3600 + 50 * 60 + 22;

function formatParts(totalSeconds: number) {
  const safe = Math.max(0, totalSeconds);
  const days = Math.floor(safe / 86400);
  const hours = Math.floor((safe % 86400) / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  return [days, hours, minutes, seconds].map((n) => String(n).padStart(2, "0"));
}

export function AnnouncementBar() {
  const t = useTranslations("Announcement");
  const [remaining, setRemaining] = useState(INITIAL_SECONDS);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemaining((prev) => (prev > 0 ? prev - 1 : INITIAL_SECONDS));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const parts = formatParts(remaining);

  return (
    <div
      className="w-full h-9 px-4 flex items-center justify-center bg-announcement-bg text-announcement-fg border-b border-white/[0.06]"
      role="region"
      aria-label="Sale countdown"
    >
      <div className="inline-flex items-center gap-2.5">
        <span className="text-[11px] font-semibold tracking-[0.04em] uppercase text-announcement-fg">
          {t("saleStartsIn")}
        </span>
        <div
          className="inline-flex items-center gap-[5px]"
          dir="ltr"
          aria-live="off"
        >
          {parts.map((value, idx) => (
            <span
              key={idx}
              className="min-w-6 h-[22px] px-[5px] rounded-[4px] bg-announcement-tile-bg text-announcement-tile-fg text-[11px] font-bold leading-none inline-flex items-center justify-center tabular-nums"
            >
              {value}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
