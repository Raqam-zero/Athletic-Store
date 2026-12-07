import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { JournalArticle } from "@/data/journal";
import { PlusIcon } from "@/components/ui/Icons";

interface JournalCardProps {
  article: JournalArticle;
  headingAs?: "h2" | "h3";
  priority?: boolean;
}

export function JournalCard({
  article,
  headingAs = "h2",
  priority = false,
}: JournalCardProps) {
  const Heading = headingAs;

  return (
    <Link
      href={`/journal/${article.slug}`}
      className="group relative w-full aspect-[448/560] max-[809px]:aspect-[4/4.8] rounded-card overflow-hidden bg-[#161616] flex flex-col justify-between pt-[18px] px-5 pb-6"
    >
      <Image
        src={article.coverImage}
        alt={article.title}
        width={article.coverWidth}
        height={article.coverHeight}
        priority={priority}
        fetchPriority={priority ? "high" : undefined}
        sizes="(max-width: 809px) 94vw, 32vw"
        className="absolute inset-0 w-full h-full object-cover chalk-rtl-flip transition-transform duration-800 ease-[var(--ease-expo)] group-hover:scale-[1.04]"
      />
      <div className="chalk-journal-scrim absolute inset-0 z-[1]" />
      <div className="relative z-[2] flex items-center justify-between">
        <span className="text-[11px] font-semibold tracking-[0.04em] uppercase text-white">
          {article.category}, {article.readTime}
        </span>
        <span
          className="w-7 h-7 rounded-[6px] bg-btn-light text-btn-light-fg inline-flex items-center justify-center transition-transform duration-300 ease-[var(--ease-expo)] group-hover:rotate-90"
          aria-hidden="true"
        >
          <PlusIcon size={13} />
        </span>
      </div>
      <Heading className="type-card-h3 relative z-[2] text-white">
        {article.title}
      </Heading>
    </Link>
  );
}
