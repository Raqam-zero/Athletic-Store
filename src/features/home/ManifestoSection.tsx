"use client";

import React from "react";
import { useTranslations } from "next-intl";

export function ManifestoSection() {
  const t = useTranslations("Home");

  return (
    <section
      className="w-full max-w-[var(--page-max-width)] mx-auto pt-[104px] pb-24 px-[var(--page-gutter)] flex justify-center max-[1023px]:pt-[76px] max-[1023px]:pb-[68px] max-[809px]:pt-14 max-[809px]:pb-12"
      aria-label="ATHLETIC philosophy"
    >
      <p className="type-statement max-w-[920px] text-center text-fg">
        {t("manifesto")}
      </p>
    </section>
  );
}
