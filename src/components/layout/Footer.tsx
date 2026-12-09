import React from "react";
import Link from "next/link";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { FacebookIcon, MapPinIcon, PhoneIcon } from "@/components/ui/Icons";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { LanguageSelect } from "./LanguageSelect";

const PAYMENTS = [
  {
    id: "vodafone-cash",
    labelKey: "paymentVodafoneCash",
    icon: "/images/payments/vodafone-cash.svg",
  },
  {
    id: "instapay",
    labelKey: "paymentInstapay",
    icon: "/images/payments/instapay.svg",
  },
  {
    id: "bank-card",
    labelKey: "paymentBankCard",
    icon: "/images/payments/bank-card.svg",
  },
] as const;

const FOOTER_LINK_CLASS =
  "inline-flex items-center gap-2 text-[15px] font-medium text-fg transition-opacity duration-200 hover:opacity-55";

const COL_HEADING_CLASS =
  "text-[11px] font-semibold tracking-[0.05em] uppercase text-fg-muted mb-4";

export async function Footer() {
  const t = await getTranslations("Footer");

  return (
    <footer className="w-full max-w-[var(--page-max-width)] mx-auto mt-12 mb-6 px-[var(--page-gutter)]">
      <div className="bg-panel-pill rounded-panel pt-14 px-12 pb-7 overflow-visible max-[1023px]:pt-10 max-[1023px]:px-7 max-[1023px]:pb-6 max-[809px]:pt-8 max-[809px]:px-5 max-[809px]:pb-5">
        <div className="grid grid-cols-[1.5fr_1fr_1fr_1fr] gap-10 pb-[52px] border-b border-line max-[1023px]:grid-cols-2 max-[1023px]:gap-8 max-[809px]:grid-cols-1 max-[809px]:gap-7 max-[809px]:pb-9">
          <div className="flex flex-col gap-3 max-[1023px]:col-span-full">
            <Link
              href="/"
              dir="ltr"
              className="self-start inline-flex items-center transition-opacity duration-200 hover:opacity-80"
              aria-label="Athletic Store EG Home"
            >
              <BrandLogo
                variant="mark"
                className="h-[36px] max-[809px]:h-[30px] text-[#171B40] dark:text-[#C0F20A]"
              />
            </Link>
            <p className="text-[13px] text-fg-muted">{t("brandSub")}</p>

            <div className="mt-1 flex flex-col gap-1.5 text-[12px] text-fg-secondary">
              <p className="inline-flex items-center gap-1.5 font-semibold text-fg">
                <MapPinIcon size={14} />
                <span>{t("branchesHeading")}</span>
              </p>
              <p className="text-fg-muted">• {t("branch1")}</p>
              <p className="text-fg-muted">• {t("branch2")}</p>
              <p className="mt-1 text-[12px] font-medium text-fg">
                {t("deliveryBadge")}
              </p>
            </div>
          </div>

          <div>
            <p className={COL_HEADING_CLASS}>{t("shopHeading")}</p>
            <ul className="list-none flex flex-col gap-[11px]">
              <li>
                <Link href="/shop/fuel" className={FOOTER_LINK_CLASS}>
                  {t("fuel")}
                </Link>
              </li>
              <li>
                <Link href="/shop/train" className={FOOTER_LINK_CLASS}>
                  {t("train")}
                </Link>
              </li>
              <li>
                <Link href="/shop/lift" className={FOOTER_LINK_CLASS}>
                  {t("lift")}
                </Link>
              </li>
              <li>
                <Link href="/shop/tracksuits" className={FOOTER_LINK_CLASS}>
                  {t("tracksuits")}
                </Link>
              </li>
              <li>
                <Link href="/shop/jackets" className={FOOTER_LINK_CLASS}>
                  {t("jackets")}
                </Link>
              </li>
              <li>
                <Link href="/shop/jerseys" className={FOOTER_LINK_CLASS}>
                  {t("jerseys")}
                </Link>
              </li>
              <li>
                <Link href="/shop/bags" className={FOOTER_LINK_CLASS}>
                  {t("bags")}
                </Link>
              </li>
              <li>
                <Link href="/shop/fleece" className={FOOTER_LINK_CLASS}>
                  {t("fleece")}
                </Link>
              </li>
              <li>
                <Link href="/shop/pants" className={FOOTER_LINK_CLASS}>
                  {t("pants")}
                </Link>
              </li>
              <li>
                <Link href="/shop/sneakers" className={FOOTER_LINK_CLASS}>
                  {t("sneakers")}
                </Link>
              </li>
              <li>
                <Link href="/shop/best-sellers" className={FOOTER_LINK_CLASS}>
                  {t("bestSellers")}
                </Link>
              </li>
              <li>
                <Link href="/shop/new-arrivals" className={FOOTER_LINK_CLASS}>
                  {t("newArrivals")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className={COL_HEADING_CLASS}>{t("helpHeading")}</p>
            <ul className="list-none flex flex-col gap-[11px]">
              <li>
                <Link href="/about" className={FOOTER_LINK_CLASS}>
                  {t("about")}
                </Link>
              </li>
              <li>
                <Link href="/faq" className={FOOTER_LINK_CLASS}>
                  {t("faq")}
                </Link>
              </li>
              <li>
                <Link href="/contact" className={FOOTER_LINK_CLASS}>
                  {t("contact")}
                </Link>
              </li>
              <li>
                <Link href="/journal" className={FOOTER_LINK_CLASS}>
                  {t("journal")}
                </Link>
              </li>
              <li>
                <Link href="/login" className={FOOTER_LINK_CLASS}>
                  {t("account")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className={COL_HEADING_CLASS}>{t("followHeading")}</p>
            <ul className="list-none flex flex-col gap-[11px]">
              <li>
                <a
                  href="https://www.facebook.com/Athleticeffect"
                  target="_blank"
                  rel="noreferrer"
                  className={FOOTER_LINK_CLASS}
                >
                  <FacebookIcon />
                  <span>Athletic Store EG</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+201065056921"
                  dir="ltr"
                  className={FOOTER_LINK_CLASS}
                >
                  <PhoneIcon />
                  <span>01065056921</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:atleticstore1988@gmail.com"
                  dir="ltr"
                  className="inline-flex items-center gap-2 text-[13px] font-medium text-fg-muted break-all transition-colors duration-200 hover:text-fg"
                >
                  atleticstore1988@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-5 pt-6 pb-9 max-[809px]:flex-col max-[809px]:items-start">
          <div className="flex flex-col gap-4">
            <p className="text-[12px] text-fg-muted">{t("copyright")}</p>
            <div
              className="flex flex-wrap gap-2"
              aria-label="Accepted payment methods"
            >
              {PAYMENTS.map((p) => (
                <span
                  key={p.id}
                  className="inline-flex items-center gap-2 py-[6px] px-[11px] rounded-[7px] bg-panel border border-line text-[12px] font-semibold text-fg tracking-[0.01em]"
                >
                  <Image
                    src={p.icon}
                    alt=""
                    width={18}
                    height={18}
                    className="w-[18px] h-[18px] shrink-0"
                  />
                  <span>{t(p.labelKey)}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 max-[809px]:gap-4">
            <div className="flex flex-wrap gap-6 text-[12px] text-fg-muted max-[809px]:gap-4">
              <Link
                href="/legal#privacy"
                className="transition-colors duration-200 hover:text-fg"
              >
                {t("privacyPolicy")}
              </Link>
              <Link
                href="/legal#shipping"
                className="transition-colors duration-200 hover:text-fg"
              >
                {t("shippingPolicy")}
              </Link>
              <Link
                href="/legal#terms"
                className="transition-colors duration-200 hover:text-fg"
              >
                {t("termsOfService")}
              </Link>
            </div>

            <LanguageSelect />
          </div>
        </div>

        <div className="w-full pt-4" dir="ltr" role="img" aria-label="Athletic">
          <BrandLogo
            variant="wordmark"
            className="w-full block text-[#171B40] dark:text-[#C0F20A] transition-colors duration-250"
          />
        </div>
      </div>
    </footer>
  );
}
