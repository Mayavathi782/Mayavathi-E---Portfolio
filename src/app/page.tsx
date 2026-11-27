import type { Metadata } from "next";
import { IntroExperience } from "@/components/intro/IntroExperience";

export const metadata: Metadata = {
  title: "MAYA — Cinematic Intro",
  description: "Opening cinematic experience for Mayavathi E.'s developer portfolio.",
};

export default function IntroPage() {
  return <IntroExperience />;
}
