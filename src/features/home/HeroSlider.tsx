"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { HERO_SLIDES, type HeroSlide } from "@/data/home";

const SLIDE_DURATION_MS = 5500;

const HERO_PILL_BTN_CLASS =
  "inline-flex items-center justify-center h-12 px-7 rounded-full bg-btn-light text-btn-light-fg text-[14px] font-semibold tracking-[-0.01em] whitespace-nowrap transition-[background-color,transform] duration-250 ease-[var(--ease-expo)] hover:bg-btn-light-hover hover:-translate-y-px max-[809px]:h-11 max-[809px]:px-[22px] max-[809px]:text-[13px]";

interface HeroSliderProps {
  slides?: HeroSlide[];
}

export function HeroSlider({ slides = HERO_SLIDES }: HeroSliderProps) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [active, slides.length]);

  const slide = slides[active] ?? slides[0];

  return (
    <section className="w-full m-0 p-0" aria-label="Featured collections">
      <div className="relative w-full h-[clamp(640px,calc(100svh-36px),900px)] max-[1023px]:h-[clamp(580px,calc(100svh-36px),780px)] max-[809px]:h-[clamp(540px,calc(100svh-36px),720px)] rounded-none overflow-hidden bg-[#161616]">
        {slides.map((item, idx) => {
          const isCurrent = idx === active;
          return (
            <motion.div
              key={item.id}
              className="absolute inset-0"
              initial={false}
              animate={{
                opacity: isCurrent ? 1 : 0,
                scale: isCurrent ? 1 : 1.04,
              }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              style={{ zIndex: isCurrent ? 1 : 0 }}
              aria-hidden={!isCurrent}
            >
              <Image
                src={item.image}
                alt={item.alt}
                width={item.width}
                height={item.height}
                priority={idx === 0}
                loading="eager"
                sizes="100vw"
                className="w-full h-full object-cover object-center"
              />
            </motion.div>
          );
        })}

        <div className="chalk-hero-scrim absolute inset-0 z-[2]" />

        <div className="relative z-[4] h-full pt-28 px-12 pb-14 flex flex-col justify-end items-start gap-4 max-w-[720px] max-[1023px]:pt-24 max-[1023px]:px-6 max-[1023px]:pb-16 max-[809px]:pt-[88px] max-[809px]:px-[18px] max-[809px]:pb-16 max-[809px]:gap-3.5">
          <motion.h1
            key={`headline-${slide.id}`}
            className="text-white text-[clamp(38px,4.3vw,60px)] font-semibold leading-[1.04] tracking-[-0.03em]"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            {slide.headline}
          </motion.h1>

          <motion.p
            key={`sub-${slide.id}`}
            className="text-white/[0.92] text-[clamp(16px,1.55vw,22px)] font-normal leading-[1.38] tracking-[-0.015em] max-w-[560px]"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.08,
              duration: 0.65,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {slide.subtitle}
          </motion.p>

          <motion.div
            key={`ctas-${slide.id}`}
            className="flex flex-wrap items-center gap-3 mt-2.5"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.16,
              duration: 0.65,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <Link href={slide.ctaHref} className={HERO_PILL_BTN_CLASS}>
              {slide.ctaLabel}
            </Link>
            <Link href={slide.secondaryCtaHref} className={HERO_PILL_BTN_CLASS}>
              {slide.secondaryCtaLabel}
            </Link>
          </motion.div>
        </div>

        <div
          className="absolute right-12 bottom-8 z-[5] flex items-center gap-2 max-[1023px]:right-6 max-[1023px]:bottom-6 max-[809px]:left-[18px] max-[809px]:right-[18px] max-[809px]:bottom-5"
          role="tablist"
          aria-label="Hero slides"
        >
          {slides.map((item, index) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={index === active}
              aria-label={`Show slide ${index + 1}`}
              className="w-14 h-4 flex items-center p-0 max-[809px]:flex-1 max-[809px]:w-auto"
              onClick={() => setActive(index)}
            >
              <span className="w-full h-[2px] rounded-[2px] bg-white/35 overflow-hidden">
                {index === active ? (
                  <motion.span
                    key={`progress-${active}`}
                    className="block h-full bg-white origin-left"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: SLIDE_DURATION_MS / 1000,
                      ease: "linear",
                    }}
                  />
                ) : (
                  <span
                    className="block h-full bg-white origin-left"
                    style={{
                      transform: index < active ? "scaleX(1)" : "scaleX(0)",
                      opacity: index < active ? 0.65 : 0,
                    }}
                  />
                )}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
