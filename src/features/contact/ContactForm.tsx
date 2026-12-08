"use client";

import React, { useState, useTransition } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { submitContactMessage } from "@/actions/contact";
import {
  ChevronDown,
  FacebookIcon,
  MapPinIcon,
  PhoneIcon,
  ReturnArrow,
  TruckIcon,
} from "@/components/ui/Icons";

const TOPIC_KEYS = [
  "topicOrder",
  "topicReturns",
  "topicProduct",
  "topicWholesale",
  "topicOther",
] as const;

const FIELD_INPUT_CLASS =
  "w-full bg-transparent border-0 border-b border-white/[0.28] py-2.5 text-white text-[14px] outline-none transition-colors duration-200 focus:border-b-white placeholder:text-white/45";

export function ContactForm() {
  const t = useTranslations("Contact");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topicKey, setTopicKey] = useState<(typeof TOPIC_KEYS)[number]>(
    TOPIC_KEYS[0]
  );
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setErrorMsg(null);

    startTransition(async () => {
      const res = await submitContactMessage({
        name,
        email,
        topic: t(topicKey),
        message,
      });
      if (!res.ok) {
        setErrorMsg(res.error ?? t("errorNotice"));
        return;
      }
      setSent(true);
      setName("");
      setEmail("");
      setTopicKey(TOPIC_KEYS[0]);
      setMessage("");
    });
  };

  return (
    <div className="page-wrap !pt-1.5">
      <section
        className="relative w-full min-h-[752px] rounded-panel overflow-hidden bg-[#141414] grid grid-cols-[540px_1fr] items-center max-[1023px]:min-h-[620px] max-[1023px]:grid-cols-1"
        aria-labelledby="contact-heading"
      >
        <Image
          src="/images/pages/contact-hero.webp"
          alt="Athlete carrying parallettes in a studio"
          width={1942}
          height={809}
          priority
          fetchPriority="high"
          loading="eager"
          sizes="(max-width: 809px) 96vw, 1392px"
          className="absolute inset-0 w-full h-full object-cover object-center chalk-rtl-flip"
        />
        <div className="chalk-contact-scrim absolute inset-0 z-[1]" />

        <motion.div
          className="relative z-[2] py-14 px-[52px] text-white flex flex-col gap-5 max-[1023px]:py-9 max-[1023px]:px-6"
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-[12px] font-semibold tracking-[0.05em] uppercase text-white/80">
            {t("eyebrow")}
          </span>
          <h1 id="contact-heading" className="type-hero">
            {t("titleLine1")}
            <br />
            {t("titleLine2")}
            <br />
            {t("titleLine3")}
          </h1>
          <p className="text-[14px] text-white/80">{t("subtitle")}</p>

          <form
            className="flex flex-col gap-[22px] mt-2"
            onSubmit={handleSubmit}
          >
            <div className="grid grid-cols-2 gap-5 max-[1023px]:grid-cols-1">
              <label className="flex flex-col gap-2">
                <span className="text-[11px] font-semibold tracking-[0.05em] uppercase text-white/80">
                  {t("nameLabel")}
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (sent) setSent(false);
                  }}
                  placeholder={t("namePlaceholder")}
                  className={FIELD_INPUT_CLASS}
                />
              </label>

              <label className="flex flex-col gap-2">
                <span className="text-[11px] font-semibold tracking-[0.05em] uppercase text-white/80">
                  {t("emailLabel")}
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (sent) setSent(false);
                  }}
                  placeholder={t("emailPlaceholder")}
                  className={FIELD_INPUT_CLASS}
                />
              </label>
            </div>

            <label className="flex flex-col gap-2">
              <span className="text-[11px] font-semibold tracking-[0.05em] uppercase text-white/80">
                {t("topicLabel")}
              </span>
              <div className="chalk-contact-select-wrap relative w-full">
                <select
                  value={topicKey}
                  onChange={(e) =>
                    setTopicKey(e.target.value as (typeof TOPIC_KEYS)[number])
                  }
                  className="chalk-contact-select"
                >
                  {TOPIC_KEYS.map((key) => (
                    <option key={key} value={key}>
                      {t(key)}
                    </option>
                  ))}
                </select>
                <span
                  className="chalk-contact-select-arrow absolute end-0 top-1/2 -translate-y-1/2 text-white/80 pointer-events-none inline-flex items-center transition-[transform,color] duration-250 ease-[var(--ease-expo)]"
                  aria-hidden="true"
                >
                  <ChevronDown size={15} />
                </span>
              </div>
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-[11px] font-semibold tracking-[0.05em] uppercase text-white/80">
                {t("messageLabel")}
              </span>
              <textarea
                rows={3}
                required
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (sent) setSent(false);
                }}
                placeholder={t("messagePlaceholder")}
                className={FIELD_INPUT_CLASS}
              />
            </label>

            <div className="flex flex-col items-start gap-4 mt-1">
              <button
                type="submit"
                className="btn-pill-light disabled:opacity-65"
                disabled={isPending}
              >
                <span>{isPending ? t("sending") : t("send")}</span>
                <ReturnArrow />
              </button>

              {errorMsg && (
                <p
                  role="alert"
                  className="py-2.5 px-3.5 rounded-[8px] bg-red-500/20 backdrop-blur-[8px] text-[13px] text-white"
                >
                  {errorMsg}
                </p>
              )}

              {sent && (
                <p
                  role="status"
                  className="py-2.5 px-3.5 rounded-[8px] bg-white/[0.14] backdrop-blur-[8px] text-[13px] text-white"
                >
                  {t("sentNotice")}
                </p>
              )}

              <p className="text-[11px] font-semibold tracking-[0.04em] uppercase text-white/80">
                {t("orEmail")}{" "}
                <a
                  href="mailto:atleticstore1988@gmail.com"
                  dir="ltr"
                  className="underline underline-offset-4 text-white"
                >
                  atleticstore1988@gmail.com
                </a>
              </p>
            </div>
          </form>
        </motion.div>
      </section>

      <section
        className="mt-6 grid grid-cols-3 gap-4 max-[1023px]:grid-cols-1"
        aria-label={t("branchesTitle")}
      >
        <div className="bg-panel-pill rounded-panel p-7 border border-line flex flex-col gap-3">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.05em] uppercase text-fg-muted">
            <MapPinIcon size={15} />
            <span>{t("branchesTitle")}</span>
          </div>
          <div className="flex flex-col gap-2.5 text-[14px] text-fg">
            <div>
              <p className="text-[12px] font-semibold text-fg-muted">
                {t("branch1Label")}
              </p>
              <p className="font-medium leading-[1.45]">{t("branch1Value")}</p>
            </div>
            <div className="pt-2 border-t border-line">
              <p className="text-[12px] font-semibold text-fg-muted">
                {t("branch2Label")}
              </p>
              <p className="font-medium leading-[1.45]">{t("branch2Value")}</p>
            </div>
          </div>
        </div>

        <div className="bg-panel-pill rounded-panel p-7 border border-line flex flex-col gap-3">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.05em] uppercase text-fg-muted">
            <PhoneIcon size={15} />
            <span>{t("directTitle")}</span>
          </div>
          <div className="flex flex-col gap-3 text-[14px]">
            <div>
              <p className="text-[12px] font-semibold text-fg-muted">
                {t("phoneLabel")}
              </p>
              <a
                href="tel:+201065056921"
                dir="ltr"
                className="inline-block font-semibold text-fg underline underline-offset-4 hover:opacity-70 transition-opacity"
              >
                01065056921
              </a>
            </div>
            <div>
              <p className="text-[12px] font-semibold text-fg-muted">
                {t("emailDirectLabel")}
              </p>
              <a
                href="mailto:atleticstore1988@gmail.com"
                dir="ltr"
                className="inline-block font-medium text-fg underline underline-offset-4 break-all hover:opacity-70 transition-opacity"
              >
                atleticstore1988@gmail.com
              </a>
            </div>
            <div>
              <p className="text-[12px] font-semibold text-fg-muted">
                {t("facebookLabel")}
              </p>
              <a
                href="https://www.facebook.com/Athleticeffect"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-medium text-fg underline underline-offset-4 hover:opacity-70 transition-opacity"
              >
                <FacebookIcon size={15} />
                <span>Athletic Store EG</span>
              </a>
            </div>
          </div>
        </div>

        <div className="bg-panel-pill rounded-panel p-7 border border-line flex flex-col gap-3">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.05em] uppercase text-fg-muted">
            <TruckIcon size={15} />
            <span>{t("deliveryTitle")}</span>
          </div>
          <p className="text-[15px] font-semibold text-fg leading-[1.45]">
            {t("deliveryLine1")}
          </p>
          <p className="text-[14px] text-fg-secondary leading-[1.55]">
            {t("deliveryLine2")}
          </p>
        </div>
      </section>
    </div>
  );
}
