"use client";

import React, { useState, useTransition } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import {
  continueWithEmailPassword,
  requestPasswordReset,
  sendMagicLink,
} from "@/actions/auth";
import { ArrowLeft, ReturnArrow } from "@/components/ui/Icons";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

type AuthStep = "email" | "credentials" | "reset";

function GoogleGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

function AppleGlyph() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
    </svg>
  );
}

function EyeIcon({ open }: { open: boolean }) {
  return open ? (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  ) : (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

const INPUT_CLASS =
  "w-full h-[52px] px-4 rounded-[12px] border border-line-strong bg-canvas text-[15px] text-fg outline-none transition-[border-color,box-shadow] duration-200 focus:border-fg focus:shadow-[0_0_0_1px_var(--color-ink)] placeholder:text-fg-muted";

const SOCIAL_BTN_CLASS =
  "w-full h-[50px] px-5 rounded-full border border-line-strong bg-panel text-fg text-[14px] font-medium inline-flex items-center justify-center gap-3 transition-[border-color,background-color] duration-200 hover:border-fg hover:bg-panel-pill cursor-pointer";

export function LoginView() {
  const t = useTranslations("Login");
  const [step, setStep] = useState<AuthStep>("email");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const clearFeedback = () => {
    setStatusMsg(null);
    setErrorMsg(null);
  };

  const handleEmailContinue = (e: React.FormEvent) => {
    e.preventDefault();
    clearFeedback();
    if (!email.trim() || !email.includes("@")) {
      setErrorMsg(t("invalidEmail"));
      return;
    }
    setStep("credentials");
  };

  const handleCredentialsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    clearFeedback();

    startTransition(async () => {
      const res = await continueWithEmailPassword({ email, password });
      if (!res.ok) {
        setErrorMsg(res.error ?? t("invalidEmail"));
        return;
      }
      setStatusMsg(
        res.action === "signed_up" ? t("signedUpSuccess") : t("signedInSuccess")
      );
      setPassword("");
    });
  };

  const handleMagicLink = () => {
    clearFeedback();
    startTransition(async () => {
      const res = await sendMagicLink(email);
      if (!res.ok) {
        setErrorMsg(res.error ?? t("linkError"));
        return;
      }
      setStatusMsg(t("magicLinkSent", { email: email.trim() }));
    });
  };

  const handleResetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    clearFeedback();
    startTransition(async () => {
      const res = await requestPasswordReset(email);
      if (!res.ok) {
        setErrorMsg(res.error ?? t("resetError"));
        return;
      }
      setStatusMsg(t("resetSent", { email: email.trim() }));
    });
  };

  const handleSocialClick = (provider: string) => {
    clearFeedback();
    setStatusMsg(t("oauthNotice", { provider }));
  };

  return (
    <div className="min-h-screen w-full bg-canvas text-fg flex flex-col justify-between px-6 py-7 max-[639px]:px-4 max-[639px]:py-5">
      {/* Discreet minimal utility row (no store header) */}
      <div className="w-full max-w-[1280px] mx-auto flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[13px] font-medium text-fg-muted transition-colors duration-200 hover:text-fg"
        >
          <ArrowLeft size={14} />
          <span>{t("backToStore")}</span>
        </Link>
        <ThemeToggle className="inline-flex items-center justify-center p-1 text-fg text-[22px] leading-none transition-opacity duration-200 hover:opacity-70" />
      </div>

      {/* Centered auth.on.com-style single column */}
      <section
        className="w-full max-w-[400px] mx-auto my-auto py-10 flex flex-col items-center"
        aria-labelledby="auth-heading"
      >
        <Link
          href="/"
          dir="ltr"
          data-header-logo
          className="inline-flex items-center leading-none text-[#171B40] dark:text-[#C0F20A] mb-8 transition-opacity duration-200 hover:opacity-75"
          aria-label="Athletic Home"
        >
          <BrandLogo variant="wordmark" className="h-[32px]" />
        </Link>

        {step !== "reset" ? (
          <div className="w-full">
            <h1
              id="auth-heading"
              className="text-[32px] font-semibold tracking-[-0.035em] leading-[1.12] text-fg text-center mb-3 max-[639px]:text-[28px]"
            >
              {t("title")}
            </h1>
            <p className="text-[15px] leading-[1.55] text-fg-secondary text-center mb-8">
              {step === "email" ? t("subtitle") : t("emailStepSubtitle")}
            </p>

            <AnimatePresence mode="wait">
              {step === "email" ? (
                <motion.form
                  key="email-step"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  onSubmit={handleEmailContinue}
                  className="flex flex-col gap-4"
                >
                  <label className="flex flex-col gap-2">
                    <span className="text-[13px] font-medium text-fg">
                      {t("emailLabel")}
                    </span>
                    <input
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        clearFeedback();
                      }}
                      placeholder={t("emailPlaceholder")}
                      className={INPUT_CLASS}
                    />
                  </label>

                  <button
                    type="submit"
                    className="w-full h-[52px] rounded-full bg-btn-dark text-btn-dark-fg text-[14px] font-semibold inline-flex items-center justify-center gap-2.5 transition-colors duration-200 hover:bg-btn-dark-hover cursor-pointer mt-1"
                  >
                    <span>{t("continue")}</span>
                    <ReturnArrow />
                  </button>
                </motion.form>
              ) : (
                <motion.form
                  key="credentials-step"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  onSubmit={handleCredentialsSubmit}
                  className="flex flex-col gap-4"
                >
                  {/* Locked email chip */}
                  <div className="flex items-center justify-between gap-3 h-[48px] px-4 rounded-[12px] bg-panel-pill border border-line">
                    <span
                      dir="ltr"
                      className="text-[14px] font-medium text-fg truncate"
                    >
                      {email}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        clearFeedback();
                        setStep("email");
                      }}
                      className="text-[12px] font-semibold text-fg-muted underline underline-offset-4 hover:text-fg shrink-0 cursor-pointer"
                    >
                      {t("changeEmail")}
                    </button>
                  </div>

                  <label className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-medium text-fg">
                        {t("passwordLabel")}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          clearFeedback();
                          setStep("reset");
                        }}
                        className="text-[12px] font-medium text-fg-muted underline underline-offset-4 hover:text-fg cursor-pointer"
                      >
                        {t("forgotPassword")}
                      </button>
                    </div>
                    <div className="relative flex items-center">
                      <input
                        type={showPassword ? "text" : "password"}
                        required
                        minLength={6}
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          clearFeedback();
                        }}
                        placeholder={t("passwordPlaceholder")}
                        className={`${INPUT_CLASS} pe-12`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        className="absolute end-3.5 text-fg-muted hover:text-fg inline-flex items-center justify-center p-1 cursor-pointer"
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                      >
                        <EyeIcon open={showPassword} />
                      </button>
                    </div>
                  </label>

                  <button
                    type="submit"
                    disabled={isPending}
                    className="w-full h-[52px] rounded-full bg-btn-dark text-btn-dark-fg text-[14px] font-semibold inline-flex items-center justify-center gap-2.5 transition-colors duration-200 hover:bg-btn-dark-hover disabled:opacity-65 cursor-pointer mt-1"
                  >
                    <span>{isPending ? t("submitting") : t("continue")}</span>
                    {!isPending && <ReturnArrow />}
                  </button>

                  <button
                    type="button"
                    disabled={isPending}
                    onClick={handleMagicLink}
                    className="text-[13px] font-medium text-fg-secondary underline underline-offset-4 hover:text-fg self-center py-1 cursor-pointer"
                  >
                    {t("magicLink")}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>

            {errorMsg && (
              <p
                role="alert"
                className="mt-4 py-3 px-4 rounded-[12px] bg-red-500/10 border border-red-500/25 text-[13px] text-red-600 dark:text-red-400 text-center"
              >
                {errorMsg}
              </p>
            )}

            {statusMsg && (
              <p
                role="status"
                className="mt-4 py-3 px-4 rounded-[12px] bg-panel-pill border border-line text-[13px] text-fg text-center"
              >
                {statusMsg}
              </p>
            )}

            {/* Hairline OR divider */}
            <div className="flex items-center gap-4 my-7">
              <span className="h-px flex-1 bg-line" />
              <span className="text-[11px] font-semibold tracking-[0.08em] uppercase text-fg-muted">
                {t("orDivider")}
              </span>
              <span className="h-px flex-1 bg-line" />
            </div>

            {/* Social auth pills */}
            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                className={SOCIAL_BTN_CLASS}
                onClick={() => handleSocialClick("Google")}
              >
                <GoogleGlyph />
                <span>{t("continueGoogle")}</span>
              </button>
              <button
                type="button"
                className={SOCIAL_BTN_CLASS}
                onClick={() => handleSocialClick("Apple")}
              >
                <AppleGlyph />
                <span>{t("continueApple")}</span>
              </button>
            </div>

            <p className="mt-8 text-[12px] leading-[1.6] text-fg-muted text-center">
              {t("termsPrefix")}
              <Link
                href="/legal#terms"
                className="text-fg underline underline-offset-3"
              >
                {t("termsLink")}
              </Link>
              {t("termsAnd")}
              <Link
                href="/legal#privacy"
                className="text-fg underline underline-offset-3"
              >
                {t("privacyLink")}
              </Link>
              {t("termsSuffix")}
            </p>
          </div>
        ) : (
          <motion.div
            key="reset-step"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="w-full"
          >
            <h1
              id="auth-heading"
              className="text-[30px] font-semibold tracking-[-0.035em] leading-[1.12] text-fg text-center mb-3"
            >
              {t("resetTitle")}
            </h1>
            <p className="text-[15px] leading-[1.55] text-fg-secondary text-center mb-8">
              {t("resetSubtitle")}
            </p>

            <form onSubmit={handleResetSubmit} className="flex flex-col gap-4">
              <label className="flex flex-col gap-2">
                <span className="text-[13px] font-medium text-fg">
                  {t("emailLabel")}
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearFeedback();
                  }}
                  placeholder={t("emailPlaceholder")}
                  className={INPUT_CLASS}
                />
              </label>

              <button
                type="submit"
                disabled={isPending}
                className="w-full h-[52px] rounded-full bg-btn-dark text-btn-dark-fg text-[14px] font-semibold inline-flex items-center justify-center gap-2 transition-colors duration-200 hover:bg-btn-dark-hover disabled:opacity-65 cursor-pointer mt-1"
              >
                <span>{isPending ? t("submitting") : t("sendResetLink")}</span>
              </button>
            </form>

            {errorMsg && (
              <p
                role="alert"
                className="mt-4 py-3 px-4 rounded-[12px] bg-red-500/10 border border-red-500/25 text-[13px] text-red-600 dark:text-red-400 text-center"
              >
                {errorMsg}
              </p>
            )}

            {statusMsg && (
              <p
                role="status"
                className="mt-4 py-3 px-4 rounded-[12px] bg-panel-pill border border-line text-[13px] text-fg text-center"
              >
                {statusMsg}
              </p>
            )}

            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={() => {
                  clearFeedback();
                  setStep("email");
                }}
                className="text-[13px] font-medium text-fg-secondary underline underline-offset-4 hover:text-fg cursor-pointer"
              >
                {t("backToLogin")}
              </button>
            </div>
          </motion.div>
        )}
      </section>

      {/* Empty bottom spacer to preserve clean optical vertical centering */}
      <div className="h-5" aria-hidden="true" />
    </div>
  );
}
