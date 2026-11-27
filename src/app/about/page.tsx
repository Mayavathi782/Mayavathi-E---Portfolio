import type { Metadata } from "next";
import { AboutContent } from "@/components/about/AboutContent";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Mayavathi E.'s story, academic background, and interests in Full-Stack Web Development and Software Engineering.",
};

export default function AboutPage() {
  return <AboutContent />;
}
