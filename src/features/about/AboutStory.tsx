"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { PRODUCTS } from "@/data/products";
import { ReturnArrow } from "@/components/ui/Icons";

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

const ABOUT_PHOTOS = [
  {
    src: "/images/pages/about-01-track.jpg",
    alt: "Three friends talking on a running track",
    width: 1254,
    height: 1254,
  },
  {
    src: "/images/pages/about-02-garage.jpg",
    alt: "Athlete resting against the wall in a home gym",
    width: 1254,
    height: 1254,
  },
  {
    src: "/images/pages/about-03-shaker.jpg",
    alt: "Smiling athlete lifting a shaker in the gym",
    width: 1254,
    height: 1254,
  },
  {
    src: "/images/pages/about-04-runner.jpg",
    alt: "Runner lying on the track after a session",
    width: 1254,
    height: 1254,
  },
];

const STORY_BLOCK_CLASS =
  "min-h-[620px] py-[72px] first:pt-24 last:border-b-0 last:pb-12 border-b border-line flex flex-col justify-center items-start max-[1023px]:min-h-0 max-[1023px]:py-9 max-[1023px]:first:py-9";

const EYEBROW_CLASS =
  "text-[12px] font-semibold tracking-[0.04em] uppercase text-fg-muted mb-4";

const HEADING_CLASS =
  "text-[52px] font-semibold leading-[0.94] tracking-[-0.045em] uppercase mb-[22px] max-[1023px]:text-[36px]";

const BODY_CLASS =
  "text-[16px] leading-[1.55] text-fg-secondary mb-3.5 max-w-[500px]";

const MOBILE_PHOTO_CLASS =
  "block w-full rounded-card overflow-hidden aspect-square bg-panel-card mb-6";

interface AboutStoryProps {
  productCount?: number;
}

