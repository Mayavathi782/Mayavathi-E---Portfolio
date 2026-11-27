import type { Metadata } from "next";
import { EducationContent } from "@/components/education/EducationContent";

export const metadata: Metadata = {
  title: "Education",
  description:
    "Academic journey of Mayavathi E. at National Engineering College, Kovilpatti and Fatima Girls Higher Secondary School, Valioor.",
};

export default function EducationPage() {
  return <EducationContent />;
}
