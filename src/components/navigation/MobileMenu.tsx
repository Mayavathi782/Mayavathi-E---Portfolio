"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { X, Download, User, Linkedin, Github } from "lucide-react";
import { NAV_ITEMS, ROUTES, isNavItemActive } from "@/lib/navigation";
import { profileData } from "@/data/profile";
import { EASE_CINEMATIC } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MayaLogo } from "@/components/common/MayaLogo";

interface MobileMenuProps {
  isOpen: boolean;
  pathname: string;
  onClose: () => void;
}

export function MobileMenu({ isOpen, pathname, onClose }: MobileMenuProps) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80"
          />

          {/* Slide-in Drawer */}
          <motion.nav
            initial={reducedMotion ? { opacity: 0 } : { x: "100%" }}
            animate={reducedMotion ? { opacity: 1 } : { x: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: reducedMotion ? 0.15 : 0.32, ease: EASE_CINEMATIC }}
            className="fixed inset-y-0 right-0 flex w-72 max-w-[85vw] flex-col justify-between border-l border-white/10 bg-[#090909] p-6 shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <Link href={ROUTES.HOME} onClick={onClose} aria-label="MAYA Home">
                  <MayaLogo size="sm" withWordmark />
                </Link>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation menu"
                  className="rounded-sm p-1.5 text-[#B3B3B3] transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <ul className="mt-6 space-y-1.5">
                {NAV_ITEMS.map((item) => {
                  const active = isNavItemActive(pathname, item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-center justify-between rounded-sm px-3.5 py-2.5 text-sm font-medium transition-colors ${
                          active
                            ? "bg-[#E50914]/15 text-white border-l-2 border-[#E50914]"
                            : "text-[#B3B3B3] hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="space-y-3 border-t border-white/10 pt-5">
              {profileData.contact.linkedinUrl || profileData.contact.githubUrl ? (
                <div className="grid grid-cols-2 gap-2.5">
                  {profileData.contact.linkedinUrl ? (
                    <a
                      href={profileData.contact.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 rounded-sm border border-white/15 bg-[#141414] px-3 py-2 text-xs font-medium text-white transition-colors hover:border-[#E50914]"
                    >
                      <Linkedin className="h-3.5 w-3.5 text-[#E50914]" />
                      <span>LinkedIn</span>
                    </a>
                  ) : null}
                  {profileData.contact.githubUrl ? (
                    <a
                      href={profileData.contact.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 rounded-sm border border-white/15 bg-[#141414] px-3 py-2 text-xs font-medium text-white transition-colors hover:border-[#E50914]"
                    >
                      <Github className="h-3.5 w-3.5 text-[#E50914]" />
                      <span>GitHub</span>
                    </a>
                  ) : null}
                </div>
              ) : null}
              <a
                href={profileData.assets.resumePdf}
                download="Mayavathi-E-Resume.pdf"
                className="flex w-full items-center justify-center gap-2 rounded-sm bg-[#E50914] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#f40612]"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
              <Link
                href={ROUTES.PROFILES}
                onClick={onClose}
                className="flex w-full items-center justify-center gap-2 rounded-sm border border-white/20 bg-[#141414] px-4 py-2.5 text-xs font-medium uppercase tracking-wider text-[#B3B3B3] transition-colors hover:border-white/40 hover:text-white"
              >
                <User className="h-3.5 w-3.5" />
                <span>Switch Profile</span>
              </Link>
            </div>
          </motion.nav>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
