"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { FAQ_ITEMS } from "@/data/site";
import { getProductBySlug } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { PlusIcon, ReturnArrow } from "@/components/Icons";
import styles from "@/components/Pages.module.css";

const TABS: { id: "fuel" | "train" | "lift" | "orders"; label: string }[] = [
  { id: "fuel", label: "Fuel" },
  { id: "train", label: "Train" },
  { id: "lift", label: "Lift" },
  { id: "orders", label: "Orders" },
];

export default function FaqPage() {
  const [activeTab, setActiveTab] = useState<"fuel" | "train" | "lift" | "orders">("fuel");
  const [openQ, setOpenQ] = useState<string | null>(FAQ_ITEMS[0].question);

  const items = FAQ_ITEMS.filter((item) => item.category === activeTab);
  const askedProducts = ["whey-isolate", "training-tee"]
    .map((s) => getProductBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className={styles.pageWrap}>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <span className="breadcrumb-current">FAQ</span>
      </nav>

      <h1 className="type-hero">
        QUESTIONS,
        <br />
        <span className={styles.aboutHeadingMuted}>ANSWERED.</span>
      </h1>
      <p className={styles.journalIndexLead} style={{ marginBottom: 0 }}>
        Pick what it is about: Fuel, Train, Lift or your order.
      </p>

      <div className={styles.faqTabs} role="tablist" aria-label="FAQ categories">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => {
              setActiveTab(tab.id);
              setOpenQ(null);
            }}
            className={`${styles.faqTab} ${
              activeTab === tab.id ? styles.faqTabActive : ""
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className={styles.faqLayout}>
        <div>
          <p className={styles.faqGroupLabel}>{activeTab.toUpperCase()}</p>
          <div className={styles.accordionList}>
            {items.map((item) => {
              const isOpen = openQ === item.question;
              return (
                <div key={item.question} className={styles.accordionItem}>
                  <button
                    type="button"
                    className={styles.accordionTrigger}
                    onClick={() => setOpenQ(isOpen ? null : item.question)}
                    aria-expanded={isOpen}
                  >
                    <span className={styles.faqQuestion}>{item.question}</span>
                    <span
                      className={`${styles.accordionIcon} ${
                        isOpen ? styles.accordionIconOpen : ""
                      }`}
                    >
                      <PlusIcon size={12} />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.28,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        style={{ overflow: "hidden" }}
                      >
                        <p className={styles.accordionBody}>{item.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        <aside>
          <p className={styles.faqGroupLabel}>ASKED ABOUT</p>
          <div className={styles.faqSidebarGrid}>
            {askedProducts.map((p) => (
              <ProductCard key={p.slug} product={p} variant="grid" showBadge />
            ))}
          </div>

          <div className={styles.faqCtaBox}>
            <h2 className="type-h4">STILL STUCK?</h2>
            <p style={{ fontSize: 14, color: "var(--color-ink-secondary)" }}>
              Write to us and a real person answers within one business day.
              Usually much sooner.
            </p>
            <Link href="/contact" className="btn-pill-dark">
              <span>CONTACT US</span>
              <ReturnArrow />
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
