"use client";

import React, { useEffect, useState } from "react";
import styles from "./AnnouncementBar.module.css";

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
  const [remaining, setRemaining] = useState(INITIAL_SECONDS);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemaining((prev) => (prev > 0 ? prev - 1 : INITIAL_SECONDS));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const parts = formatParts(remaining);

  return (
    <div className={styles.bar} role="region" aria-label="Sale countdown">
      <div className={styles.inner}>
        <span className={styles.label}>SALE STARTS IN</span>
        <div className={styles.tiles} aria-live="off">
          {parts.map((value, idx) => (
            <span key={idx} className={styles.tile}>
              {value}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
