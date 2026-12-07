"use server";

import { createSupabaseServerClient } from "@/lib/supabase/server";

export interface AuthActionResult {
  ok: boolean;
  persisted: boolean;
  action?: "signed_in" | "signed_up";
  error?: string;
}

/**
 * Unified auth.on.com-style handler: attempts sign-in first and, if no existing
 * account matches, automatically registers a new account with the same email & password.
 */
export async function continueWithEmailPassword(input: {
  email: string;
  password: string;
}): Promise<AuthActionResult> {
  const email = input.email.trim().toLowerCase();
  const password = input.password;

  if (!email || !email.includes("@")) {
    return {
      ok: false,
      persisted: false,
      error: "Please enter a valid email address.",
    };
  }
  if (!password || password.length < 6) {
    return {
      ok: false,
      persisted: false,
      error: "Password must be at least 6 characters.",
    };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return { ok: true, persisted: false, action: "signed_in" };
  }

  const signInRes = await supabase.auth.signInWithPassword({ email, password });
  if (!signInRes.error) {
    return { ok: true, persisted: true, action: "signed_in" };
  }

  // If credentials didn't match an existing user, try creating a new account automatically
  const signUpRes = await supabase.auth.signUp({ email, password });
  if (!signUpRes.error && signUpRes.data.user?.identities?.length) {
    return { ok: true, persisted: true, action: "signed_up" };
  }

  return { ok: false, persisted: false, error: signInRes.error.message };
}

export async function signInWithPassword(input: {
  email: string;
  password: string;
}): Promise<AuthActionResult> {
  const email = input.email.trim().toLowerCase();
  const password = input.password;

  if (!email || !email.includes("@")) {
    return { ok: false, persisted: false, error: "Please enter a valid email address." };
  }
  if (!password || password.length < 6) {
    return { ok: false, persisted: false, error: "Password must be at least 6 characters." };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return { ok: true, persisted: false, action: "signed_in" };
  }

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    return { ok: false, persisted: false, error: error.message };
  }

  return { ok: true, persisted: true, action: "signed_in" };
}

export async function signUpWithPassword(input: {
  name: string;
  email: string;
  password: string;
}): Promise<AuthActionResult> {
  const name = input.name.trim();
  const email = input.email.trim().toLowerCase();
  const password = input.password;

  if (!name) {
    return { ok: false, persisted: false, error: "Please enter your full name." };
  }
  if (!email || !email.includes("@")) {
    return { ok: false, persisted: false, error: "Please enter a valid email address." };
  }
  if (!password || password.length < 6) {
    return { ok: false, persisted: false, error: "Password must be at least 6 characters." };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return { ok: true, persisted: false };
  }

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: name },
    },
  });

  if (error) {
    return { ok: false, persisted: false, error: error.message };
  }

  return { ok: true, persisted: true };
}

export async function sendMagicLink(rawEmail: string): Promise<AuthActionResult> {
  const email = rawEmail.trim().toLowerCase();
  if (!email || !email.includes("@")) {
    return { ok: false, persisted: false, error: "Please enter a valid email address." };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return { ok: true, persisted: false };
  }

  const { error } = await supabase.auth.signInWithOtp({ email });
  if (error) {
    return { ok: false, persisted: false, error: error.message };
  }

  return { ok: true, persisted: true };
}

export async function requestPasswordReset(
  rawEmail: string
): Promise<AuthActionResult> {
  const email = rawEmail.trim().toLowerCase();
  if (!email || !email.includes("@")) {
    return { ok: false, persisted: false, error: "Please enter a valid email address." };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return { ok: true, persisted: false };
  }

  const { error } = await supabase.auth.resetPasswordForEmail(email);
  if (error) {
    return { ok: false, persisted: false, error: error.message };
  }

  return { ok: true, persisted: true };
}
