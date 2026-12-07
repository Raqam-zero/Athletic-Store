"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ReturnArrow } from "@/components/Icons";
import styles from "@/components/Pages.module.css";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Order and delivery");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className={styles.pageWrap} style={{ paddingTop: 12 }}>
      <div className={styles.contactCard}>
        <Image
          src="/images/pages/contact-hero.jpg"
          alt="Athlete carrying parallettes in a studio"
          width={1942}
          height={809}
          priority
          sizes="(max-width: 809px) 96vw, 1392px"
          className={styles.contactBg}
        />
        <div className={styles.contactScrim} />

        <div className={styles.contactFormCol}>
          <span className={styles.contactEyebrow}>CONTACT</span>
          <h1 className="type-hero">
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
                  onChange={(e) => setName(e.target.value)}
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
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  className={styles.contactInput}
                />
              </label>
            </div>

            <label className={styles.contactField}>
              <span className={styles.contactFieldLabel}>TOPIC</span>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className={styles.contactSelect}
              >
                <option value="Order and delivery">Order and delivery</option>
                <option value="Fuel and batch testing">
                  Fuel and batch testing
                </option>
                <option value="Apparel sizing">Apparel sizing</option>
                <option value="Iron warranty">Iron warranty</option>
                <option value="Wholesale or press">Wholesale or press</option>
              </select>
            </label>

            <label className={styles.contactField}>
              <span className={styles.contactFieldLabel}>MESSAGE</span>
              <textarea
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How can we help?"
                className={styles.contactTextarea}
              />
            </label>

            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 14 }}>
              <button type="submit" className="btn-pill-light">
                <span>SEND MESSAGE</span>
                <ReturnArrow />
              </button>

              {sent && (
                <p role="status" style={{ fontSize: 13, color: "#ffffff" }}>
                  Message received — our team will reply within one business day.
                </p>
              )}

              <p className={styles.contactOrEmail}>
                OR EMAIL <a href="mailto:support@chalk.co">SUPPORT@CHALK.CO</a>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
