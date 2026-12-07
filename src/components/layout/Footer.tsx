import React from "react";
import Link from "next/link";
import Image from "next/image";
import { InstagramIcon, TikTokIcon, YouTubeIcon } from "@/components/ui/Icons";
import styles from "./Footer.module.css";

const PAYMENTS = ["VISA", "MC", "AMEX", "PayPal", "Shop Pay", "Apple Pay"];

export function Footer() {
  return (
    <footer className={styles.footerOuter}>
      <div className={styles.footerCard}>
        <div className={styles.topGrid}>
          <div className={styles.brandCol}>
            <p className={styles.brandTitle}>FUEL. TRAIN. LIFT.</p>
            <p className={styles.brandSub}>One store for the whole session.</p>
          </div>

          <div>
            <p className={styles.colHeading}>SHOP</p>
            <ul className={styles.linkList}>
              <li>
                <Link href="/shop/fuel" className={styles.footerLink}>
                  Fuel
                </Link>
              </li>
              <li>
                <Link href="/shop/train" className={styles.footerLink}>
                  Train
                </Link>
              </li>
              <li>
                <Link href="/shop/lift" className={styles.footerLink}>
                  Lift
                </Link>
              </li>
              <li>
                <Link href="/shop/best-sellers" className={styles.footerLink}>
                  Best sellers
                </Link>
              </li>
              <li>
                <Link href="/shop/new-arrivals" className={styles.footerLink}>
                  New arrivals
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className={styles.colHeading}>HELP</p>
            <ul className={styles.linkList}>
              <li>
                <Link href="/about" className={styles.footerLink}>
                  About
                </Link>
              </li>
              <li>
                <Link href="/faq" className={styles.footerLink}>
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className={styles.footerLink}>
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/journal" className={styles.footerLink}>
                  Journal
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className={styles.colHeading}>FOLLOW</p>
            <ul className={styles.linkList}>
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className={styles.footerLink}
                >
                  <InstagramIcon />
                  <span>Instagram</span>
                </a>
              </li>
              <li>
                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noreferrer"
                  className={styles.footerLink}
                >
                  <TikTokIcon />
                  <span>TikTok</span>
                </a>
              </li>
              <li>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className={styles.footerLink}
                >
                  <YouTubeIcon />
                  <span>YouTube</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.middleBar}>
          <div className={styles.metaLeft}>
            <p className={styles.copyright}>© 2026 CHALK. All rights reserved.</p>
            <div className={styles.payments} aria-label="Accepted payment methods">
              {PAYMENTS.map((p) => (
                <span key={p} className={styles.paymentBadge}>
                  {p}
                </span>
              ))}
            </div>
          </div>

          <div className={styles.legalLinks}>
            <Link href="/legal#privacy">Privacy policy</Link>
            <Link href="/legal#shipping">Shipping policy</Link>
            <Link href="/legal#terms">Terms of service</Link>
          </div>
        </div>

        <div className={styles.wordmarkWrap}>
          <Image
            src="/images/brand/chalk-wordmark.png"
            alt="chalk."
            width={2582}
            height={722}
            sizes="(max-width: 809px) 92vw, 1320px"
            className={styles.wordmarkImg}
          />
        </div>
      </div>
    </footer>
  );
}
