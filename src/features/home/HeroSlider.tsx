"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLocale } from "next-intl";
import { HERO_SLIDES, type HeroSlide } from "@/data/home";
import { MaskedText } from "@/components/motion/MaskedText";
import { usePageTransition } from "@/components/motion/PageTransitionProvider";
import { useHorizontalSwipe } from "@/hooks/useCarouselDrag";

const SLIDE_DURATION_MS = 5500;

const HERO_PILL_BTN_CLASS =
  "inline-flex items-center justify-center h-12 px-7 rounded-full bg-btn-light text-btn-light-fg text-[14px] font-semibold tracking-[-0.01em] whitespace-nowrap transition-[background-color,transform] duration-250 ease-[var(--ease-expo)] hover:bg-btn-light-hover hover:-translate-y-px max-[809px]:h-11 max-[809px]:px-[22px] max-[809px]:text-[13px]";

interface HeroSliderProps {
  slides?: HeroSlide[];
}

export function HeroSlider({ slides = HERO_SLIDES }: HeroSliderProps) {
  const locale = useLocale();
  const { replayKey } = usePageTransition();
  const [active, setActive] = useState(0);
  const [hydrated, setHydrated] = useState(false);
  const timerRef = useRef<number | null>(null);

  const { isDragging, swipeHandlers } = useHorizontalSwipe({
    onPrev: () => setActive((prev) => (prev - 1 + slides.length) % slides.length),
    onNext: () => setActive((prev) => (prev + 1) % slides.length),
  });

  useEffect(() => {
    const startTimer = window.setTimeout(() => {
      setHydrated(true);
    }, 3800);
    return () => window.clearTimeout(startTimer);
  }, []);

  useEffect(() => {
    timerRef.current = window.setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, SLIDE_DURATION_MS);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [active, slides.length]);

  const slide = slides[active] ?? slides[0];
  const textReplayKey = `${slide.id}-${locale}-${replayKey}`;

  return (
    <section className="w-full m-0 p-0" aria-label="Featured collections">
      <div
        {...swipeHandlers}
        className={`relative w-full h-[clamp(640px,calc(100svh-36px),900px)] max-[1023px]:h-[clamp(580px,calc(100svh-36px),780px)] max-[809px]:h-[clamp(540px,calc(100svh-36px),720px)] rounded-none overflow-hidden bg-[#161616] ${
          isDragging ? "cursor-grabbing select-none [&_a]:pointer-events-none" : "cursor-grab"
        }`}
      >
        {slides.map((item, idx) => {
          const isCurrent = idx === active;
          // Render slide 0 immediately for instant LCP; mount secondary slides after hydration
          if (idx > 0 && !hydrated && !isCurrent) return null;
          return (
            <div
              key={item.id}
              className="absolute inset-0 transition-[opacity,transform] duration-[850ms] ease-[var(--ease-expo)]"
              style={{
                opacity: isCurrent ? 1 : 0,
                transform: isCurrent ? "scale(1)" : "scale(1.04)",
                zIndex: isCurrent ? 1 : 0,
              }}
              aria-hidden={!isCurrent}
            >
              <Image
                src={item.image}
                alt={item.alt}
                width={item.width}
                height={item.height}
                priority={idx === 0}
                fetchPriority={idx === 0 ? "high" : "low"}
                loading={idx === 0 ? "eager" : "lazy"}
                sizes="100vw"
                className="w-full h-full object-cover object-center chalk-rtl-flip"
              />
            </div>
          );
        })}

        <div className="chalk-hero-scrim absolute inset-0 z-[2]" />

        <div
          data-no-text-anim
          className="relative z-[4] h-full pt-28 px-12 pb-14 flex flex-col justify-end items-start gap-4 max-w-[720px] max-[1023px]:pt-24 max-[1023px]:px-6 max-[1023px]:pb-16 max-[809px]:pt-[88px] max-[809px]:px-[18px] max-[809px]:pb-16 max-[809px]:gap-3.5"
        >
          <h1 className="text-white text-[clamp(38px,4.3vw,60px)] font-semibold leading-[1.04] tracking-[-0.03em]">
            <MaskedText
              text={slide.headline}
              direction="down"
              replayKey={textReplayKey}
              skipInitial={replayKey === 0}
            />
          </h1>

          <p className="text-white/[0.92] text-[clamp(16px,1.55vw,22px)] font-normal leading-[1.38] tracking-[-0.015em] max-w-[560px]">
            <MaskedText
              text={slide.subtitle}
              direction="up"
              replayKey={textReplayKey}
              skipInitial={replayKey === 0}
              delayMs={90}
            />
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-2.5">
            <Link href={slide.ctaHref} className={HERO_PILL_BTN_CLASS}>
              {slide.ctaLabel}
            </Link>
            <Link href={slide.secondaryCtaHref} className={HERO_PILL_BTN_CLASS}>
              {slide.secondaryCtaLabel}
            </Link>
          </div>
        </div>

        <div
          className="absolute end-12 bottom-8 z-[5] flex items-center gap-2 max-[1023px]:end-6 max-[1023px]:bottom-6 max-[809px]:inset-x-[18px] max-[809px]:bottom-5"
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
                <span
                  className="block h-full bg-white origin-left rtl:origin-right transition-[transform,opacity] duration-500 ease-out"
                  style={{
                    transform: index <= active ? "scaleX(1)" : "scaleX(0)",
                    opacity: index === active ? 1 : index < active ? 0.65 : 0,
                  }}
                />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
