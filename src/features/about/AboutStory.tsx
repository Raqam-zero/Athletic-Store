"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";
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
    src: "/images/pages/about-01-track.webp",
    alt: "Three friends talking on a running track",
    width: 1254,
    height: 1254,
  },
  {
    src: "/images/pages/about-02-garage.webp",
    alt: "Athlete resting against the wall in a home gym",
    width: 1254,
    height: 1254,
  },
  {
    src: "/images/pages/about-03-shaker.webp",
    alt: "Smiling athlete lifting a shaker in the gym",
    width: 1254,
    height: 1254,
  },
  {
    src: "/images/pages/about-04-runner.webp",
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
  const t = useTranslations("About");
  const tNav = useTranslations("Nav");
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
        <Link href="/">{tNav("home")}</Link>
        <span>/</span>
        <span className="breadcrumb-current">{t("breadcrumb")}</span>
      </nav>

      <div className="grid grid-cols-2 gap-16 items-start max-[1023px]:grid-cols-1 max-[1023px]:gap-0">
        {/* Desktop Sticky Crossfading Photo Column */}
        {!isCompact && (
          <div className="sticky top-[92px] max-[1023px]:hidden" aria-hidden="true">
            <div className="relative w-full aspect-[1/1.04] max-h-[calc(100vh-120px)] rounded-card overflow-hidden bg-panel-card">
              {ABOUT_PHOTOS.map((photo, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <div
                    key={photo.src}
                    className="absolute inset-0 transition-[opacity,transform] duration-[650ms] ease-[var(--ease-expo)]"
                    style={{
                      opacity: isCurrent ? 1 : 0,
                      transform: isCurrent ? "scale(1)" : "scale(1.035)",
                      zIndex: isCurrent ? 2 : 1,
                    }}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      priority={idx === 0}
                      fetchPriority={idx === 0 ? "high" : "low"}
                      loading={idx === 0 ? "eager" : "lazy"}
                      sizes="46vw"
                      className="w-full h-full object-cover"
                    />
                  </div>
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

            <p className={EYEBROW_CLASS}>{t("ch1Eyebrow")}</p>
            <h1 className={HEADING_CLASS}>
              {t("ch1Title1")}
              <br />
              <span className="text-fg-muted">{t("ch1Title2")}</span>
            </h1>
            <p className={BODY_CLASS}>{t("ch1Body")}</p>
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

            <p className={EYEBROW_CLASS}>{t("ch2Eyebrow")}</p>
            <h2 className={HEADING_CLASS}>
              {t("ch2Title1")}
              <br />
              <span className="text-fg-muted">{t("ch2Title2")}</span>
            </h2>
            <p className={BODY_CLASS}>{t("ch2Body1")}</p>
            <p className={BODY_CLASS}>{t("ch2Body2", { count: productCount })}</p>
            <div className="mt-3.5">
              <p className="text-[15px] font-semibold text-fg">
                {t("founderName")}
              </p>
              <p className="text-[13px] text-fg-muted">{t("founderRole")}</p>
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

            <p className={EYEBROW_CLASS}>{t("ch3Eyebrow")}</p>
            <h2 className={HEADING_CLASS}>
              {t("ch3Title1")}
              <br />
              <span className="text-fg-muted">{t("ch3Title2")}</span>
            </h2>
            <div className="w-full grid grid-cols-2 gap-x-7 gap-y-8 mt-5">
              <div className="pt-[18px] border-t border-line">
                <p className="text-[46px] font-semibold tracking-[-0.045em] leading-none mb-2">
                  {productCount}
                </p>
                <p className="text-[13px] text-fg-muted">{t("stat1Label")}</p>
              </div>
              <div className="pt-[18px] border-t border-line">
                <p className="text-[46px] font-semibold tracking-[-0.045em] leading-none mb-2">
                  100%
                </p>
                <p className="text-[13px] text-fg-muted">{t("stat2Label")}</p>
              </div>
              <div className="pt-[18px] border-t border-line">
                <p className="text-[46px] font-semibold tracking-[-0.045em] leading-none mb-2">
                  {t("stat3Value")}
                </p>
                <p className="text-[13px] text-fg-muted">{t("stat3Label")}</p>
              </div>
              <div className="pt-[18px] border-t border-line">
                <p className="text-[46px] font-semibold tracking-[-0.045em] leading-none mb-2">
                  {t("stat4Value")}
                </p>
                <p className="text-[13px] text-fg-muted">{t("stat4Label")}</p>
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

            <p className={EYEBROW_CLASS}>{t("ch4Eyebrow")}</p>
            <h2 className={HEADING_CLASS}>
              {t("ch4Title1")}
              <br />
              <span className="text-fg-muted">{t("ch4Title2")}</span>
            </h2>

            <div className="w-full flex flex-col mt-5 mb-8">
              <div className="grid grid-cols-[156px_1fr] gap-5 py-[18px] border-t border-line items-start max-[1023px]:grid-cols-1 max-[1023px]:gap-1.5">
                <p className="text-[14px] font-semibold text-fg">
                  {t("p1Title")}
                </p>
                <p className="text-[14px] leading-[1.5] text-fg-secondary">
                  {t("p1Desc")}
                </p>
              </div>
              <div className="grid grid-cols-[156px_1fr] gap-5 py-[18px] border-t border-line items-start max-[1023px]:grid-cols-1 max-[1023px]:gap-1.5">
                <p className="text-[14px] font-semibold text-fg">
                  {t("p2Title")}
                </p>
                <p className="text-[14px] leading-[1.5] text-fg-secondary">
                  {t("p2Desc")}
                </p>
              </div>
              <div className="grid grid-cols-[156px_1fr] gap-5 py-[18px] border-t border-line items-start max-[1023px]:grid-cols-1 max-[1023px]:gap-1.5">
                <p className="text-[14px] font-semibold text-fg">
                  {t("p3Title")}
                </p>
                <p className="text-[14px] leading-[1.5] text-fg-secondary">
                  {t("p3Desc")}
                </p>
              </div>
            </div>

            <Link href="/shop" className="btn-pill-dark">
              <span>{t("shopAll")}</span>
              <ReturnArrow />
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}
