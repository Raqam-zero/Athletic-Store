"use client";

import React, { useState, useTransition } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import {
  requestPasswordReset,
  sendMagicLink,
  signInWithPassword,
  signUpWithPassword,
} from "@/actions/auth";
import { ArrowLeft, ReturnArrow } from "@/components/ui/Icons";

type AuthMode = "login" | "signup";
type AuthStep = "email" | "credentials" | "reset";

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 0 0 0 10.76l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

function AppleIcon() {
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

function EyeIcon({ visible }: { visible: boolean }) {
  return visible ? (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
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
      strokeWidth="1.75"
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
  "w-full h-[52px] px-4 rounded-[10px] border border-line-strong bg-panel text-[15px] text-fg outline-none transition-[border-color,box-shadow] duration-200 focus:border-fg focus:shadow-[0_0_0_1px_var(--color-ink)] placeholder:text-fg-muted";

const PRIMARY_PILL_CLASS =
  "w-full h-[52px] rounded-full bg-btn-dark text-btn-dark-fg text-[14px] font-semibold tracking-[0.01em] inline-flex items-center justify-center gap-2 transition-[background-color,transform] duration-200 ease-[var(--ease-expo)] hover:bg-btn-dark-hover hover:-translate-y-px disabled:opacity-60";

const SOCIAL_PILL_CLASS =
  "w-full h-12 rounded-full border border-line-strong bg-panel text-fg text-[14px] font-medium inline-flex items-center justify-center gap-2.5 transition-[border-color,background-color] duration-200 hover:border-fg hover:bg-panel-pill";

export function LoginView() {
  const t = useTranslations("Login");

  const [mode, setMode] = useState<AuthMode>("login");
  const [step, setStep] = useState<AuthStep>("email");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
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
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    setStep("credentials");
  };

  const handleCredentialsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    clearFeedback();

    startTransition(async () => {
      if (mode === "login") {
        const res = await signInWithPassword({ email, password });
        if (!res.ok) {
          setErrorMsg(res.error ?? "Unable to sign in.");
          return;
        }
        setStatusMsg(t("signedInSuccess"));
        setPassword("");
      } else {
        const res = await signUpWithPassword({
          name: fullName,
          email,
          password,
        });
        if (!res.ok) {
          setErrorMsg(res.error ?? "Unable to create account.");
          return;
        }
        setStatusMsg(t("signedUpSuccess"));
        setPassword("");
      }
    });
  };

  const handleMagicLink = () => {
    clearFeedback();
    startTransition(async () => {
      const res = await sendMagicLink(email);
      if (!res.ok) {
        setErrorMsg(res.error ?? "Could not send link.");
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
        setErrorMsg(res.error ?? "Could not send reset link.");
        return;
      }
      setStatusMsg(t("resetSent", { email: email.trim() }));
    });
  };

  const handleSocialClick = (provider: "Google" | "Apple") => {
    clearFeedback();
    setStatusMsg(t("oauthNotice", { provider }));
  };

  return (
    <div className="page-wrap !pt-3 !pb-12">
      <div className="grid grid-cols-2 gap-6 min-h-[720px] items-stretch max-[1023px]:grid-cols-1 max-[1023px]:min-h-0">
        {/* Left: Ultra-clean auth.on.com-style minimal authentication column */}
        <section
          className="rounded-panel bg-panel border border-line px-10 py-10 flex flex-col justify-between max-[809px]:px-6 max-[809px]:py-8"
          aria-labelledby="auth-heading"
        >
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[13px] font-medium text-fg-muted transition-colors duration-200 hover:text-fg"
            >
              <ArrowLeft size={14} />
              <span>{t("backToStore")}</span>
            </Link>
            <Link
              href="/"
              dir="ltr"
              className="text-[22px] font-bold tracking-[-0.06em] leading-none text-fg"
              aria-label="CHALK Home"
            >
              chalk<span className="text-brand">.</span>
            </Link>
          </div>

          <div className="w-full max-w-[400px] mx-auto my-10">
            <p className="text-[11px] font-semibold tracking-[0.06em] uppercase text-fg-muted mb-3">
              {t("eyebrow")}
            </p>

            {step !== "reset" ? (
              <>
                <h1
                  id="auth-heading"
                  className="text-[38px] font-semibold tracking-[-0.04em] leading-[1.02] text-fg mb-3 max-[809px]:text-[32px]"
                >
                  {t("title")}
                </h1>
                <p className="text-[15px] leading-[1.5] text-fg-secondary mb-6">
                  {step === "email" ? t("subtitle") : t("emailStepSubtitle")}
                </p>

                {/* Mode Switcher Pill (CHALK DESIGN.md segmented track) */}
                <div
                  className="grid grid-cols-2 gap-1 p-1 rounded-[12px] bg-panel-pill mb-6"
                  role="tablist"
                  aria-label="Authentication mode"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === "login"}
                    onClick={() => {
                      setMode("login");
                      clearFeedback();
                    }}
                    className={`py-2.5 rounded-[9px] text-[13px] font-semibold transition-all duration-200 ${
                      mode === "login"
                        ? "bg-btn-dark text-btn-dark-fg"
                        : "text-fg hover:bg-panel-subtle-hover"
                    }`}
                  >
                    {t("modeLogin")}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === "signup"}
                    onClick={() => {
                      setMode("signup");
                      clearFeedback();
                    }}
                    className={`py-2.5 rounded-[9px] text-[13px] font-semibold transition-all duration-200 ${
                      mode === "signup"
                        ? "bg-btn-dark text-btn-dark-fg"
                        : "text-fg hover:bg-panel-subtle-hover"
                    }`}
                  >
                    {t("modeSignup")}
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  {step === "email" ? (
                    <motion.form
                      key="email-step"
                      onSubmit={handleEmailContinue}
                      className="flex flex-col gap-4"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <label className="flex flex-col gap-1.5">
                        <span className="text-[12px] font-semibold text-fg">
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

                      <button type="submit" className={PRIMARY_PILL_CLASS}>
                        <span>{t("continue")}</span>
                        <ReturnArrow size={14} />
                      </button>
                    </motion.form>
                  ) : (
                    <motion.form
                      key="credentials-step"
                      onSubmit={handleCredentialsSubmit}
                      className="flex flex-col gap-4"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {/* Locked email chip matching auth.on.com */}
                      <div className="flex items-center justify-between gap-3 py-3 px-4 rounded-[10px] bg-panel-pill border border-line">
                        <span className="text-[14px] font-medium text-fg truncate">
                          {email}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setStep("email");
                            clearFeedback();
                          }}
                          className="text-[12px] font-semibold text-fg-muted underline underline-offset-4 hover:text-fg shrink-0"
                        >
                          {t("changeEmail")}
                        </button>
                      </div>

                      {mode === "signup" && (
                        <label className="flex flex-col gap-1.5">
                          <span className="text-[12px] font-semibold text-fg">
                            {t("nameLabel")}
                          </span>
                          <input
                            type="text"
                            required
                            autoComplete="name"
                            value={fullName}
                            onChange={(e) => {
                              setFullName(e.target.value);
                              clearFeedback();
                            }}
                            placeholder={t("namePlaceholder")}
                            className={INPUT_CLASS}
                          />
                        </label>
                      )}

                      <label className="flex flex-col gap-1.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[12px] font-semibold text-fg">
                            {t("passwordLabel")}
                          </span>
                          {mode === "login" && (
                            <button
                              type="button"
                              onClick={() => {
                                setStep("reset");
                                clearFeedback();
                              }}
                              className="text-[12px] text-fg-muted underline underline-offset-4 hover:text-fg"
                            >
                              {t("forgotPassword")}
                            </button>
                          )}
                        </div>
                        <div className="relative">
                          <input
                            type={showPassword ? "text" : "password"}
                            required
                            minLength={6}
                            autoComplete={
                              mode === "login"
                                ? "current-password"
                                : "new-password"
                            }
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
                            className="absolute inset-y-0 end-0 px-3.5 inline-flex items-center text-fg-muted hover:text-fg"
                            aria-label={
                              showPassword ? "Hide password" : "Show password"
                            }
                          >
                            <EyeIcon visible={showPassword} />
                          </button>
                        </div>
                      </label>

                      <button
                        type="submit"
                        disabled={isPending}
                        className={PRIMARY_PILL_CLASS}
                      >
                        <span>
                          {isPending
                            ? t("submitting")
                            : mode === "login"
                              ? t("signIn")
                              : t("createAccount")}
                        </span>
                      </button>

                      {mode === "login" && (
                        <button
                          type="button"
                          disabled={isPending}
                          onClick={handleMagicLink}
                          className="text-[13px] font-medium text-fg-secondary underline underline-offset-4 hover:text-fg text-center py-1"
                        >
                          {t("magicLink")}
                        </button>
                      )}
                    </motion.form>
                  )}
                </AnimatePresence>

                {/* OR Divider + Social Auth (auth.on.com style) */}
                <div className="chalk-express-divider flex items-center gap-3 my-6 text-[11px] font-semibold tracking-[0.06em] text-fg-muted">
                  <span>{t("orDivider")}</span>
                </div>

                <div className="flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleSocialClick("Google")}
                    className={SOCIAL_PILL_CLASS}
                  >
                    <GoogleIcon />
                    <span>{t("continueGoogle")}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSocialClick("Apple")}
                    className={SOCIAL_PILL_CLASS}
                  >
                    <AppleIcon />
                    <span>{t("continueApple")}</span>
                  </button>
                </div>
              </>
            ) : (
              <motion.form
                key="reset-step"
                onSubmit={handleResetSubmit}
                className="flex flex-col gap-4"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              >
                <h1
                  id="auth-heading"
                  className="text-[34px] font-semibold tracking-[-0.04em] leading-[1.05] text-fg"
                >
                  {t("resetTitle")}
                </h1>
                <p className="text-[15px] leading-[1.5] text-fg-secondary mb-2">
                  {t("resetSubtitle")}
                </p>

                <label className="flex flex-col gap-1.5">
                  <span className="text-[12px] font-semibold text-fg">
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
                  className={PRIMARY_PILL_CLASS}
                >
                  {isPending ? t("submitting") : t("sendResetLink")}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setStep("email");
                    clearFeedback();
                  }}
                  className="text-[13px] font-medium text-fg-secondary underline underline-offset-4 hover:text-fg text-center py-1"
                >
                  {t("backToLogin")}
                </button>
              </motion.form>
            )}

            {errorMsg && (
              <p
                role="alert"
                className="mt-4 py-3 px-4 rounded-[10px] bg-red-500/10 border border-red-500/30 text-[13px] text-fg"
              >
                {errorMsg}
              </p>
            )}

            {statusMsg && (
              <p
                role="status"
                className="mt-4 py-3 px-4 rounded-[10px] bg-panel-pill border border-line text-[13px] text-fg"
              >
                {statusMsg}
              </p>
            )}
          </div>

          <p className="text-[12px] leading-[1.5] text-fg-muted text-center max-w-[380px] mx-auto">
            {t("termsPrefix")}
            <Link
              href="/legal#terms"
              className="text-fg underline underline-offset-[3px]"
            >
              {t("termsLink")}
            </Link>
            {t("termsAnd")}
            <Link
              href="/legal#privacy"
              className="text-fg underline underline-offset-[3px]"
            >
              {t("privacyLink")}
            </Link>
            {t("termsSuffix")}
          </p>
        </section>

        {/* Right: CHALK Editorial Athlete Panel */}
        <aside
          className="relative rounded-panel overflow-hidden bg-[#141414] flex flex-col justify-between p-10 min-h-[540px] max-[1023px]:hidden"
          aria-label="CHALK member benefits"
        >
          <Image
            src="/images/pages/about-01-track.jpg"
            alt="Athletes preparing on a running track in CHALK gear"
            width={1254}
            height={1254}
            priority
            sizes="48vw"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="chalk-drop-scrim absolute inset-0 z-[1]" />

          <div className="relative z-[2] self-start">
            <span className="badge-white">CHALK · 2026</span>
          </div>

          <div className="relative z-[2] flex flex-col gap-5 text-white max-w-[460px]">
            <span className="text-[11px] font-semibold tracking-[0.06em] uppercase text-white/80">
              {t("mediaEyebrow")}
            </span>
            <h2 className="type-section-h2 text-white">
              {t("mediaHeadline")}
            </h2>
            <ul className="flex flex-col gap-2.5 text-[14px] text-white/85 pt-2 border-t border-white/20">
              <li className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-brand shrink-0" />
                <span>{t("perk1")}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-brand shrink-0" />
                <span>{t("perk2")}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-brand shrink-0" />
                <span>{t("perk3")}</span>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
