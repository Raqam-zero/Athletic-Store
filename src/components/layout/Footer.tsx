import React from "react";
import Link from "next/link";
import Image from "next/image";
import { InstagramIcon, TikTokIcon, YouTubeIcon } from "@/components/ui/Icons";

const PAYMENTS = ["VISA", "MC", "AMEX", "PayPal", "Shop Pay", "Apple Pay"];

const FOOTER_LINK_CLASS =
  "inline-flex items-center gap-2 text-[15px] font-medium text-fg transition-opacity duration-200 hover:opacity-55";

const COL_HEADING_CLASS =
  "text-[11px] font-semibold tracking-[0.05em] uppercase text-fg-muted mb-4";

export function Footer() {
  return (
    <footer className="w-full max-w-[var(--page-max-width)] mx-auto mt-12 mb-6 px-[var(--page-gutter)]">
      <div className="bg-panel-pill rounded-panel pt-14 px-12 pb-7 overflow-hidden max-[1023px]:pt-10 max-[1023px]:px-7 max-[1023px]:pb-6 max-[809px]:pt-8 max-[809px]:px-5 max-[809px]:pb-5">
        <div className="grid grid-cols-[1.5fr_1fr_1fr_1fr] gap-10 pb-[52px] border-b border-line max-[1023px]:grid-cols-2 max-[1023px]:gap-8 max-[809px]:grid-cols-1 max-[809px]:gap-7 max-[809px]:pb-9">
          <div className="flex flex-col gap-2.5 max-[1023px]:col-span-full">
            <p className="text-[32px] font-semibold tracking-[-0.045em] leading-none uppercase text-fg max-[809px]:text-[26px]">
              FUEL. TRAIN. LIFT.
            </p>
            <p className="text-[13px] text-fg-muted">
              One store for the whole session.
            </p>
          </div>

          <div>
            <p className={COL_HEADING_CLASS}>SHOP</p>
            <ul className="list-none flex flex-col gap-[11px]">
              <li>
                <Link href="/shop/fuel" className={FOOTER_LINK_CLASS}>
                  Fuel
                </Link>
              </li>
              <li>
                <Link href="/shop/train" className={FOOTER_LINK_CLASS}>
                  Train
                </Link>
              </li>
              <li>
                <Link href="/shop/lift" className={FOOTER_LINK_CLASS}>
                  Lift
                </Link>
              </li>
              <li>
                <Link href="/shop/best-sellers" className={FOOTER_LINK_CLASS}>
                  Best sellers
                </Link>
              </li>
              <li>
                <Link href="/shop/new-arrivals" className={FOOTER_LINK_CLASS}>
                  New arrivals
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className={COL_HEADING_CLASS}>HELP</p>
            <ul className="list-none flex flex-col gap-[11px]">
              <li>
                <Link href="/about" className={FOOTER_LINK_CLASS}>
                  About
                </Link>
              </li>
              <li>
                <Link href="/faq" className={FOOTER_LINK_CLASS}>
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className={FOOTER_LINK_CLASS}>
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/journal" className={FOOTER_LINK_CLASS}>
                  Journal
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className={COL_HEADING_CLASS}>FOLLOW</p>
            <ul className="list-none flex flex-col gap-[11px]">
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className={FOOTER_LINK_CLASS}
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
                  className={FOOTER_LINK_CLASS}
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
                  className={FOOTER_LINK_CLASS}
                >
                  <YouTubeIcon />
                  <span>YouTube</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-start justify-between gap-5 pt-6 pb-9 max-[809px]:flex-col">
          <div className="flex flex-col gap-4">
            <p className="text-[12px] text-fg-muted">
              © 2026 CHALK. All rights reserved.
            </p>
            <div
              className="flex flex-wrap gap-1.5"
              aria-label="Accepted payment methods"
            >
              {PAYMENTS.map((p) => (
                <span
                  key={p}
                  className="inline-flex items-center justify-center py-[5px] px-[9px] rounded-[5px] bg-panel border border-line text-[11px] font-semibold text-fg tracking-[0.01em]"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-6 text-[12px] text-fg-muted max-[809px]:gap-4">
            <Link
              href="/legal#privacy"
              className="transition-colors duration-200 hover:text-fg"
            >
              Privacy policy
            </Link>
            <Link
              href="/legal#shipping"
              className="transition-colors duration-200 hover:text-fg"
            >
              Shipping policy
            </Link>
            <Link
              href="/legal#terms"
              className="transition-colors duration-200 hover:text-fg"
            >
              Terms of service
            </Link>
          </div>
        </div>

        <div className="w-full pt-2">
          <Image
            src="/images/brand/chalk-wordmark.png"
            alt="chalk."
            width={2582}
            height={722}
            sizes="(max-width: 809px) 92vw, 1320px"
            className="chalk-footer-wordmark-img w-full h-auto block transition-[filter] duration-250"
          />
        </div>
      </div>
    </footer>
  );
}
