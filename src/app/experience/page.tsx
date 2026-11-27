import type { Metadata } from "next";
import { ExperienceTimeline } from "@/components/experience/ExperienceTimeline";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Internship experience of Mayavathi E. at Alpha Business Solution Pvt. Ltd. and Prodigy Infotech.",
};

export default function ExperiencePage() {
  return <ExperienceTimeline />;
}
