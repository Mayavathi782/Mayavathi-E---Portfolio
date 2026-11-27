import type { Metadata } from "next";
import { SkillsUniverse } from "@/components/skills/SkillsUniverse";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Technical skills of Mayavathi E. across programming languages, frontend, backend, databases, build tools, and professional collaboration.",
};

export default function SkillsPage() {
  return <SkillsUniverse />;
}
