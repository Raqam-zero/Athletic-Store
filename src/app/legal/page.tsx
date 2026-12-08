import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export const metadata: Metadata = {
  title: "Legal",
  description: "Privacy, shipping and terms for the ATHLETIC store in one place.",
};

export default async function LegalPage() {
  const t = await getTranslations("Legal");

  return (
    <div className="w-full max-w-[var(--page-max-width)] mx-auto pt-[84px] pb-24 px-[var(--page-gutter)] max-[809px]:pt-12 max-[809px]:pb-16">
      <div className="max-w-[760px] mx-auto">
        <p className="text-[11px] font-semibold tracking-[0.05em] uppercase text-fg-muted mb-5">
          {t("eyebrow")}
        </p>
        <h1 className="type-hero mb-[18px]">{t("title")}</h1>
        <p className="text-[15px] leading-[1.55] text-fg-secondary mb-11 max-w-[600px]">
          {t("subtitle")}
        </p>

        <section
          id="privacy"
          className="py-9 border-t border-line scroll-mt-[108px]"
        >
          <h2 className="text-[22px] font-semibold tracking-[-0.025em] uppercase mb-3.5 text-fg">
            {t("privacyTitle")}
          </h2>
          <p className="text-[15px] leading-[1.65] text-fg-secondary">
            {t("privacyBodyPrefix")}
            <a
              href="mailto:atleticstore1988@gmail.com"
              dir="ltr"
              className="text-fg underline underline-offset-[3px]"
            >
              atleticstore1988@gmail.com
            </a>
            {t("privacyBodySuffix")}
          </p>
        </section>

        <section
          id="shipping"
          className="py-9 border-t border-line scroll-mt-[108px]"
        >
          <h2 className="text-[22px] font-semibold tracking-[-0.025em] uppercase mb-3.5 text-fg">
            {t("shippingTitle")}
          </h2>
          <p className="text-[15px] leading-[1.65] text-fg-secondary">
            {t("shippingBody")}
          </p>
        </section>

        <section
          id="terms"
          className="py-9 border-t border-line scroll-mt-[108px]"
        >
          <h2 className="text-[22px] font-semibold tracking-[-0.025em] uppercase mb-3.5 text-fg">
            {t("termsTitle")}
          </h2>
          <p className="text-[15px] leading-[1.65] text-fg-secondary">
            {t("termsBody")}
          </p>
        </section>
      </div>
    </div>
  );
}
