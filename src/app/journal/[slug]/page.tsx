import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { JOURNAL_ARTICLES } from "@/data/site";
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
    <article className={styles.articleWrap}>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/journal">Journal</Link>
        <span>/</span>
        <span className="breadcrumb-current">{article.category}</span>
      </nav>

      <div className={styles.articleMeta}>
        <span>{article.category}</span>
        <span>·</span>
        <span>{article.author}</span>
        <span>·</span>
        <span>{article.date}</span>
        <span>·</span>
        <span>{article.readTime} READ</span>
      </div>

      <h1 className={`type-hero ${styles.articleTitle}`}>{article.title}</h1>
      <p className={styles.articleExcerpt}>{article.excerpt}</p>

      <div className={styles.articleCover}>
        <Image
          src={article.coverImage}
          alt={article.title}
          width={article.coverWidth}
          height={article.coverHeight}
          priority
          sizes="(max-width: 820px) 94vw, 772px"
          className={styles.articleCoverImg}
        />
      </div>

      <div className={styles.inShortBox}>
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
              <div className={styles.articleCover}>
                <Image
                  src={article.inlineImage}
                  alt={article.inlineCaption}
                  width={article.inlineWidth}
                  height={article.inlineHeight}
                  sizes="(max-width: 820px) 94vw, 772px"
                  className={styles.articleCoverImg}
                />
              </div>
              <figcaption className={styles.articleCaption}>
                {article.inlineCaption}
              </figcaption>
            </figure>
          )}
        </section>
      ))}

      <blockquote className={styles.articlePullQuote}>
        {article.pullQuote}
      </blockquote>

      <section className={styles.articleSection}>
        <h2 className={styles.articleH2}>The short version</h2>
        <p className={styles.articleP}>{article.shortVersion}</p>
      </section>

      <div className={styles.articleSources}>
        <p style={{ fontWeight: 600, marginBottom: 8, color: "var(--color-ink)" }}>
          Sources
        </p>
        <ul style={{ paddingLeft: 18, display: "flex", flexDirection: "column", gap: 4 }}>
          {article.sources.map((src) => (
            <li key={src}>{src}</li>
          ))}
        </ul>
      </div>

      <nav className={styles.articleNav} aria-label="Adjacent articles">
        {prevArticle ? (
          <Link href={`/journal/${prevArticle.slug}`} className={styles.articleNavLink}>
            <span style={{ fontSize: 12, color: "var(--color-ink-muted)" }}>
              Previous article · {prevArticle.readTime}
            </span>
            <span style={{ fontWeight: 600 }}>{prevArticle.title}</span>
          </Link>
        ) : (
          <div style={{ flex: 1 }} />
        )}

        {nextArticle && (
          <Link
            href={`/journal/${nextArticle.slug}`}
            className={styles.articleNavLink}
            style={{ textAlign: "right" }}
          >
            <span style={{ fontSize: 12, color: "var(--color-ink-muted)" }}>
              Next article · {nextArticle.readTime}
            </span>
            <span style={{ fontWeight: 600 }}>{nextArticle.title}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
