import React from "react";

interface BrandLogoProps {
  variant?: "wordmark" | "mark";
  className?: string;
}

const VARIANT_CONFIG = {
  wordmark: {
    src: "/images/brand/athletic-wordmark-white.png",
    aspectRatio: "471 / 99",
  },
  mark: {
    src: "/images/brand/athletic-mark-white.png",
    aspectRatio: "566 / 380",
  },
} as const;

/**
 * Renders the Athletic® brand wordmark or A® mark as a crisp CSS alpha mask
 * tinted with `currentColor`, so it adapts cleanly across light mode, dark mode,
 * hero overlays, and the BrandIntroPreloader flight handoff.
 */
export function BrandLogo({
  variant = "wordmark",
  className = "",
}: BrandLogoProps) {
  const { src, aspectRatio } = VARIANT_CONFIG[variant];
  const maskUrl = `url("${src}")`;

  return (
    <span
      aria-hidden="true"
      className={`inline-block bg-current select-none shrink-0 ${className}`}
      style={{
        aspectRatio,
        maskImage: maskUrl,
        WebkitMaskImage: maskUrl,
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
        maskPosition: "center",
        WebkitMaskPosition: "center",
        maskSize: "contain",
        WebkitMaskSize: "contain",
      }}
    />
  );
}
