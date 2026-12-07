import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PRODUCTS } from "@/data/products";
import { ReturnArrow } from "@/components/Icons";
import styles from "@/components/Pages.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "CHALK makes what a training session needs and nothing else: what you drink, what you wear and what you lift.",
};

export default function AboutPage() {
  return (
    <div className={styles.pageWrap}>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <span className="breadcrumb-current">About</span>
      </nav>

      {/* 01 / Why */}
      <section className={styles.aboutChapter}>
        <div className={styles.aboutPhotoCol}>
          <Image
            src="/images/pages/about-01-track.jpg"
            alt="Three friends talking on a running track"
            width={1254}
            height={1254}
            priority
            sizes="(max-width: 1023px) 94vw, 48vw"
            className={styles.aboutImg}
          />
        </div>
        <div>
          <p className={styles.aboutEyebrow}>01 / WHY</p>
          <h1 className={styles.aboutHeading}>
            BUILT FOR THOSE
            <br />
            <span className={styles.aboutHeadingMuted}>WHO SHOW UP.</span>
          </h1>
          <p className={styles.aboutBody}>
            CHALK makes what a training session needs and nothing else: what you
            drink, what you wear and what you lift.
          </p>
        </div>
      </section>

      {/* 02 / Who */}
      <section className={`${styles.aboutChapter} ${styles.aboutChapterReverse}`}>
        <div className={styles.aboutPhotoCol}>
          <Image
            src="/images/pages/about-02-garage.jpg"
            alt="Athlete resting against the wall in a home gym"
            width={1254}
            height={1254}
            sizes="(max-width: 1023px) 94vw, 48vw"
            className={styles.aboutImg}
          />
        </div>
        <div>
          <p className={styles.aboutEyebrow}>02 / WHO</p>
          <h2 className={styles.aboutHeading}>
            STARTED IN A
            <br />
            <span className={styles.aboutHeadingMuted}>GARAGE GYM.</span>
          </h2>
          <p className={styles.aboutBody}>
            I started CHALK in 2021 with one tub of protein and a shaker that
            didn’t leak. I was tired of neon labels I couldn’t read and kit that
            lasted one season.
          </p>
          <p className={styles.aboutBody}>
            Today it’s {PRODUCTS.length} essentials and still one rule: if it
            doesn’t help the session, we don’t make it.
          </p>
          <p style={{ marginTop: 20, fontWeight: 600 }}>Sam Carter</p>
          <p style={{ fontSize: 13, color: "var(--color-ink-muted)" }}>
            Founder
          </p>
        </div>
      </section>

      {/* 03 / Numbers */}
      <section className={styles.aboutChapter}>
        <div className={styles.aboutPhotoCol}>
          <Image
            src="/images/pages/about-03-shaker.jpg"
            alt="Smiling athlete lifting a shaker in the gym"
            width={1254}
            height={1254}
            sizes="(max-width: 1023px) 94vw, 48vw"
            className={styles.aboutImg}
          />
        </div>
        <div>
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
              <p className={styles.aboutNumberLabel}>taste guarantee on fuel</p>
            </div>
            <div className={styles.aboutNumberItem}>
              <p className={styles.aboutNumberVal}>24 h</p>
              <p className={styles.aboutNumberLabel}>from order to dispatch</p>
            </div>
          </div>
        </div>
      </section>

      {/* 04 / How */}
      <section className={`${styles.aboutChapter} ${styles.aboutChapterReverse}`}>
        <div className={styles.aboutPhotoCol}>
          <Image
            src="/images/pages/about-04-runner.jpg"
            alt="Runner lying on the track after a session"
            width={1254}
            height={1254}
            sizes="(max-width: 1023px) 94vw, 48vw"
            className={styles.aboutImg}
          />
        </div>
        <div>
          <p className={styles.aboutEyebrow}>04 / HOW</p>
          <h2 className={styles.aboutHeading}>
            FEWER THINGS.
            <br />
            <span className={styles.aboutHeadingMuted}>DONE PROPERLY.</span>
          </h2>

          <div className={styles.aboutPillars}>
            <div className={styles.aboutPillar}>
              <p className={styles.aboutPillarTitle}>Short labels</p>
              <p className={styles.aboutBody}>
                If an ingredient doesn’t help the session, it isn’t in the tub.
              </p>
            </div>
            <div className={styles.aboutPillar}>
              <p className={styles.aboutPillarTitle}>Tested batches</p>
              <p className={styles.aboutBody}>
                Every batch goes to an independent lab before it ships.
              </p>
            </div>
            <div className={styles.aboutPillar}>
              <p className={styles.aboutPillarTitle}>Built to last</p>
              <p className={styles.aboutBody}>
                Seams, zips and coatings are chosen for years of training, not
                one season.
              </p>
            </div>
          </div>

          <Link href="/shop" className="btn-pill-dark">
            <span>SHOP ALL</span>
            <ReturnArrow />
          </Link>
        </div>
      </section>
    </div>
  );
}
