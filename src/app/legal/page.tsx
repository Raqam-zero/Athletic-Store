import type { Metadata } from "next";
import styles from "@/features/legal/Legal.module.css";

export const metadata: Metadata = {
  title: "Legal",
  description: "Privacy, shipping and terms for the CHALK store in one place.",
};

export default function LegalPage() {
  return (
    <div className={styles.legalOuter}>
      <div className={styles.legalWrap}>
        <p className={styles.legalEyebrow}>CHALK STORE</p>
        <h1 className={`type-hero ${styles.legalTitle}`}>LEGAL</h1>
        <p className={styles.legalIntro}>
          Privacy, shipping and terms for the CHALK store in one place.
        </p>

        <section id="privacy" className={styles.legalSection}>
          <h2 className={styles.legalHeading}>PRIVACY POLICY</h2>
          <p className={styles.legalBody}>
            We collect only what we need to ship your order and answer your
            messages: your name, email, shipping address and order history.
            Payments are processed securely and we never see your card details.
            We do not sell your data. You can ask us to export or delete it at
            any time by writing to{" "}
            <a href="mailto:support@chalk.co" className={styles.legalEmail}>
              support@chalk.co
            </a>
            .
          </p>
        </section>

        <section id="shipping" className={styles.legalSection}>
          <h2 className={styles.legalHeading}>SHIPPING POLICY</h2>
          <p className={styles.legalBody}>
            Orders ship within 24 hours on business days. Delivery in the US
            takes 2 to 5 days and is free over $60. International orders take 5
            to 10 days; duties are shown at checkout. You get a tracking link by
            email as soon as your parcel leaves the warehouse.
          </p>
        </section>

        <section id="terms" className={styles.legalSection}>
          <h2 className={styles.legalHeading}>TERMS OF SERVICE</h2>
          <p className={styles.legalBody}>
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