export function AboutStory({
  productCount = PRODUCTS.length,
}: AboutStoryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);
  const isCompact = useSyncExternalStore(
    subscribeCompact,
    getCompactSnapshot,
    getCompactServerSnapshot
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-chapter-index"));
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: 0.05,
      }
    );

    chapterRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="page-wrap">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <span className="breadcrumb-current">About</span>
      </nav>

      <div className="grid grid-cols-2 gap-16 items-start max-[1023px]:grid-cols-1 max-[1023px]:gap-0">
        {/* Desktop Sticky Crossfading Photo Column */}
        {!isCompact && (
          <div className="sticky top-[92px] max-[1023px]:hidden" aria-hidden="true">
            <div className="relative w-full aspect-[1/1.04] max-h-[calc(100vh-120px)] rounded-card overflow-hidden bg-panel-card">
              {ABOUT_PHOTOS.map((photo, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <motion.div
                    key={photo.src}
                    className="absolute inset-0"
                    initial={false}
                    animate={{
                      opacity: isCurrent ? 1 : 0,
                      scale: isCurrent ? 1 : 1.035,
                    }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                    style={{ zIndex: isCurrent ? 2 : 1 }}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      priority={idx === 0}
                      loading="eager"
                      sizes="46vw"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}

        {/* Right Scrolling Chapters Column */}
        <div className="flex flex-col">
          {/* 01 / Why */}
          <section
            ref={(el) => {
              chapterRefs.current[0] = el;
            }}
            data-chapter-index="0"
            className={STORY_BLOCK_CLASS}
          >
            {isCompact && (
              <div className={MOBILE_PHOTO_CLASS}>
                <Image
                  src={ABOUT_PHOTOS[0].src}
                  alt={ABOUT_PHOTOS[0].alt}
                  width={ABOUT_PHOTOS[0].width}
                  height={ABOUT_PHOTOS[0].height}
                  priority
                  loading="eager"
                  sizes="94vw"
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <p className={EYEBROW_CLASS}>01 / WHY</p>
            <h1 className={HEADING_CLASS}>
              BUILT FOR THOSE
              <br />
              <span className="text-fg-muted">WHO SHOW UP.</span>
            </h1>
            <p className={BODY_CLASS}>
              CHALK makes what a training session needs and nothing else: what
              you drink, what you wear and what you lift.
            </p>
          </section>

          {/* 02 / Who */}
          <section
            ref={(el) => {
              chapterRefs.current[1] = el;
            }}
            data-chapter-index="1"
            className={STORY_BLOCK_CLASS}
          >
            {isCompact && (
              <div className={MOBILE_PHOTO_CLASS}>
                <Image
                  src={ABOUT_PHOTOS[1].src}
                  alt={ABOUT_PHOTOS[1].alt}
                  width={ABOUT_PHOTOS[1].width}
                  height={ABOUT_PHOTOS[1].height}
                  loading="eager"
                  sizes="94vw"
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <p className={EYEBROW_CLASS}>02 / WHO</p>
            <h2 className={HEADING_CLASS}>
              STARTED IN A
              <br />
              <span className="text-fg-muted">GARAGE GYM.</span>
            </h2>
            <p className={BODY_CLASS}>
              I started CHALK in 2021 with one tub of protein and a shaker that
              didn’t leak. I was tired of neon labels I couldn’t read and kit
              that lasted one season.
            </p>
            <p className={BODY_CLASS}>
              Today it’s {productCount} products and still one rule: if it
              doesn’t help the session, we don’t make it.
            </p>
            <div className="mt-3.5">
              <p className="text-[15px] font-semibold text-fg">Sam Carter</p>
              <p className="text-[13px] text-fg-muted">Founder</p>
            </div>
          </section>

          {/* 03 / Numbers */}
          <section
            ref={(el) => {
              chapterRefs.current[2] = el;
            }}
            data-chapter-index="2"
            className={STORY_BLOCK_CLASS}
          >
            {isCompact && (
              <div className={MOBILE_PHOTO_CLASS}>
                <Image
                  src={ABOUT_PHOTOS[2].src}
                  alt={ABOUT_PHOTOS[2].alt}
                  width={ABOUT_PHOTOS[2].width}
                  height={ABOUT_PHOTOS[2].height}
                  loading="eager"
                  sizes="94vw"
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <p className={EYEBROW_CLASS}>03 / NUMBERS</p>
            <h2 className={HEADING_CLASS}>
              THE SHOP
              <br />
              <span className="text-fg-muted">IN FOUR NUMBERS.</span>
            </h2>
            <div className="w-full grid grid-cols-2 gap-x-7 gap-y-8 mt-5">
              <div className="pt-[18px] border-t border-line">
                <p className="text-[46px] font-semibold tracking-[-0.045em] leading-none mb-2">
                  {productCount}
                </p>
                <p className="text-[13px] text-fg-muted">
                  products across three lines
                </p>
              </div>
              <div className="pt-[18px] border-t border-line">
                <p className="text-[46px] font-semibold tracking-[-0.045em] leading-none mb-2">
                  100%
                </p>
                <p className="text-[13px] text-fg-muted">
                  batches third-party tested
                </p>
              </div>
              <div className="pt-[18px] border-t border-line">
                <p className="text-[46px] font-semibold tracking-[-0.045em] leading-none mb-2">
                  30 days
                </p>
                <p className="text-[13px] text-fg-muted">
                  taste guarantee on fuel
                </p>
              </div>
              <div className="pt-[18px] border-t border-line">
                <p className="text-[46px] font-semibold tracking-[-0.045em] leading-none mb-2">
                  24 h
                </p>
                <p className="text-[13px] text-fg-muted">
                  from order to dispatch
                </p>
              </div>
            </div>
          </section>

          {/* 04 / How */}
          <section
            ref={(el) => {
              chapterRefs.current[3] = el;
            }}
            data-chapter-index="3"
            className={STORY_BLOCK_CLASS}
          >
            {isCompact && (
              <div className={MOBILE_PHOTO_CLASS}>
                <Image
                  src={ABOUT_PHOTOS[3].src}
                  alt={ABOUT_PHOTOS[3].alt}
                  width={ABOUT_PHOTOS[3].width}
                  height={ABOUT_PHOTOS[3].height}
                  loading="eager"
                  sizes="94vw"
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <p className={EYEBROW_CLASS}>04 / HOW</p>
            <h2 className={HEADING_CLASS}>
              FEWER THINGS.
              <br />
              <span className="text-fg-muted">DONE PROPERLY.</span>
            </h2>

            <div className="w-full flex flex-col mt-5 mb-8">
              <div className="grid grid-cols-[156px_1fr] gap-5 py-[18px] border-t border-line items-start max-[1023px]:grid-cols-1 max-[1023px]:gap-1.5">
                <p className="text-[14px] font-semibold text-fg">
                  Short labels
                </p>
                <p className="text-[14px] leading-[1.5] text-fg-secondary">
                  If an ingredient doesn’t help the session, it isn’t in the
                  tub.
                </p>
              </div>
              <div className="grid grid-cols-[156px_1fr] gap-5 py-[18px] border-t border-line items-start max-[1023px]:grid-cols-1 max-[1023px]:gap-1.5">
                <p className="text-[14px] font-semibold text-fg">
                  Tested batches
                </p>
                <p className="text-[14px] leading-[1.5] text-fg-secondary">
                  Every batch goes to an independent lab before it ships.
                </p>
              </div>
              <div className="grid grid-cols-[156px_1fr] gap-5 py-[18px] border-t border-line items-start max-[1023px]:grid-cols-1 max-[1023px]:gap-1.5">
                <p className="text-[14px] font-semibold text-fg">
                  Built to last
                </p>
                <p className="text-[14px] leading-[1.5] text-fg-secondary">
                  Seams, zips and coatings are chosen for years of training, not
                  one season.
                </p>
              </div>
            </div>

            <Link href="/shop" className="btn-pill-dark">
              <span>SHOP ALL</span>
              <ReturnArrow />
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}
