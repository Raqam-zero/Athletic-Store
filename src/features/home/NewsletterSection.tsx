"use client";

import React, { useState, useTransition } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { subscribeNewsletter } from "@/actions/newsletter";
import { ReturnArrow } from "@/components/ui/Icons";

export function NewsletterSection() {
  const t = useTranslations("Home");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [promoCode, setPromoCode] = useState("CHALK15");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setErrorMsg(null);

    startTransition(async () => {
      const res = await subscribeNewsletter(email);
      if (!res.ok) {
        setErrorMsg(res.error ?? "Could not subscribe right now.");
        return;
      }
      setPromoCode(res.promoCode);
      setSubscribed(true);
      setEmail("");
    });
  };

  return (
    <section className="home-section" aria-labelledby="newsletter-heading">
      <motion.div
        className="relative w-full rounded-panel overflow-hidden bg-[#e7dfd8] flex flex-col items-center pt-14 max-[809px]:pt-11"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="relative z-[2] flex flex-col items-center text-center px-6 max-w-[680px]">
          <h2 id="newsletter-heading" className="type-hero text-[#0e0e0e] mb-6">
            {t("newsletterLine1")}
            <br />
            {t("newsletterLine2")}
          </h2>

          <form
            className="flex items-stretch gap-2.5 w-full max-w-[510px] mb-3.5 max-[809px]:flex-col"
            onSubmit={handleSubmit}
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t("emailPlaceholder")}
              aria-label={t("emailPlaceholder")}
              className="flex-1 min-w-0 h-[50px] px-[18px] rounded-[10px] border border-transparent bg-white text-[14px] text-[#0e0e0e] outline-none transition-colors duration-200 focus:border-[#0e0e0e] placeholder:text-[#0e0e0e]/50"
            />
            <button
              type="submit"
              className="btn-pill-dark disabled:opacity-65"
              disabled={isPending}
            >
              <span>{isPending ? t("joining") : t("subscribe")}</span>
              <ReturnArrow />
            </button>
          </form>

          {errorMsg && (
            <p className="mt-1 text-[13px] text-red-700 font-medium" role="alert">
              {errorMsg}
            </p>
          )}

          {subscribed ? (
            <p
              className="mt-2 py-2.5 px-4 rounded-[8px] bg-[#0e0e0e] text-white text-[13px] font-medium"
              role="status"
            >
              {t("newsletterSuccess", { code: promoCode })}
            </p>
          ) : (
            <p className="text-[12px] text-[#0e0e0e]/[0.76]">
              {t("newsletterPrivacyPrefix")}
              <Link
                href="/legal#privacy"
                className="underline underline-offset-[3px]"
              >
                {t("privacyPolicy")}
              </Link>
              {t("newsletterPrivacySuffix")}
            </p>
          )}
        </div>

        <div className="w-full -mt-[12%] max-[809px]:-mt-[4%]">
          <Image
            src="/images/editorial/newsletter-group.webp"
            alt="Six friends in CHALK clothing sitting on a bench"
            width={2880}
            height={1620}
            sizes="(max-width: 809px) 96vw, 1392px"
            className="w-full h-auto block"
          />
        </div>
      </motion.div>
    </section>
  );
}
