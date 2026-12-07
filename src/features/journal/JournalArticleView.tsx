import React from "react";
import Link from "next/link";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import type { JournalArticle } from "@/data/journal";
import { ArrowLeft, ArrowRight } from "@/components/ui/Icons";

interface JournalArticleViewProps {
  article: JournalArticle;
  prevArticle: JournalArticle | null;
  nextArticle: JournalArticle | null;
}

export async function JournalArticleView({
  article,
  prevArticle,
  nextArticle,
}: JournalArticleViewProps) {
  const t = await getTranslations("Journal");

  return (
    <article className="page-wrap !pt-1.5">
      {/* Full-width editorial hero banner */}
      <header className="relative w-full h-[580px] rounded-panel overflow-hidden bg-[#141414] flex items-end max-[1023px]:h-[460px] max-[809px]:h-[400px]">
        <Image
          src={article.heroImage}
          alt={article.title}
          width={article.heroWidth}
          height={article.heroHeight}
          priority
          fetchPriority="high"
          loading="eager"
          sizes="(max-width: 809px) 96vw, 1392px"
          className="absolute inset-0 w-full h-full object-cover chalk-rtl-flip"
        />
        <div className="chalk-article-scrim absolute inset-0 z-[1]" />
        <div className="relative z-[2] py-12 px-[52px] max-w-[920px] flex flex-col gap-3.5 text-white max-[1023px]:py-8 max-[1023px]:px-6">
          <span className="text-[11px] font-semibold tracking-[0.05em] uppercase text-white/80">
            {article.category}
          </span>
          <h1 className="type-hero text-white">{article.title}</h1>
          <div className="flex flex-wrap gap-[18px] text-[13px] text-white/80 mt-1">
            <span>{article.author}</span>
            <span>{article.date}</span>
            <span>{article.readTime}</span>
          </div>
        </div>
      </header>

      {/* Narrow centered editorial reading column */}
      <div className="max-w-[680px] mx-auto mt-14 mb-[72px] max-[809px]:mt-9 max-[809px]:mb-12">
        <p className="text-[21px] font-normal leading-[1.42] text-fg mb-9 max-[809px]:text-[18px]">
          {article.excerpt}
        </p>

        <div className="pt-6 pb-7 mb-8 border-t border-b border-line">
          <p className="text-[11px] font-semibold tracking-[0.06em] uppercase text-fg-muted mb-3.5">
            {t("inShort")}
          </p>
          <ul className="list-disc ps-[18px] flex flex-col gap-2 text-[15px] leading-[1.5] text-fg">
            {article.inShort.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>

        <p className="text-[16px] leading-[1.65] text-fg mb-4">
          {article.intro}
        </p>

        {article.sections.map((sec, i) => (
          <section key={sec.heading} className="mt-10">
            <h2 className="text-[24px] font-semibold tracking-[-0.03em] text-fg mb-3.5">
              {sec.heading}
            </h2>
            {sec.paragraphs.map((p) => (
              <p key={p} className="text-[16px] leading-[1.65] text-fg mb-4">
                {p}
              </p>
            ))}
            {sec.bullets && (
              <ul className="list-disc ps-5 flex flex-col gap-2 text-[15px] leading-[1.55] text-fg mt-3 mb-5">
                {sec.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}

            {i === 1 && (
              <figure className="my-9">
                <div className="w-full rounded-card overflow-hidden bg-panel-card">
                  <Image
                    src={article.inlineImage}
                    alt={article.inlineCaption}
                    width={article.inlineWidth}
                    height={article.inlineHeight}
                    loading="lazy"
                    sizes="(max-width: 720px) 94vw, 680px"
                    className="w-full h-auto block"
                  />
                </div>
                <figcaption className="text-[13px] italic text-fg-secondary mt-3">
                  {article.inlineCaption}
                </figcaption>
              </figure>
            )}

            {i === 2 && (
              <blockquote className="my-8 ps-[18px] border-s-2 border-fg text-[17px] font-medium leading-[1.45] text-fg">
                {article.pullQuote}
              </blockquote>
            )}
          </section>
        ))}

        <section className="mt-10">
          <h2 className="text-[24px] font-semibold tracking-[-0.03em] text-fg mb-3.5">
            {t("shortVersion")}
          </h2>
          <p className="text-[16px] leading-[1.65] text-fg mb-4">
            {article.shortVersion}
          </p>
        </section>

        <div className="mt-12 pt-7 border-t border-line">
          <p className="text-[11px] font-semibold tracking-[0.06em] uppercase text-fg-muted mb-3.5">
            {t("sources")}
          </p>
          <ol className="list-decimal ps-5 flex flex-col gap-2 text-[14px] leading-[1.5] text-fg">
            {article.sources.map((src) => (
              <li key={src}>{src}</li>
            ))}
          </ol>
        </div>
      </div>

      {/* Full-width dark Previous / Next article banners */}
      <nav
        className={`grid gap-[var(--grid-gap)] mt-6 ${
          prevArticle && nextArticle
            ? "grid-cols-2 max-[1023px]:grid-cols-1"
            : "grid-cols-1"
        }`}
        aria-label="Adjacent articles"
      >
        {prevArticle && (
          <Link
            href={`/journal/${prevArticle.slug}`}
            className="bg-[#141416] text-white rounded-panel py-7 px-8 min-h-[228px] flex flex-col justify-between gap-6 border border-line transition-[background-color,transform] duration-250 ease-[var(--ease-expo)] hover:bg-[#1d1d21] hover:-translate-y-0.5 max-[809px]:py-6 max-[809px]:px-5 max-[809px]:min-h-[180px]"
          >
            <div className="flex items-center justify-between text-white/80">
              <span className="text-[11px] font-semibold tracking-[0.05em] uppercase">
                {t("prevArticle")}
              </span>
              <ArrowLeft size={16} />
            </div>
            <span className="type-section-h2 text-white max-w-[560px]">
              {prevArticle.title}
            </span>
            <span className="text-[11px] font-semibold tracking-[0.05em] uppercase text-white/80">
              {prevArticle.readTime}
            </span>
          </Link>
        )}

        {nextArticle && (
          <Link
            href={`/journal/${nextArticle.slug}`}
            className="bg-[#141416] text-white rounded-panel py-7 px-8 min-h-[228px] flex flex-col justify-between gap-6 border border-line transition-[background-color,transform] duration-250 ease-[var(--ease-expo)] hover:bg-[#1d1d21] hover:-translate-y-0.5 max-[809px]:py-6 max-[809px]:px-5 max-[809px]:min-h-[180px]"
          >
            <div className="flex items-center justify-between text-white/80">
              <span className="text-[11px] font-semibold tracking-[0.05em] uppercase">
                {t("nextArticle")}
              </span>
              <ArrowRight size={16} />
            </div>
            <span className="type-section-h2 text-white max-w-[560px]">
              {nextArticle.title}
            </span>
            <span className="text-[11px] font-semibold tracking-[0.05em] uppercase text-white/80">
              {nextArticle.readTime}
            </span>
          </Link>
        )}
      </nav>
    </article>
  );
}
