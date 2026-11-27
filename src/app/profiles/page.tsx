import type { Metadata } from "next";
import { ProfileSelection } from "@/components/profile/ProfileSelection";

export const metadata: Metadata = {
  title: "Select Profile",
  description: "Select Maya's developer profile to explore the portfolio.",
};

export default function ProfilesPage() {
  return <ProfileSelection />;
}
