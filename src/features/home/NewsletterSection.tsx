"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ReturnArrow } from "@/components/ui/Icons";
import styles from "./HomeSections.module.css";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <section className={styles.section} aria-labelledby="newsletter-heading">
      <motion.div
        className={styles.newsletterCard}
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className={styles.newsletterCopy}>
          <h2
            id="newsletter-heading"
            className={`type-hero ${styles.newsletterTitle}`}
          >
            15% OFF
            <br />
            YOUR FIRST ORDER
          </h2>

          <form className={styles.newsletterForm} onSubmit={handleSubmit}>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              aria-label="Email address"
              className={styles.newsletterInput}
            />
            <button type="submit" className="btn-pill-dark">
              <span>SUBSCRIBE</span>
              <ReturnArrow />
            </button>
          </form>

          {subscribed ? (
            <p className={styles.newsletterSuccess} role="status">
              Welcome to CHALK — use code <strong>CHALK15</strong> at checkout.
            </p>
          ) : (
            <p className={styles.newsletterPrivacy}>
              By subscribing you agree to the{" "}
              <Link
                href="/legal#privacy"
                style={{ textDecoration: "underline", textUnderlineOffset: 3 }}
              >
                Privacy Policy
              </Link>
              . Unsubscribe anytime.
            </p>
          )}
        </div>

        <div className={styles.newsletterPhotoWrap}>
          <Image
            src="/images/editorial/newsletter-group.jpg"
            alt="Six friends in CHALK clothing sitting on a bench"
            width={2880}
            height={1620}
            sizes="(max-width: 809px) 96vw, 1392px"
            className={styles.newsletterPhoto}
          />
        </div>
      </motion.div>
    </section>
  );
}
