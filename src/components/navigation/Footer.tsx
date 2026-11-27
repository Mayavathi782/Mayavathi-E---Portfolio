"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS, ROUTES, isOnboardingRoute } from "@/lib/navigation";
import { profileData } from "@/data/profile";
import { MayaLogo } from "@/components/common/MayaLogo";

export function Footer() {
  const pathname = usePathname();

  if (isOnboardingRoute(pathname)) {
    return null;
  }

  return (
    <footer className="border-t border-white/10 bg-[#090909] px-4 py-12 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <Link href={ROUTES.HOME} className="inline-flex items-center">
            <MayaLogo size="sm" withWordmark />
          </Link>
          <p className="text-xs text-[#8C8C8C]">
            {profileData.fullName} · {profileData.headlineRole} · {profileData.contact.location}
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#B3B3B3]">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={ROUTES.PROFILES}
                className="transition-colors hover:text-white"
              >
                Profiles
              </Link>
            </li>
            {profileData.contact.linkedinUrl ? (
              <li>
                <a
                  href={profileData.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#E50914]"
                >
                  LinkedIn
                </a>
              </li>
            ) : null}
            {profileData.contact.githubUrl ? (
              <li>
                <a
                  href={profileData.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#E50914]"
                >
                  GitHub
                </a>
              </li>
            ) : null}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
