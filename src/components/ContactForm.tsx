"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown, ReturnArrow } from "@/components/Icons";
import styles from "@/components/Pages.module.css";

const TOPICS = [
  "Order and delivery",
  "Returns",
  "Product question",
  "Wholesale",
  "Something else",
] as const;

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
    setName("");
    setEmail("");
    setTopic(TOPICS[0]);
    setMessage("");
  };

  return (
    <div className={styles.pageWrap} style={{ paddingTop: 6 }}>
      <section className={styles.contactCard} aria-labelledby="contact-heading">
        <Image
          src="/images/pages/contact-hero.jpg"
          alt="Athlete carrying parallettes in a studio"
          width={1942}
          height={809}
          priority
          loading="eager"
          sizes="(max-width: 809px) 96vw, 1392px"
          className={styles.contactBg}
        />
        <div className={styles.contactScrim} />

        <motion.div
          className={styles.contactFormCol}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className={styles.contactEyebrow}>CONTACT</span>
          <h1 id="contact-heading" className="type-hero">
            GOT A
            <br />
            QUESTION?
            <br />
            WE ANSWER
          </h1>
          <p className={styles.contactLead}>
            Fill in the form and we reply within one business day.
          </p>

          <form className={styles.contactForm} onSubmit={handleSubmit}>
            <div className={styles.contactRow2}>
              <label className={styles.contactField}>
                <span className={styles.contactFieldLabel}>NAME</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (sent) setSent(false);
                  }}
                  placeholder="Your name"
                  className={styles.contactInput}
                />
              </label>

              <label className={styles.contactField}>
                <span className={styles.contactFieldLabel}>EMAIL</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (sent) setSent(false);
                  }}
                  placeholder="you@email.com"
                  className={styles.contactInput}
                />
              </label>
            </div>

            <label className={styles.contactField}>
              <span className={styles.contactFieldLabel}>TOPIC</span>
              <div className={styles.contactSelectWrap}>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className={styles.contactSelect}
                >
                  {TOPICS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                <span className={styles.contactSelectArrow} aria-hidden="true">
                  <ChevronDown size={15} />
                </span>
              </div>
            </label>

            <label className={styles.contactField}>
              <span className={styles.contactFieldLabel}>MESSAGE</span>
              <textarea
                rows={3}
                required
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (sent) setSent(false);
                }}
                placeholder="How can we help?"
                className={styles.contactTextarea}
              />
            </label>

            <div className={styles.contactSubmitBlock}>
              <button type="submit" className="btn-pill-light">
                <span>SEND MESSAGE</span>
                <ReturnArrow />
              </button>

              {sent && (
                <p role="status" className={styles.contactSuccess}>
                  Message received — our team will reply within one business
                  day.
                </p>
              )}

              <p className={styles.contactOrEmail}>
                OR EMAIL <a href="mailto:support@chalk.co">SUPPORT@CHALK.CO</a>
              </p>
            </div>
          </form>
        </motion.div>
      </section>
    </div>
  );
}
