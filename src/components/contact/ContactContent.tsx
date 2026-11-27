"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Download, Copy, Check, Linkedin, Github, ExternalLink } from "lucide-react";
import { profileData } from "@/data/profile";
import { EASE_CINEMATIC } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SectionHeader } from "@/components/common/SectionHeader";
import { StaggerGroup, StaggerItem } from "@/components/animations/Stagger";

export function ContactContent() {
  const reducedMotion = useReducedMotion();
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard unavailable; mailto link still works directly
    }
  };

  return (
    <main className="relative min-h-[100dvh] overflow-hidden bg-[#090909] px-4 pb-20 pt-28 sm:px-8 lg:px-12">
      {/* Subtle background light effect */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-16 h-[380px] w-[380px] rounded-full bg-[#E50914]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-5xl space-y-12">
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_CINEMATIC }}
        >
          <SectionHeader
            eyebrow="Contact · Let's Connect"
            title="Start a Conversation"
            description="I'm always interested in connecting with developers, exploring opportunities and collaborating on interesting technology projects."
          />
        </motion.div>

        <StaggerGroup className="grid gap-5 md:grid-cols-3">
          {/* Email */}
          <StaggerItem>
            <div className="card-depth flex h-full flex-col justify-between rounded-md border border-white/10 bg-[#141414] p-6">
              <div>
                <Mail className="h-5 w-5 text-[#E50914]" />
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#8C8C8C]">
                  Email
                </p>
                <a
                  href={`mailto:${profileData.contact.email}`}
                  className="mt-1.5 block break-all text-base font-semibold text-white transition-colors hover:text-[#E50914]"
                >
                  {profileData.contact.email}
                </a>
              </div>

              <button
                type="button"
                onClick={() => void handleCopyEmail()}
                className="mt-5 inline-flex items-center gap-2 self-start rounded-sm border border-white/15 bg-[#090909] px-3 py-1.5 text-xs font-medium text-[#D4D4D4] transition-colors hover:border-white/40 hover:text-white"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#22C55E]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </StaggerItem>

          {/* Phone */}
          <StaggerItem>
            <div className="card-depth flex h-full flex-col justify-between rounded-md border border-white/10 bg-[#141414] p-6">
              <div>
                <Phone className="h-5 w-5 text-[#E50914]" />
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#8C8C8C]">
                  Phone
                </p>
                <a
                  href={`tel:${profileData.contact.phone.replace(/\s+/g, "")}`}
                  className="mt-1.5 block text-base font-semibold text-white transition-colors hover:text-[#E50914]"
                >
                  {profileData.contact.phone}
                </a>
              </div>
              <p className="mt-5 text-xs text-[#8C8C8C]">
                Direct call or message
              </p>
            </div>
          </StaggerItem>

          {/* Location */}
          <StaggerItem>
            <div className="card-depth flex h-full flex-col justify-between rounded-md border border-white/10 bg-[#141414] p-6">
              <div>
                <MapPin className="h-5 w-5 text-[#E50914]" />
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#8C8C8C]">
                  Location
                </p>
                <p className="mt-1.5 text-base font-semibold text-white">
                  {profileData.contact.location}
                </p>
              </div>
              <p className="mt-5 text-xs text-[#8C8C8C]">
                Open to remote & on-site opportunities
              </p>
            </div>
          </StaggerItem>
        </StaggerGroup>

        {/* Professional Profiles & Resume */}
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-md border border-white/10 bg-[#141414] p-6 sm:p-8 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B3B3B3]">
              Professional Profiles
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {profileData.contact.linkedinUrl ? (
                <a
                  href={profileData.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-between gap-2.5 rounded-sm border border-white/15 bg-[#090909] px-4 py-3 text-sm font-medium text-white transition-colors hover:border-[#E50914] hover:bg-[#1a1a1a]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Linkedin className="h-4 w-4 text-[#E50914]" />
                    <span>LinkedIn</span>
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#8C8C8C] transition-colors group-hover:text-white" />
                </a>
              ) : null}

              {profileData.contact.githubUrl ? (
                <a
                  href={profileData.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-between gap-2.5 rounded-sm border border-white/15 bg-[#090909] px-4 py-3 text-sm font-medium text-white transition-colors hover:border-[#E50914] hover:bg-[#1a1a1a]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Github className="h-4 w-4 text-[#E50914]" />
                    <span>GitHub</span>
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#8C8C8C] transition-colors group-hover:text-white" />
                </a>
              ) : null}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-md border border-white/10 bg-[#141414] p-6 sm:p-8">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E50914]">
                Closing Note
              </p>
              <p className="text-lg font-semibold text-white">
                {profileData.contact.closingPrompt}
              </p>
              <p className="text-sm text-[#B3B3B3]">
                {profileData.contact.closingCta}
              </p>
              <p className="pt-1 text-xs text-[#8C8C8C]">
                Available for: {profileData.contact.availableFor}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${profileData.contact.email}`}
                className="inline-flex items-center gap-2 rounded-sm bg-[#E50914] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#f40612]"
              >
                <Mail className="h-4 w-4" />
                <span>Send Email</span>
              </a>
              <a
                href={profileData.assets.resumePdf}
                download="Mayavathi-E-Resume.pdf"
                className="inline-flex items-center gap-2 rounded-sm border border-white/20 bg-[#090909] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/45"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
