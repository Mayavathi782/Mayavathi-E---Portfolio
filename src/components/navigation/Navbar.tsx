"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, Download } from "lucide-react";
import {
  NAV_ITEMS,
  ROUTES,
  isNavItemActive,
  isOnboardingRoute,
} from "@/lib/navigation";
import { profileData } from "@/data/profile";
import { MayaLogo } from "@/components/common/MayaLogo";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  if (isOnboardingRoute(pathname)) {
    return null;
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          scrolled
            ? "border-b border-white/10 bg-[#090909]/95"
            : "bg-gradient-to-b from-black/85 via-black/45 to-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8 lg:px-12">
          <div className="flex items-center gap-8">
            <Link
              href={ROUTES.HOME}
              aria-label="MAYA Portfolio Home"
              className="inline-flex items-center"
            >
              <MayaLogo size="md" withWordmark />
            </Link>

            <nav aria-label="Primary navigation" className="hidden md:block">
              <ul className="flex items-center gap-6">
                {NAV_ITEMS.map((item) => {
                  const active = isNavItemActive(pathname, item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={`relative py-2 text-sm font-medium transition-colors ${
                          active
                            ? "text-white"
                            : "text-[#B3B3B3] hover:text-white"
                        }`}
                      >
                        {item.label}
                        {active ? (
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#E50914]"
                          />
                        ) : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={profileData.assets.resumePdf}
              download="Mayavathi-E-Resume.pdf"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-sm border border-white/20 bg-black/50 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:border-white/50 hover:bg-white/10"
            >
              <Download className="h-3.5 w-3.5 text-[#E50914]" />
              <span>Resume</span>
            </a>

            <Link
              href={ROUTES.PROFILES}
              aria-label="Profile selection"
              title="Profile: Maya"
              className="group inline-flex items-center gap-2 rounded-sm p-1 transition-colors hover:bg-white/10"
            >
              <span className="relative h-8 w-8 overflow-hidden rounded-sm border border-white/25 bg-black transition-colors group-hover:border-white">
                <Image
                  src={profileData.assets.portraitImage}
                  alt={profileData.profileName}
                  fill
                  sizes="32px"
                  className="object-cover object-[center_8%]"
                />
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex items-center justify-center rounded-sm p-2 text-white transition-colors hover:bg-white/10 md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        pathname={pathname}
        onClose={() => setMobileOpen(false)}
      />
    </>
  );
}
