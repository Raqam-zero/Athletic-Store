"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { FAQ_ITEMS, type FaqItem } from "@/data/faq";
import { getProductBySlug, type Product } from "@/data/products";
import { AccordionItem, AccordionList } from "@/components/ui/Accordion";
import { ProductCard } from "@/components/ui/ProductCard";
import { ReturnArrow } from "@/components/ui/Icons";

const GROUPS: {
  id: "fuel" | "train" | "lift" | "orders";
  labelKey: "tabFuel" | "tabTrain" | "tabLift" | "tabOrders";
}[] = [
  { id: "fuel", labelKey: "tabFuel" },
  { id: "train", labelKey: "tabTrain" },
  { id: "lift", labelKey: "tabLift" },
  { id: "orders", labelKey: "tabOrders" },
];

interface FaqAccordionProps {
  faqs?: FaqItem[];
  askedProducts?: Product[];
}

export function FaqAccordion({
  faqs = FAQ_ITEMS,
  askedProducts: initialAskedProducts,
}: FaqAccordionProps) {
  const t = useTranslations("Faq");
  const tNav = useTranslations("Nav");
  const [activeGroup, setActiveGroup] = useState<
    "fuel" | "train" | "lift" | "orders"
  >("fuel");
  const [openQuestions, setOpenQuestions] = useState<Record<string, boolean>>(
    {}
  );
  const groupRefs = useRef<Record<string, HTMLElement | null>>({});

  const askedProducts =
    initialAskedProducts ??
    ["jet-black-hooded-tracksuit", "air-max-plus-3-navy"]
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
        <Link href="/">{tNav("home")}</Link>
        <span>/</span>
        <span className="breadcrumb-current">{t("breadcrumb")}</span>
      </nav>

      <h1 className="type-hero">
        {t("titleLine1")}
        <br />
        <span className="text-fg-muted">{t("titleLine2")}</span>
      </h1>
      <p className="text-[16px] text-fg-secondary mt-3.5">{t("subtitle")}</p>

      <div
        className="inline-flex flex-wrap gap-1 p-[5px] rounded-card bg-panel-pill mt-6 mb-12"
        role="tablist"
        aria-label="FAQ sections"
      >
        {GROUPS.map((group) => (
          <button
            key={group.id}
            type="button"
            role="tab"
            aria-selected={activeGroup === group.id}
            onClick={() => jumpToGroup(group.id)}
            className={`py-[9px] px-[18px] rounded-[9px] text-[14px] font-medium transition-all duration-200 ${
              activeGroup === group.id
                ? "bg-btn-dark text-btn-dark-fg hover:bg-btn-dark hover:text-btn-dark-fg"
                : "text-fg hover:bg-panel-subtle-hover"
            }`}
          >
            {t(group.labelKey)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-[1.65fr_1fr] gap-14 items-start max-[1023px]:grid-cols-1 max-[1023px]:gap-10">
        <div className="flex flex-col gap-14">
          {GROUPS.map((group) => {
            const items = faqs.filter((item) => item.category === group.id);
            return (
              <section
                key={group.id}
                id={`faq-${group.id}`}
                data-faq-group={group.id}
                ref={(el) => {
                  groupRefs.current[group.id] = el;
                }}
                className="scroll-mt-[108px]"
                aria-labelledby={`faq-heading-${group.id}`}
              >
                <h2
                  id={`faq-heading-${group.id}`}
                  className="text-[11px] font-semibold tracking-[0.05em] uppercase text-fg-muted mb-3"
                >
                  {t(group.labelKey)}
                </h2>

                <AccordionList>
                  {items.map((item) => (
                    <AccordionItem
                      key={item.question}
                      title={item.question}
                      titleClassName="text-[20px] font-medium tracking-[-0.02em] pe-4 max-[809px]:text-[17px]"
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

        <aside className="sticky top-24 max-[1023px]:static">
          <p className="text-[11px] font-semibold tracking-[0.05em] uppercase text-fg-muted mb-3">
            {t("askedAbout")}
          </p>
          <div className="grid grid-cols-2 gap-3.5">
            {askedProducts.map((p) => (
              <ProductCard key={p.slug} product={p} eager />
            ))}
          </div>
        </aside>
      </div>

      {/* Full-width Still Stuck? banner matching reference /faq */}
      <section
        className="mt-16 py-9 px-10 rounded-card bg-panel-pill flex items-center justify-between gap-6 max-[1023px]:flex-col max-[1023px]:items-start max-[1023px]:py-7 max-[1023px]:px-6"
        aria-label={t("stillStuck")}
      >
        <div className="flex flex-col gap-2 max-w-[520px]">
          <h2 className="type-card-h3">{t("stillStuck")}</h2>
          <p className="text-[14px] leading-[1.5] text-fg-secondary">
            {t("stillStuckDesc")}
          </p>
        </div>
        <Link href="/contact" className="btn-pill-dark">
          <span>{t("contactUs")}</span>
          <ReturnArrow />
        </Link>
      </section>
    </div>
  );
}
