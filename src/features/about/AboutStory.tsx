"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { PRODUCTS } from "@/data/products";
import { ReturnArrow } from "@/components/ui/Icons";
import styles from "./AboutStory.module.css";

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

export function AboutStory() {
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

      <div className={styles.aboutStickyLayout}>
        {/* Desktop Sticky Crossfading Photo Column */}
        {!isCompact && (
          <div className={styles.aboutStickyPhotoCol} aria-hidden="true">
            <div className={styles.aboutStickyPhotoFrame}>
              {ABOUT_PHOTOS.map((photo, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <motion.div
                    key={photo.src}
                    className={styles.aboutPhotoLayer}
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
                      className={styles.aboutImg}
                    />
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}

        {/* Right Scrolling Chapters Column */}
        <div className={styles.aboutChaptersCol}>
          {/* 01 / Why */}
          <section
            ref={(el) => {
              chapterRefs.current[0] = el;
            }}
            data-chapter-index="0"
            className={styles.aboutStoryBlock}
          >
            {isCompact && (
              <div className={styles.aboutMobilePhoto} style={{ display: "block" }}>
                <Image
                  src={ABOUT_PHOTOS[0].src}
                  alt={ABOUT_PHOTOS[0].alt}
                  width={ABOUT_PHOTOS[0].width}
                  height={ABOUT_PHOTOS[0].height}
                  priority
                  loading="eager"
                  sizes="94vw"
                  className={styles.aboutImg}
                />
              </div>
            )}

            <p className={styles.aboutEyebrow}>01 / WHY</p>
            <h1 className={styles.aboutHeading}>
              BUILT FOR THOSE
              <br />
              <span className={styles.aboutHeadingMuted}>WHO SHOW UP.</span>
            </h1>
            <p className={styles.aboutBody}>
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
            className={styles.aboutStoryBlock}
          >
            {isCompact && (
              <div className={styles.aboutMobilePhoto} style={{ display: "block" }}>
                <Image
                  src={ABOUT_PHOTOS[1].src}
                  alt={ABOUT_PHOTOS[1].alt}
                  width={ABOUT_PHOTOS[1].width}
                  height={ABOUT_PHOTOS[1].height}
                  loading="eager"
                  sizes="94vw"
                  className={styles.aboutImg}
                />
              </div>
            )}

            <p className={styles.aboutEyebrow}>02 / WHO</p>
            <h2 className={styles.aboutHeading}>
              STARTED IN A
              <br />
              <span className={styles.aboutHeadingMuted}>GARAGE GYM.</span>
            </h2>
            <p className={styles.aboutBody}>
              I started CHALK in 2021 with one tub of protein and a shaker that
              didn’t leak. I was tired of neon labels I couldn’t read and kit
              that lasted one season.
            </p>
            <p className={styles.aboutBody}>
              Today it’s {PRODUCTS.length} products and still one rule: if it
              doesn’t help the session, we don’t make it.
            </p>
            <div className={styles.aboutFounder}>
              <p className={styles.aboutFounderName}>Sam Carter</p>
              <p className={styles.aboutFounderRole}>Founder</p>
            </div>
          </section>

          {/* 03 / Numbers */}
          <section
            ref={(el) => {
              chapterRefs.current[2] = el;
            }}
            data-chapter-index="2"
            className={styles.aboutStoryBlock}
          >
            {isCompact && (
              <div className={styles.aboutMobilePhoto} style={{ display: "block" }}>
                <Image
                  src={ABOUT_PHOTOS[2].src}
                  alt={ABOUT_PHOTOS[2].alt}
                  width={ABOUT_PHOTOS[2].width}
                  height={ABOUT_PHOTOS[2].height}
                  loading="eager"
                  sizes="94vw"
                  className={styles.aboutImg}
                />
              </div>
            )}

            <p className={styles.aboutEyebrow}>03 / NUMBERS</p>
            <h2 className={styles.aboutHeading}>
              THE SHOP
              <br />
              <span className={styles.aboutHeadingMuted}>IN FOUR NUMBERS.</span>
            </h2>
            <div className={styles.aboutNumbersGrid}>
              <div className={styles.aboutNumberItem}>
                <p className={styles.aboutNumberVal}>{PRODUCTS.length}</p>
                <p className={styles.aboutNumberLabel}>
                  products across three lines
                </p>
              </div>
              <div className={styles.aboutNumberItem}>
                <p className={styles.aboutNumberVal}>100%</p>
                <p className={styles.aboutNumberLabel}>
                  batches third-party tested
                </p>
              </div>
              <div className={styles.aboutNumberItem}>
                <p className={styles.aboutNumberVal}>30 days</p>
                <p className={styles.aboutNumberLabel}>
                  taste guarantee on fuel
                </p>
              </div>
              <div className={styles.aboutNumberItem}>
                <p className={styles.aboutNumberVal}>24 h</p>
                <p className={styles.aboutNumberLabel}>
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
            className={styles.aboutStoryBlock}
          >
            {isCompact && (
              <div className={styles.aboutMobilePhoto} style={{ display: "block" }}>
                <Image
                  src={ABOUT_PHOTOS[3].src}
                  alt={ABOUT_PHOTOS[3].alt}
                  width={ABOUT_PHOTOS[3].width}
                  height={ABOUT_PHOTOS[3].height}
                  loading="eager"
                  sizes="94vw"
                  className={styles.aboutImg}
                />
              </div>
            )}

            <p className={styles.aboutEyebrow}>04 / HOW</p>
            <h2 className={styles.aboutHeading}>
              FEWER THINGS.
              <br />
              <span className={styles.aboutHeadingMuted}>DONE PROPERLY.</span>
            </h2>

            <div className={styles.aboutPillars}>
              <div className={styles.aboutPillarRow}>
                <p className={styles.aboutPillarTitle}>Short labels</p>
                <p className={styles.aboutPillarDesc}>
                  If an ingredient doesn’t help the session, it isn’t in the
                  tub.
                </p>
              </div>
              <div className={styles.aboutPillarRow}>
                <p className={styles.aboutPillarTitle}>Tested batches</p>
                <p className={styles.aboutPillarDesc}>
                  Every batch goes to an independent lab before it ships.
                </p>
              </div>
              <div className={styles.aboutPillarRow}>
                <p className={styles.aboutPillarTitle}>Built to last</p>
                <p className={styles.aboutPillarDesc}>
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
