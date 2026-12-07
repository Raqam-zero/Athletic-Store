"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { PHOTO_BLOCK_FRAMES, type PhotoBlockFrame } from "@/data/home";
import { ReturnArrow } from "@/components/ui/Icons";

interface PhotoBlockSectionProps {
  frames?: PhotoBlockFrame[];
}

export function PhotoBlockSection({
  frames = PHOTO_BLOCK_FRAMES,
}: PhotoBlockSectionProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % frames.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [frames.length]);

  const frame = frames[index] ?? frames[0];

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % frames.length);
  };

  return (
    <section
      className="home-section"
      aria-label="Made for the work showcase"
    >
      <div className="relative w-full h-[760px] max-[1023px]:h-[580px] max-[809px]:h-[480px] rounded-panel overflow-hidden bg-[#161616]">
        {frames.map((item, idx) => {
          const isCurrent = idx === index;
          return (
            <motion.div
              key={item.id}
              className="absolute inset-0"
              initial={false}
              animate={{
                opacity: isCurrent ? 1 : 0,
                scale: isCurrent ? 1 : 1.03,
              }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              style={{ zIndex: isCurrent ? 1 : 0 }}
              aria-hidden={!isCurrent}
            >
              <Image
                src={item.image}
                alt={item.alt}
                width={item.width}
                height={item.height}
                loading="lazy"
                sizes="(max-width: 809px) 96vw, 1392px"
                className="w-full h-full object-cover object-center chalk-rtl-flip"
              />
            </motion.div>
          );
        })}

        <div className="chalk-photo-scrim absolute inset-0 z-[2]" />

        <div className="absolute start-[52px] bottom-12 z-[4] flex flex-col items-start gap-6 max-w-[500px] max-[1023px]:start-7 max-[1023px]:bottom-8 max-[809px]:start-5 max-[809px]:bottom-6 max-[809px]:gap-4">
          <h2 className="type-hero text-white">{frame.headline}</h2>
          <Link href={frame.ctaHref} className="btn-pill-light">
            <span>{frame.ctaLabel}</span>
            <ReturnArrow />
          </Link>
        </div>

        <button
          type="button"
          className="absolute end-7 bottom-7 z-[5] py-2 px-3 rounded-[6px] bg-btn-light text-btn-light-fg text-[12px] font-semibold tabular-nums transition-transform duration-200 ease-[var(--ease-expo)] hover:scale-[1.04] max-[809px]:end-5 max-[809px]:bottom-6"
          onClick={handleNext}
          aria-label={`${frame.counter} — Next editorial frame`}
        >
          {frame.counter}
        </button>
      </div>
    </section>
  );
}
