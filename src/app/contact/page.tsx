import type { Metadata } from "next";
import { ContactContent } from "@/components/contact/ContactContent";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Connect with Mayavathi E. via email, phone, or resume download for Full-Stack Development and Software Engineering opportunities.",
};

export default function ContactPage() {
  return <ContactContent />;
}
