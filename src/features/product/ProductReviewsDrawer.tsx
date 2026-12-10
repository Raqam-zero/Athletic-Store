"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import type { Product } from "@/data/products";
import type { ReviewItem } from "@/data/reviews";
import { CloseIcon, SearchIcon } from "@/components/ui/Icons";

interface ProductReviewEntry {
  id: string;
  author: string;
  initial: string;
  avatarBg: string;
  rating: number;
  size: string;
  body: string;
  date: string;
  timestamp: number;
  helpfulCount: number;
  verified?: boolean;
}

type SortOption = "newest" | "highest" | "lowest" | "helpful";

interface ProductReviewsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product;
  matchedReview?: ReviewItem;
}

function StarRow({
  rating,
  size = 16,
}: {
  rating: number;
  size?: number;
}) {
  return (
    <div
      className="inline-flex items-center gap-0.5 text-fg"
      aria-label={`${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= Math.round(rating);
        return (
          <svg
            key={star}
            width={size}
            height={size}
            viewBox="0 0 20 20"
            fill={filled ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth={filled ? "0" : "1.5"}
            className={filled ? "text-fg" : "text-fg-muted/40"}
            aria-hidden="true"
          >
            <path d="M10 1.8l2.47 5.01 5.53.8-4 3.9.94 5.51L10 14.42l-4.94 2.6.94-5.51-4-3.9 5.53-.8L10 1.8z" />
          </svg>
        );
      })}
    </div>
  );
}

function ThumbsUpIcon({ filled = false }: { filled?: boolean }) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 10v12" />
      <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
    </svg>
  );
}

function CheckBadgeIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="text-fg-secondary shrink-0"
    >
      <circle cx="8" cy="8" r="7" fill="currentColor" fillOpacity="0.14" />
      <path
        d="M5 8.2L7 10.2L11.2 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronDownSmall() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 6.25L8 10.25L12 6.25"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const AVATAR_COLORS = [
  "#5C4033",
  "#2F4858",
  "#3D5A45",
  "#4A3F5C",
  "#6B4423",
  "#2B3A4A",
];

function buildProductReviews(
  product: Product,
  locale: string,
  matchedReview?: ReviewItem
): ProductReviewEntry[] {
  const sizeGroup =
    product.options.find((o) =>
      /size|مقاس|taille|größe/i.test(o.label)
    ) ?? product.options[product.options.length - 1];
  const sizes =
    sizeGroup && sizeGroup.values.length > 0 ? sizeGroup.values : ["M"];

  const pickSize = (idx: number) => sizes[idx % sizes.length] ?? sizes[0];

  const templatesByLocale: Record<
    string,
    Array<{
      author: string;
      rating: number;
      body: string;
      date: string;
      timestamp: number;
      helpfulCount: number;
    }>
  > = {
    ar: [
      {
        author: "أحمد طارق",
        rating: 5,
        body: "خامة ممتازة وتفصيل نظيف جداً، المقاس مضبوط تماماً والتوصيل كان سريع من Athletic Store EG.",
        date: "28 نوفمبر 2026",
        timestamp: 20261128,
        helpfulCount: 14,
      },
      {
        author: "كريم منصور",
        rating: 5,
        body: "نفس الصور بالظبط بل وأفضل على الطبيعة. مريح جداً في التمرين والخروج اليومي.",
        date: "19 نوفمبر 2026",
        timestamp: 20261119,
        helpfulCount: 9,
      },
      {
        author: "سارة محمود",
        rating: 5,
        body: "جودة التقفيل والتغليف ممتازة جداً، تاني مرة أطلب من المتجر ودايماً عند حسن الظن.",
        date: "11 نوفمبر 2026",
        timestamp: 20261111,
        helpfulCount: 6,
      },
      {
        author: "يوسف علاء",
        rating: 4,
        body: "جودة عالية جداً وسعر مناسب مقارنة بالخامة. أنصح بمراجعة المقاس قبل الطلب.",
        date: "3 نوفمبر 2026",
        timestamp: 20261103,
        helpfulCount: 4,
      },
    ],
    fr: [
      {
        author: "Karim M.",
        rating: 5,
        body: "Excellente qualité et finitions très soignées. Taille conforme et livraison rapide.",
        date: "28 novembre 2026",
        timestamp: 20261128,
        helpfulCount: 14,
      },
      {
        author: "Nadia B.",
        rating: 5,
        body: "Identique aux photos et encore mieux en vrai. Super confortable pour le sport et le quotidien.",
        date: "19 novembre 2026",
        timestamp: 20261119,
        helpfulCount: 9,
      },
      {
        author: "Thomas R.",
        rating: 5,
        body: "Très bonne tenue après plusieurs utilisations. Ma deuxième commande chez Athletic Store EG.",
        date: "11 novembre 2026",
        timestamp: 20261111,
        helpfulCount: 6,
      },
      {
        author: "Lina S.",
        rating: 4,
        body: "Super rapport qualité-prix et matériaux robustes. Je recommande sans hésiter.",
        date: "3 novembre 2026",
        timestamp: 20261103,
        helpfulCount: 4,
      },
    ],
    de: [
      {
        author: "Lukas W.",
        rating: 5,
        body: "Erstklassige Verarbeitung und tolle Passform. Schneller Versand und genau wie beschrieben.",
        date: "28. November 2026",
        timestamp: 20261128,
        helpfulCount: 14,
      },
      {
        author: "Hannah K.",
        rating: 5,
        body: "Sieht in echt noch besser aus als auf den Fotos. Sehr bequem im Training und im Alltag.",
        date: "19. November 2026",
        timestamp: 20261119,
        helpfulCount: 9,
      },
      {
        author: "Omar S.",
        rating: 5,
        body: "Bereits meine zweite Bestellung bei Athletic Store EG — Qualität überzeugt jedes Mal.",
        date: "11. November 2026",
        timestamp: 20261111,
        helpfulCount: 6,
      },
      {
        author: "Jonas M.",
        rating: 4,
        body: "Sehr gutes Preis-Leistungs-Verhältnis und robustes Material. Klare Empfehlung.",
        date: "3. November 2026",
        timestamp: 20261103,
        helpfulCount: 4,
      },
    ],
    en: [
      {
        author: "Ahmed Tarek",
        rating: 5,
        body: "Top-notch build quality and clean finishing. Fits true to size and arrived quickly from Athletic Store EG.",
        date: "November 28, 2026",
        timestamp: 20261128,
        helpfulCount: 14,
      },
      {
        author: "Karim Mansour",
        rating: 5,
        body: "Looks even better in person than in the photos. Super comfortable for training and everyday wear.",
        date: "November 19, 2026",
        timestamp: 20261119,
        helpfulCount: 9,
      },
      {
        author: "Sara Mahmoud",
        rating: 5,
        body: "Second order from Athletic Store EG and the quality never misses. Great stitching and packaging.",
        date: "November 11, 2026",
        timestamp: 20261111,
        helpfulCount: 6,
      },
      {
        author: "Youssef Alaa",
        rating: 4,
        body: "Really solid materials and great value for the price. Holds up well with daily use.",
        date: "November 3, 2026",
        timestamp: 20261103,
        helpfulCount: 4,
      },
    ],
  };

  const base = templatesByLocale[locale] ?? templatesByLocale.en;
  const entries: ProductReviewEntry[] = base.map((item, idx) => ({
    id: `${product.slug}-rev-${idx + 1}`,
    author: item.author,
    initial: item.author.trim().charAt(0).toUpperCase(),
    avatarBg: AVATAR_COLORS[idx % AVATAR_COLORS.length],
    rating: item.rating,
    size: pickSize(idx),
    body: item.body,
    date: item.date,
    timestamp: item.timestamp,
    helpfulCount: item.helpfulCount,
    verified: true,
  }));

  if (matchedReview) {
    const cleanAuthor = matchedReview.handle.replace(/^@/, "");
    entries.unshift({
      id: matchedReview.id,
      author: cleanAuthor,
      initial: cleanAuthor.charAt(0).toUpperCase(),
      avatarBg: AVATAR_COLORS[0],
      rating: 5,
      size: pickSize(0),
      body: matchedReview.quote.replace(/^[“«„]|[”»“]$/g, ""),
      date:
        locale === "ar"
          ? "1 ديسمبر 2026"
          : locale === "fr"
            ? "1 décembre 2026"
            : locale === "de"
              ? "1. Dezember 2026"
              : "December 1, 2026",
      timestamp: 20261201,
      helpfulCount: 18,
      verified: true,
    });
  }

  return entries;
}

export function ProductReviewsDrawer({
  isOpen,
  onClose,
  product,
  matchedReview,
}: ProductReviewsDrawerProps) {
  const t = useTranslations("Product");
  const locale = useLocale();
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [ratingFilter, setRatingFilter] = useState<number | null>(null);
  const [sizeFilter, setSizeFilter] = useState<string>("all");
  const [helpfulIds, setHelpfulIds] = useState<Record<string, boolean>>({});
  const [userReviews, setUserReviews] = useState<ProductReviewEntry[]>([]);
  const [writeOpen, setWriteOpen] = useState(false);
  const [draftRating, setDraftRating] = useState(5);
  const [draftAuthor, setDraftAuthor] = useState("");
  const [draftBody, setDraftBody] = useState("");
  const [draftSize, setDraftSize] = useState("");
  const searchRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  const baseReviews = useMemo(
    () => buildProductReviews(product, locale, matchedReview),
    [product, locale, matchedReview]
  );

  const allReviews = useMemo(
    () => [...userReviews, ...baseReviews],
    [userReviews, baseReviews]
  );

  const productSizes = useMemo(() => {
    const sizeGroup =
      product.options.find((o) =>
        /size|مقاس|taille|größe/i.test(o.label)
      ) ?? product.options[product.options.length - 1];
    return sizeGroup && sizeGroup.values.length > 0 ? sizeGroup.values : ["M"];
  }, [product.options]);

  const availableSizes = useMemo(() => {
    const set = new Set<string>(productSizes);
    for (const r of allReviews) set.add(r.size);
    return Array.from(set);
  }, [allReviews, productSizes]);

  const ratingBreakdown = useMemo(() => {
    const total = allReviews.length || 1;
    return [5, 4, 3, 2, 1].map((star) => {
      const count = allReviews.filter((r) => r.rating === star).length;
      return {
        star,
        count,
        percent: Math.round((count / total) * 100),
      };
    });
  }, [allReviews]);

  const totalCount = product.reviewCount + userReviews.length;

  const filteredReviews = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = allReviews.filter((r) => {
      if (ratingFilter !== null && r.rating !== ratingFilter) return false;
      if (sizeFilter !== "all" && r.size !== sizeFilter) return false;
      if (
        q &&
        !r.body.toLowerCase().includes(q) &&
        !r.author.toLowerCase().includes(q) &&
        !r.size.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "highest") return b.rating - a.rating;
      if (sortBy === "lowest") return a.rating - b.rating;
      if (sortBy === "helpful") {
        const aCount = a.helpfulCount + (helpfulIds[a.id] ? 1 : 0);
        const bCount = b.helpfulCount + (helpfulIds[b.id] ? 1 : 0);
        return bCount - aCount;
      }
      return b.timestamp - a.timestamp;
    });
  }, [allReviews, query, ratingFilter, sizeFilter, sortBy, helpfulIds]);

  const toggleHelpful = (id: string) => {
    setHelpfulIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedBody = draftBody.trim();
    if (!trimmedBody) return;
    const authorName =
      draftAuthor.trim() ||
      (locale === "ar" ? "عميل موثّق" : "Verified Customer");
    const today =
      locale === "ar"
        ? "اليوم"
        : locale === "fr"
          ? "Aujourd’hui"
          : locale === "de"
            ? "Heute"
            : "Just now";
    const entry: ProductReviewEntry = {
      id: `user-${Date.now()}`,
      author: authorName,
      initial: authorName.charAt(0).toUpperCase(),
      avatarBg: AVATAR_COLORS[userReviews.length % AVATAR_COLORS.length],
      rating: draftRating,
      size: draftSize || productSizes[0] || "M",
      body: trimmedBody,
      date: today,
      timestamp: Date.now(),
      helpfulCount: 0,
      verified: true,
    };
    setUserReviews((prev) => [entry, ...prev]);
    setDraftAuthor("");
    setDraftBody("");
    setDraftRating(5);
    setWriteOpen(false);
  };

  const hasActiveFilters =
    query.trim() !== "" || ratingFilter !== null || sizeFilter !== "all";

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[90] bg-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
        >
          <motion.aside
            className="fixed top-0 right-0 bottom-0 w-[min(100vw,540px)] h-full bg-panel text-fg flex flex-col shadow-[-16px_0_48px_var(--color-shadow-md)]"
            role="dialog"
            aria-modal="true"
            aria-label={t("reviewsTitle")}
            data-lenis-prevent
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-5 px-6 border-b border-line flex items-center justify-between gap-4 max-[639px]:py-4 max-[639px]:px-[18px]">
              <div className="min-w-0">
                <h2 className="text-[26px] font-semibold tracking-[-0.03em] text-fg leading-none">
                  {t("reviewsTitle")}
                </h2>
                <p className="text-[12px] text-fg-muted mt-1 truncate">
                  {product.name}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setWriteOpen((o) => !o)}
                  className="h-8 px-3.5 rounded-full bg-btn-dark text-btn-dark-fg text-[12px] font-semibold transition-colors hover:bg-btn-dark-hover cursor-pointer"
                >
                  {writeOpen ? t("reviewsCancel") : t("reviewsWrite")}
                </button>
                <button
                  type="button"
                  className="w-8 h-8 rounded-full inline-flex items-center justify-center text-fg transition-colors duration-200 hover:bg-panel-pill cursor-pointer"
                  onClick={onClose}
                  aria-label={t("closeReviews")}
                >
                  <CloseIcon size={16} />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-5 max-[639px]:px-[18px]">
              {/* Optional Write-a-Review Form */}
              <AnimatePresence initial={false}>
                {writeOpen && (
                  <motion.form
                    onSubmit={handleSubmitReview}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="rounded-[16px] border border-line bg-panel-card p-4 flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-[13px] font-semibold text-fg">
                          {t("reviewsWrite")}
                        </span>
                        <div className="inline-flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setDraftRating(star)}
                              aria-label={`${star} stars`}
                              className="p-0.5 cursor-pointer transition-transform hover:scale-110"
                            >
                              <svg
                                width={18}
                                height={18}
                                viewBox="0 0 20 20"
                                fill={star <= draftRating ? "currentColor" : "none"}
                                stroke="currentColor"
                                strokeWidth={star <= draftRating ? "0" : "1.5"}
                                className={
                                  star <= draftRating
                                    ? "text-fg"
                                    : "text-fg-muted/40"
                                }
                              >
                                <path d="M10 1.8l2.47 5.01 5.53.8-4 3.9.94 5.51L10 14.42l-4.94 2.6.94-5.51-4-3.9 5.53-.8L10 1.8z" />
                              </svg>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5 max-[480px]:grid-cols-1">
                        <input
                          type="text"
                          value={draftAuthor}
                          onChange={(e) => setDraftAuthor(e.target.value)}
                          placeholder={t("reviewsNamePlaceholder")}
                          className="h-10 px-3.5 rounded-[10px] border border-line bg-panel text-[13px] text-fg outline-none focus:border-fg"
                        />
                        <select
                          value={draftSize || productSizes[0] || "M"}
                          onChange={(e) => setDraftSize(e.target.value)}
                          aria-label={t("reviewsSize")}
                          className="h-10 px-3 rounded-[10px] border border-line bg-panel text-[13px] text-fg outline-none focus:border-fg"
                        >
                          {productSizes.map((s) => (
                            <option key={s} value={s}>
                              {t("reviewsSize")}: {s}
                            </option>
                          ))}
                        </select>
                      </div>

                      <textarea
                        rows={3}
                        required
                        value={draftBody}
                        onChange={(e) => setDraftBody(e.target.value)}
                        placeholder={t("reviewsBodyPlaceholder")}
                        className="p-3 rounded-[10px] border border-line bg-panel text-[13px] text-fg outline-none focus:border-fg resize-none"
                      />

                      <button
                        type="submit"
                        className="h-10 w-full rounded-[10px] bg-btn-dark text-btn-dark-fg text-[13px] font-semibold transition-colors hover:bg-btn-dark-hover cursor-pointer"
                      >
                        {t("reviewsSubmit")}
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>

              {/* Rating summary + distribution bars */}
              <div className="rounded-[18px] border border-line bg-panel-card p-4 grid grid-cols-[auto_1fr] items-center gap-6">
                <div className="flex flex-col gap-1.5">
                  <span className="text-[40px] font-semibold tracking-[-0.04em] leading-none text-fg tabular-nums">
                    {product.rating.toFixed(1)}
                  </span>
                  <StarRow rating={product.rating} size={17} />
                  <span className="text-[12px] text-fg-muted">
                    {t("ratingsCount", {
                      count: totalCount.toLocaleString(),
                    })}
                  </span>
                </div>

                <div className="flex flex-col gap-1.5">
                  {ratingBreakdown.map((row) => {
                    const active = ratingFilter === row.star;
                    return (
                      <button
                        key={row.star}
                        type="button"
                        onClick={() =>
                          setRatingFilter((prev) =>
                            prev === row.star ? null : row.star
                          )
                        }
                        className={`flex items-center gap-3 text-start cursor-pointer transition-opacity ${
                          ratingFilter !== null && !active
                            ? "opacity-45 hover:opacity-80"
                            : "opacity-100"
                        }`}
                      >
                        <span className="w-3 text-[12px] font-semibold text-fg-secondary tabular-nums">
                          {row.star}
                        </span>
                        <div className="flex-1 h-[7px] rounded-full bg-panel-pill overflow-hidden">
                          <div
                            className="h-full rounded-full bg-fg transition-all duration-300"
                            style={{ width: `${row.percent}%` }}
                          />
                        </div>
                        <span className="w-7 text-end text-[11px] text-fg-muted tabular-nums">
                          {row.percent}%
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Search input */}
              <div className="relative flex items-center h-[44px] px-4 rounded-full border border-line bg-panel-card focus-within:border-fg transition-colors">
                <span className="text-fg-muted me-2.5 inline-flex items-center">
                  <SearchIcon size={17} />
                </span>
                <input
                  ref={searchRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t("reviewsSearchPlaceholder")}
                  className="flex-1 min-w-0 h-full bg-transparent border-0 outline-none text-[14px] text-fg placeholder:text-fg-muted"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="w-6 h-6 rounded-full inline-flex items-center justify-center text-fg-muted hover:text-fg cursor-pointer"
                    aria-label={t("closeReviews")}
                  >
                    <CloseIcon size={12} />
                  </button>
                )}
              </div>

              {/* Filter pills */}
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative inline-flex items-center">
                  <select
                    aria-label={t("reviewsSortBy")}
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="appearance-none h-9 ps-4 pe-8 rounded-full border border-line bg-panel-card text-[13px] font-medium text-fg cursor-pointer hover:border-fg transition-colors"
                  >
                    <option value="newest">{t("reviewsSortNewest")}</option>
                    <option value="highest">{t("reviewsSortHighest")}</option>
                    <option value="lowest">{t("reviewsSortLowest")}</option>
                    <option value="helpful">{t("reviewsSortHelpful")}</option>
                  </select>
                  <span className="pointer-events-none absolute end-3 text-fg-secondary">
                    <ChevronDownSmall />
                  </span>
                </div>

                <div className="relative inline-flex items-center">
                  <select
                    aria-label={t("reviewsRating")}
                    value={ratingFilter === null ? "all" : String(ratingFilter)}
                    onChange={(e) =>
                      setRatingFilter(
                        e.target.value === "all" ? null : Number(e.target.value)
                      )
                    }
                    className={`appearance-none h-9 ps-4 pe-8 rounded-full border text-[13px] font-medium cursor-pointer transition-colors ${
                      ratingFilter !== null
                        ? "border-fg bg-btn-dark text-btn-dark-fg"
                        : "border-line bg-panel-card text-fg hover:border-fg"
                    }`}
                  >
                    <option value="all">{t("reviewsRating")}</option>
                    <option value="5">5 ★</option>
                    <option value="4">4 ★</option>
                    <option value="3">3 ★</option>
                    <option value="2">2 ★</option>
                    <option value="1">1 ★</option>
                  </select>
                  <span
                    className={`pointer-events-none absolute end-3 ${
                      ratingFilter !== null
                        ? "text-btn-dark-fg"
                        : "text-fg-secondary"
                    }`}
                  >
                    <ChevronDownSmall />
                  </span>
                </div>

                <div className="relative inline-flex items-center">
                  <select
                    aria-label={t("reviewsSize")}
                    value={sizeFilter}
                    onChange={(e) => setSizeFilter(e.target.value)}
                    className={`appearance-none h-9 ps-4 pe-8 rounded-full border text-[13px] font-medium cursor-pointer transition-colors ${
                      sizeFilter !== "all"
                        ? "border-fg bg-btn-dark text-btn-dark-fg"
                        : "border-line bg-panel-card text-fg hover:border-fg"
                    }`}
                  >
                    <option value="all">{t("reviewsSize")}</option>
                    {availableSizes.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <span
                    className={`pointer-events-none absolute end-3 ${
                      sizeFilter !== "all"
                        ? "text-btn-dark-fg"
                        : "text-fg-secondary"
                    }`}
                  >
                    <ChevronDownSmall />
                  </span>
                </div>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setRatingFilter(null);
                      setSizeFilter("all");
                    }}
                    className="h-9 px-3 rounded-full text-[12px] font-medium text-fg-muted hover:text-fg underline underline-offset-4 cursor-pointer"
                  >
                    {t("reviewsReset")}
                  </button>
                )}
              </div>

              {/* Reviews list */}
              {filteredReviews.length === 0 ? (
                <div className="py-10 px-4 rounded-[16px] border border-line bg-panel-card text-center flex flex-col items-center gap-3">
                  <p className="text-[14px] text-fg-secondary">
                    {t("reviewsEmpty")}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setRatingFilter(null);
                      setSizeFilter("all");
                    }}
                    className="h-9 px-4 rounded-full bg-btn-dark text-btn-dark-fg text-[12px] font-semibold cursor-pointer"
                  >
                    {t("reviewsReset")}
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-3 pb-4">
                  {filteredReviews.map((rev) => {
                    const isHelpful = Boolean(helpfulIds[rev.id]);
                    const count = rev.helpfulCount + (isHelpful ? 1 : 0);
                    return (
                      <article
                        key={rev.id}
                        className="rounded-[16px] border border-line bg-panel-card p-4 flex flex-col gap-2.5 transition-colors hover:border-fg/30"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <StarRow rating={rev.rating} size={15} />
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-panel-pill text-fg-secondary uppercase">
                            {rev.size}
                          </span>
                        </div>
                        <p className="text-[14px] leading-[1.55] text-fg">
                          {rev.body}
                        </p>
                        <div className="flex items-center justify-between gap-3 pt-1.5 border-t border-line/60">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className="w-7 h-7 rounded-full inline-flex items-center justify-center text-[12px] font-semibold text-white shrink-0"
                              style={{ backgroundColor: rev.avatarBg }}
                              aria-hidden="true"
                            >
                              {rev.initial}
                            </span>
                            <div className="flex items-center gap-1.5 min-w-0 text-[12px] text-fg-muted truncate">
                              <strong className="font-medium text-fg-secondary truncate">
                                {rev.author}
                              </strong>
                              {rev.verified && <CheckBadgeIcon />}
                              <span>·</span>
                              <span className="shrink-0">{rev.date}</span>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleHelpful(rev.id)}
                            aria-pressed={isHelpful}
                            className={`inline-flex items-center gap-1.5 text-[12px] font-medium px-2.5 py-1 rounded-full transition-colors shrink-0 cursor-pointer ${
                              isHelpful
                                ? "bg-btn-dark text-btn-dark-fg"
                                : "text-fg-secondary hover:bg-panel-pill hover:text-fg"
                            }`}
                          >
                            <ThumbsUpIcon filled={isHelpful} />
                            <span>
                              {t("reviewsHelpful")}
                              {count > 0 ? ` (${count})` : ""}
                            </span>
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
