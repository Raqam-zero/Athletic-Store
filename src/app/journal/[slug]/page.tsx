import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { JOURNAL_ARTICLES } from "@/data/site";
import { ArrowLeft, ArrowRight } from "@/components/Icons";
import styles from "@/components/Pages.module.css";

export function generateStaticParams() {
  return JOURNAL_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = JOURNAL_ARTICLES.find((a) => a.slug === slug);
  if (!article) return { title: "Journal" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = JOURNAL_ARTICLES.findIndex((a) => a.slug === slug);
  if (idx === -1) notFound();

  const article = JOURNAL_ARTICLES[idx];
  const prevArticle = idx > 0 ? JOURNAL_ARTICLES[idx - 1] : null;
  const nextArticle =
    idx < JOURNAL_ARTICLES.length - 1 ? JOURNAL_ARTICLES[idx + 1] : null;

  return (
    <article className={styles.pageWrap} style={{ paddingTop: 6 }}>
      {/* Full-width editorial hero banner */}
      <header className={styles.articleHero}>
        <Image
          src={article.heroImage}
          alt={article.title}
          width={article.heroWidth}
          height={article.heroHeight}
          priority
          loading="eager"
          sizes="(max-width: 809px) 96vw, 1392px"
          className={styles.articleHeroImg}
        />
        <div className={styles.articleHeroScrim} />
        <div className={styles.articleHeroContent}>
          <span className={styles.articleHeroCat}>{article.category}</span>
          <h1 className={`type-hero ${styles.articleHeroTitle}`}>
            {article.title}
          </h1>
          <div className={styles.articleHeroMeta}>
            <span>{article.author}</span>
            <span>{article.date}</span>
            <span>{article.readTime.toLowerCase()} read</span>
          </div>
        </div>
      </header>

      {/* Narrow centered editorial reading column */}
      <div className={styles.articleReadingCol}>
        <p className={styles.articleExcerpt}>{article.excerpt}</p>

        <div className={styles.inShortBlock}>
          <p className={styles.inShortTitle}>IN SHORT</p>
          <ul className={styles.inShortList}>
            {article.inShort.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>

        <p className={styles.articleP}>{article.intro}</p>

        {article.sections.map((sec, i) => (
          <section key={sec.heading} className={styles.articleSection}>
            <h2 className={styles.articleH2}>{sec.heading}</h2>
            {sec.paragraphs.map((p) => (
              <p key={p} className={styles.articleP}>
                {p}
              </p>
            ))}
            {sec.bullets && (
              <ul className={styles.articleBullets}>
                {sec.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}

            {i === 1 && (
              <figure className={styles.articleFigure}>
                <div className={styles.articleInlineFrame}>
                  <Image
                    src={article.inlineImage}
                    alt={article.inlineCaption}
                    width={article.inlineWidth}
                    height={article.inlineHeight}
                    loading="eager"
                    sizes="(max-width: 720px) 94vw, 680px"
                    className={styles.articleCoverImg}
                  />
                </div>
                <figcaption className={styles.articleCaption}>
                  {article.inlineCaption}
                </figcaption>
              </figure>
            )}

            {i === 2 && (
              <blockquote className={styles.articlePullQuote}>
                {article.pullQuote}
              </blockquote>
            )}
          </section>
        ))}

        <section className={styles.articleSection}>
          <h2 className={styles.articleH2}>The short version</h2>
          <p className={styles.articleP}>{article.shortVersion}</p>
        </section>

        <div className={styles.articleSources}>
          <p className={styles.inShortTitle}>SOURCES</p>
          <ol className={styles.articleSourcesList}>
            {article.sources.map((src) => (
              <li key={src}>{src}</li>
            ))}
          </ol>
        </div>
      </div>

      {/* Full-width dark Previous / Next article banners */}
      <nav
        className={`${styles.articleDarkNav} ${
          prevArticle && nextArticle ? styles.articleDarkNavSplit : ""
        }`}
        aria-label="Adjacent articles"
      >
        {prevArticle && (
          <Link
            href={`/journal/${prevArticle.slug}`}
            className={styles.articleDarkCard}
          >
            <div className={styles.articleDarkTop}>
              <span className={styles.articleDarkLabel}>PREVIOUS ARTICLE</span>
              <ArrowLeft size={16} />
            </div>
            <span className={`type-section-h2 ${styles.articleDarkTitle}`}>
              {prevArticle.title}
            </span>
            <span className={styles.articleDarkMeta}>
              {prevArticle.readTime}
            </span>
          </Link>
        )}

        {nextArticle && (
          <Link
            href={`/journal/${nextArticle.slug}`}
            className={styles.articleDarkCard}
          >
            <div className={styles.articleDarkTop}>
              <span className={styles.articleDarkLabel}>NEXT ARTICLE</span>
              <ArrowRight size={16} />
            </div>
            <span className={`type-section-h2 ${styles.articleDarkTitle}`}>
              {nextArticle.title}
            </span>
            <span className={styles.articleDarkMeta}>
              {nextArticle.readTime}
            </span>
          </Link>
        )}
      </nav>
    </article>
  );
}
