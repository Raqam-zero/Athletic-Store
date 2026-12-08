import type { Metadata } from "next";
import { LoginView } from "@/features/auth/LoginView";

export const metadata: Metadata = {
  title: "Log in",
  description:
    "Log in or create a ATHLETIC account for faster checkout, live order tracking, and saved gear.",
};

export default function LoginPage() {
  return <LoginView />;
}
