import type { Metadata } from "next";
import Link from "next/link";
import styles from "@/components/Pages.module.css";

export const metadata: Metadata = {
  title: "Legal",
  description: "Privacy, shipping and terms for the CHALK store.",
};

export default function LegalPage() {
  return (
    <div className={styles.pageWrap}>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <span className="breadcrumb-current">Legal</span>
      </nav>

      <div className={styles.legalWrap}>
        <h1 className="type-hero" style={{ marginBottom: 16 }}>
          LEGAL
        </h1>
        <p className={styles.articleP}>
          Privacy, shipping and terms for the CHALK store in one place.
        </p>

        <section id="privacy" className={styles.legalSection}>
          <h2 className={styles.legalHeading}>Privacy policy</h2>
          <p className={styles.articleP}>
            We collect only what we need to ship your order and answer your
            messages: your name, email, shipping address and order history.
            Payments are processed securely and we never see your card details.
            We do not sell your data. You can ask us to export or delete it at
            any time by writing to support@chalk.co.
          </p>
        </section>

        <section id="shipping" className={styles.legalSection}>
          <h2 className={styles.legalHeading}>Shipping policy</h2>
          <p className={styles.articleP}>
            Orders ship within 24 hours on business days. Delivery in the US
            takes 2 to 5 days and is free over $60. International orders take 5
            to 10 days; duties are shown at checkout. You get a tracking link by
            email as soon as your parcel leaves the warehouse.
          </p>
        </section>

        <section id="terms" className={styles.legalSection}>
          <h2 className={styles.legalHeading}>Terms of service</h2>
          <p className={styles.articleP}>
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
