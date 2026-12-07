"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FAQ_ITEMS } from "@/data/faq";
import { getProductBySlug } from "@/data/products";
import { AccordionItem, AccordionList } from "@/components/ui/Accordion";
import { ProductCard } from "@/components/ui/ProductCard";
import { ReturnArrow } from "@/components/ui/Icons";
import styles from "./FaqAccordion.module.css";

const GROUPS: { id: "fuel" | "train" | "lift" | "orders"; label: string }[] = [
  { id: "fuel", label: "Fuel" },
  { id: "train", label: "Train" },
  { id: "lift", label: "Lift" },
  { id: "orders", label: "Orders" },
];

export function FaqAccordion() {
  const [activeGroup, setActiveGroup] = useState<
    "fuel" | "train" | "lift" | "orders"
  >("fuel");
  const [openQuestions, setOpenQuestions] = useState<Record<string, boolean>>(
    {}
  );
  const groupRefs = useRef<Record<string, HTMLElement | null>>({});

  const askedProducts = ["whey-isolate", "training-tee"]
    .map((s) => getProductBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-faq-group") as
              | "fuel"
              | "train"
              | "lift"
              | "orders"
              | null;
            if (id) setActiveGroup(id);
          }
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0.05 }
    );

    GROUPS.forEach((g) => {
      const el = groupRefs.current[g.id];
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const jumpToGroup = (id: "fuel" | "train" | "lift" | "orders") => {
    setActiveGroup(id);
    const el = groupRefs.current[id];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const toggleQuestion = (question: string) => {
    setOpenQuestions((prev) => ({
      ...prev,
      [question]: !prev[question],
    }));
  };

  return (
    <div className="page-wrap">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <span className="breadcrumb-current">FAQ</span>
      </nav>

      <h1 className="type-hero">
        QUESTIONS,
        <br />
        <span className={styles.faqHeadingMuted}>ANSWERED.</span>
      </h1>
      <p className={styles.faqLead}>
        Pick what it is about: Fuel, Train, Lift or your order.
      </p>

      <div className={styles.faqTabs} role="tablist" aria-label="FAQ sections">
        {GROUPS.map((group) => (
          <button
            key={group.id}
            type="button"
            role="tab"
            aria-selected={activeGroup === group.id}
            onClick={() => jumpToGroup(group.id)}
            className={`${styles.faqTab} ${
              activeGroup === group.id ? styles.faqTabActive : ""
            }`}
          >
            {group.label}
          </button>
        ))}
      </div>

      <div className={styles.faqLayout}>
        <div className={styles.faqGroupsCol}>
          {GROUPS.map((group) => {
            const items = FAQ_ITEMS.filter(
              (item) => item.category === group.id
            );
            return (
              <section
                key={group.id}
                id={`faq-${group.id}`}
                data-faq-group={group.id}
                ref={(el) => {
                  groupRefs.current[group.id] = el;
                }}
                className={styles.faqSection}
                aria-labelledby={`faq-heading-${group.id}`}
              >
                <h2
                  id={`faq-heading-${group.id}`}
                  className={styles.faqGroupLabel}
                >
                  {group.label.toUpperCase()}
                </h2>

                <AccordionList>
                  {items.map((item) => (
                    <AccordionItem
                      key={item.question}
                      title={item.question}
                      titleClassName={styles.faqQuestion}
                      isOpen={Boolean(openQuestions[item.question])}
                      onToggle={() => toggleQuestion(item.question)}
                    >
                      <p>{item.answer}</p>
                    </AccordionItem>
                  ))}
                </AccordionList>
              </section>
            );
          })}
        </div>

        <aside className={styles.faqStickySidebar}>
          <p className={styles.faqGroupLabel}>ASKED ABOUT</p>
          <div className={styles.faqSidebarGrid}>
            {askedProducts.map((p) => (
              <ProductCard key={p.slug} product={p} eager />
            ))}
          </div>
        </aside>
      </div>

      {/* Full-width Still Stuck? banner matching reference /faq */}
      <section className={styles.faqStillStuckBanner} aria-label="Need more help">
        <div className={styles.faqStillStuckCopy}>
          <h2 className="type-card-h3">STILL STUCK?</h2>
          <p className={styles.faqStillStuckText}>
            Write to us and a real person answers within one business day.
            Usually much sooner.
          </p>
        </div>
        <Link href="/contact" className="btn-pill-dark">
          <span>CONTACT US</span>
          <ReturnArrow />
        </Link>
      </section>
    </div>
  );
}
