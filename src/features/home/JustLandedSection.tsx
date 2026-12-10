"use client";

import React, { useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { getProductBySlug } from "@/data/products";
import { ProductCard } from "@/components/ui/ProductCard";
import { ReturnArrow } from "@/components/ui/Icons";

const NEW_ARRIVAL_SLUGS = [
  "adidas-trefoil-fleece-tracksuit",
  "white-mesh-running-sneakers",
  "matte-white-shaker-bottle",
  "camo-sport-clogs",
  "cougar-active-skates-black-mint",
  "air-max-plus-3-navy",
];

function subscribeCompact(callback: () => void) {
  const mql = window.matchMedia("(max-width: 1023px)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getCompactSnapshot() {
  return window.matchMedia("(max-width: 1023px)").matches;
}

function getCompactServerSnapshot() {
  return false;
}

interface JustLandedDesktopStageProps {
  newArrivals: NonNullable<ReturnType<typeof getProductBySlug>>[];
  eyebrow: string;
  title: string;
  weekBadge: string;
}

function JustLandedDesktopStage({
  newArrivals,
  eyebrow,
  title,
  weekBadge,
}: JustLandedDesktopStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    mass: 0.5,
  });

  const bannerWidth = useTransform(
    smoothProgress,
    [0.08, 0.72],
    ["100%", "44%"]
  );
  const gridOpacity = useTransform(smoothProgress, [0.35, 0.8], [0, 1]);
  const gridX = useTransform(smoothProgress, [0.35, 0.8], [48, 0]);
  const headlineScale = useTransform(smoothProgress, [0.08, 0.72], [1, 0.72]);

  return (
    <div ref={stageRef} className="relative h-[155vh] max-[1023px]:hidden">
      <div className="sticky top-[84px] h-[720px] flex items-stretch overflow-hidden">
        <motion.div
          className="relative h-full rounded-card overflow-hidden bg-[#2c241d] shrink-0 z-[2]"
          style={{ width: bannerWidth }}
        >
          <Image
            src="/images/editorial/just-landed-padel.webp"
            alt="Athlete on a blue padel court wearing new arrivals athletic outerwear"
            width={1200}
            height={1200}
            loading="lazy"
            sizes="1392px"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="chalk-just-landed-scrim absolute inset-0 z-[1]" />
          <div className="absolute top-[18px] end-[18px] z-[3]">
            <span className="badge-white">{weekBadge}</span>
          </div>
          <div className="absolute left-7 right-7 bottom-6 z-[3] text-white flex flex-col gap-2">
            <span className="text-[12px] font-semibold tracking-[0.04em] uppercase text-white/80">
              {eyebrow}
            </span>
            <motion.h2
              className="text-[clamp(44px,6.2vw,96px)] font-semibold leading-[0.9] tracking-[-0.045em] uppercase whitespace-nowrap origin-bottom-left rtl:origin-bottom-right"
              style={{
                scale: headlineScale,
              }}
            >
              {title}
            </motion.h2>
          </div>
        </motion.div>

        <motion.div
          className="flex-1 min-w-0 ps-5 flex items-center"
          style={{ opacity: gridOpacity, x: gridX }}
        >
          <div className="w-full grid grid-cols-3 gap-4">
            {newArrivals.map((product) => (
              <ProductCard
                key={product.slug}
                product={product}
                badge="NEW"
              />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

interface JustLandedSectionProps {
  products?: NonNullable<ReturnType<typeof getProductBySlug>>[];
}

export function JustLandedSection({ products }: JustLandedSectionProps) {
  const t = useTranslations("Home");
  const isCompact = useSyncExternalStore(
    subscribeCompact,
    getCompactSnapshot,
    getCompactServerSnapshot
  );

  const newArrivals =
    products ??
    NEW_ARRIVAL_SLUGS.map((s) => getProductBySlug(s)).filter(
      (p): p is NonNullable<typeof p> => Boolean(p)
    );

  return (
    <section
      className="home-section relative"
      aria-label={t("justLandedTitle")}
    >
      {!isCompact ? (
        <JustLandedDesktopStage
          newArrivals={newArrivals}
          eyebrow={t("justLandedEyebrow")}
          title={t("justLandedTitle")}
          weekBadge={t("weekNewBadge")}
        />
      ) : (
        <div className="flex flex-col gap-5">
          <div className="relative w-full h-[460px] rounded-card overflow-hidden">
            <Image
              src="/images/editorial/just-landed-padel.webp"
              alt="Athlete on a blue padel court wearing new arrivals athletic outerwear"
              width={1200}
              height={1200}
              loading="lazy"
              sizes="94vw"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="chalk-just-landed-scrim absolute inset-0 z-[1]" />
            <div className="absolute top-[18px] end-[18px] z-[3]">
              <span className="badge-white">{t("weekNewBadge")}</span>
            </div>
            <div className="absolute left-7 right-7 bottom-6 z-[3] text-white flex flex-col gap-2">
              <span className="text-[12px] font-semibold tracking-[0.04em] uppercase text-white/80">
                {t("justLandedEyebrow")}
              </span>
              <h2 className="type-hero">{t("justLandedTitle")}</h2>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-[var(--grid-gap)]">
            {newArrivals.map((product) => (
              <ProductCard
                key={product.slug}
                product={product}
                badge="NEW"
              />
            ))}
          </div>
        </div>
      )}

      <div className="flex justify-center mt-8">
        <Link href="/shop/new-arrivals" className="btn-pill-dark">
          <span>{t("shopNewArrivals")}</span>
          <ReturnArrow />
        </Link>
      </div>
    </section>
  );
}
