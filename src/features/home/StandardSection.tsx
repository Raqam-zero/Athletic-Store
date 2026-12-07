"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import { STANDARD_CARDS, type StandardCardData } from "@/data/home";
import { PlusIcon } from "@/components/ui/Icons";

interface StandardSectionProps {
  cards?: StandardCardData[];
}

export function StandardSection({
  cards = STANDARD_CARDS,
}: StandardSectionProps) {
  const t = useTranslations("Home");
  const [openIndex, setOpenIndex] = useState<string | null>(null);

  const toggle = (idx: string) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="home-section" aria-labelledby="standard-heading">
      <motion.h2
        id="standard-heading"
        className="type-section-h2 max-w-[520px] mb-7"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      >
        {t("oneStandardLine1")}
        <br />
        {t("oneStandardLine2")}
      </motion.h2>

      <div className="grid grid-cols-4 gap-[var(--grid-gap)] max-[1023px]:grid-cols-2 max-[809px]:grid-cols-1">
        {cards.map((card, i) => {
          const isOpen = openIndex === card.index;
          return (
            <motion.button
              key={card.index}
              type="button"
              className="group relative w-full aspect-[332/600] max-[1023px]:aspect-[4/5] rounded-card overflow-hidden bg-[#151515] text-start pt-[18px] px-5 pb-6 flex flex-col justify-between cursor-pointer"
              onClick={() => toggle(card.index)}
              aria-expanded={isOpen}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                delay: i * 0.08,
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <Image
                src={card.image}
                alt={card.alt}
                width={card.width}
                height={card.height}
                sizes="(max-width: 809px) 94vw, (max-width: 1023px) 47vw, 24vw"
                className="absolute inset-0 w-full h-full object-cover chalk-rtl-flip transition-transform duration-800 ease-[var(--ease-expo)] group-hover:scale-[1.04]"
              />
              <div className="chalk-standard-scrim absolute inset-0 z-[1]" />

              <div className="relative z-[4] flex items-center justify-between w-full">
                <span className="text-[12px] font-semibold text-white tracking-[0.02em]">
                  {card.index}
                </span>
                <span
                  className={`w-7 h-7 rounded-[6px] bg-btn-light text-btn-light-fg inline-flex items-center justify-center transition-transform duration-350 ease-[var(--ease-expo)] ${
                    isOpen ? "rotate-45" : ""
                  }`}
                  aria-hidden="true"
                >
                  <PlusIcon size={13} />
                </span>
              </div>

              <div className="relative z-[2] flex flex-col gap-3 text-white">
                <span className="type-metric">{card.metric}</span>
                <span className="text-[14px] leading-[1.35] text-white/80 max-w-[220px]">
                  {card.caption}
                </span>
              </div>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    className="absolute inset-0 z-[3] bg-[rgba(14,14,14,0.88)] backdrop-blur-[8px] pt-16 px-[22px] pb-6 flex flex-col justify-end gap-3.5 text-white"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{
                      type: "spring",
                      stiffness: 200,
                      damping: 34,
                      mass: 1,
                    }}
                  >
                    <span className="self-start py-1.5 px-2.5 rounded-[6px] bg-white/[0.14] text-[11px] font-semibold tracking-[0.03em] uppercase text-white">
                      {card.openTag}
                    </span>
                    <span className="text-[24px] font-semibold tracking-[-0.03em] leading-[1.1]">
                      {card.openTitle}
                    </span>
                    <p className="text-[14px] leading-[1.5] text-white/80">
                      {card.openDescription}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
