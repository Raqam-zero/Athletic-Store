import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Legal",
  description: "Privacy, shipping and terms for the CHALK store in one place.",
};

export default function LegalPage() {
  return (
    <div className="w-full max-w-[var(--page-max-width)] mx-auto pt-[84px] pb-24 px-[var(--page-gutter)] max-[809px]:pt-12 max-[809px]:pb-16">
      <div className="max-w-[760px] mx-auto">
        <p className="text-[11px] font-semibold tracking-[0.05em] uppercase text-fg-muted mb-5">
          CHALK STORE
        </p>
        <h1 className="type-hero mb-[18px]">LEGAL</h1>
        <p className="text-[15px] leading-[1.55] text-fg-secondary mb-11 max-w-[600px]">
          Privacy, shipping and terms for the CHALK store in one place.
        </p>

        <section
          id="privacy"
          className="py-9 border-t border-line scroll-mt-[108px]"
        >
          <h2 className="text-[22px] font-semibold tracking-[-0.025em] uppercase mb-3.5 text-fg">
            PRIVACY POLICY
          </h2>
          <p className="text-[15px] leading-[1.65] text-fg-secondary">
            We collect only what we need to ship your order and answer your
            messages: your name, email, shipping address and order history.
            Payments are processed securely and we never see your card details.
            We do not sell your data. You can ask us to export or delete it at
            any time by writing to{" "}
            <a
              href="mailto:support@chalk.co"
              className="text-fg underline underline-offset-[3px]"
            >
              support@chalk.co
            </a>
            .
          </p>
        </section>

        <section
          id="shipping"
          className="py-9 border-t border-line scroll-mt-[108px]"
        >
          <h2 className="text-[22px] font-semibold tracking-[-0.025em] uppercase mb-3.5 text-fg">
            SHIPPING POLICY
          </h2>
          <p className="text-[15px] leading-[1.65] text-fg-secondary">
            Orders ship within 24 hours on business days. Delivery in the US
            takes 2 to 5 days and is free over $60. International orders take 5
            to 10 days; duties are shown at checkout. You get a tracking link by
            email as soon as your parcel leaves the warehouse.
          </p>
        </section>

        <section
          id="terms"
          className="py-9 border-t border-line scroll-mt-[108px]"
        >
          <h2 className="text-[22px] font-semibold tracking-[-0.025em] uppercase mb-3.5 text-fg">
            TERMS OF SERVICE
          </h2>
          <p className="text-[15px] leading-[1.65] text-fg-secondary">
            Fuel comes with a 30-day taste guarantee, apparel and gear with
            30-day returns in original condition, and iron with a 10-year
            warranty against defects. Prices are in US dollars and can change
            without notice. By placing an order you agree to these terms.
          </p>
        </section>
      </div>
    </div>
  );
}
