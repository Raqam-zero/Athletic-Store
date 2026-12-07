import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Got a question? Fill in the form and we reply within one business day.",
};

export default function ContactPage() {
  return <ContactForm />;
}
