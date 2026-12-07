"use server";

import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export interface ContactSubmissionInput {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export interface ContactSubmissionResult {
  ok: boolean;
  persisted: boolean;
  error?: string;
}

export async function submitContactMessage(
  input: ContactSubmissionInput
): Promise<ContactSubmissionResult> {
  const name = input.name.trim();
  const email = input.email.trim().toLowerCase();
  const topic = input.topic.trim();
  const message = input.message.trim();

  if (!name || !email || !message) {
    return {
      ok: false,
      persisted: false,
      error: "Please fill in your name, email, and message.",
    };
  }

  const supabase =
    createSupabaseAdminClient() ?? (await createSupabaseServerClient());

  // Graceful preview mode when Supabase env vars are not yet configured
  if (!supabase) {
    return { ok: true, persisted: false };
  }

  const { error } = await supabase.from("contact_messages").insert({
    name,
    email,
    topic: topic || "Something else",
    message,
  });

  if (error) {
    return {
      ok: false,
      persisted: false,
      error: "Could not send your message right now. Please try again.",
    };
  }

  return { ok: true, persisted: true };
}
