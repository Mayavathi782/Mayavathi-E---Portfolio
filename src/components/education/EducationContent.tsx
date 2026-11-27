"use client";

import { useState } from "react";
import Image from "next/image";
import { Award, Calendar, Download, ExternalLink, GraduationCap, MapPin, Trophy } from "lucide-react";
import type { CertificateCategory } from "@/types";
import { educationHistory, unstopCertificates } from "@/data/education";
import { SectionHeader } from "@/components/common/SectionHeader";
import { StaggerGroup, StaggerItem } from "@/components/animations/Stagger";

type FilterOption = "All" | CertificateCategory | "PDF Available";

const FILTER_OPTIONS: FilterOption[] = [
  "All",
  "Awards & Recognition",
  "Hackathons & Coding",
  "Quizzes & Assessments",
  "PDF Available",
];

export function EducationContent() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");

  const filteredCertificates = unstopCertificates.filter((cert) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "PDF Available") return Boolean(cert.localPdfPath);
    return cert.category === activeFilter;
  });

  const pdfCount = unstopCertificates.filter((c) => Boolean(c.localPdfPath)).length;

  return (
    <main className="min-h-[100dvh] bg-[#090909] px-4 pb-20 pt-28 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl space-y-14">
        <SectionHeader
          eyebrow="Education · Academic Journey"
          title="Academic Background"
          description="Formal education in Information Technology, foundational academics, and verified competition achievements."
        />

        {/* Education Timeline Cards */}
        <StaggerGroup className="space-y-6">
          {educationHistory.map((item) => (
            <StaggerItem key={item.id}>
              <article className="card-depth rounded-md border border-white/10 bg-[#141414] p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#E50914]">
                      <GraduationCap className="h-4 w-4" />
                      <span>{item.period ?? "Schooling"}</span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-semibold text-white">
                      {item.institution}
                    </h2>
                    {item.program ? (
                      <p className="text-sm sm:text-base font-medium text-[#D4D4D4]">
                        {item.program}
                      </p>
                    ) : null}
                    <p className="inline-flex items-center gap-1.5 text-xs text-[#8C8C8C]">
                      <MapPin className="h-3.5 w-3.5 text-[#E50914]" />
                      {item.location}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {item.credentials.map((cred) => (
                      <div
                        key={cred.level}
                        className="rounded-sm border border-white/15 bg-[#090909] px-4 py-3 text-left"
                      >
                        <p className="text-[11px] uppercase tracking-wider text-[#8C8C8C]">
                          {cred.level}
                        </p>
                        <p className="mt-1 text-sm font-semibold text-white">
                          {cred.scoreLabel}:{" "}
                          <span className="text-[#E50914]">{cred.scoreValue}</span>
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>

        {/* Verified Unstop Achievements & Certifications */}
        <section
          aria-label="Achievements & Certifications"
          className="space-y-6 rounded-md border border-white/10 bg-[#141414] p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5">
                <Award className="h-5 w-5 text-[#E50914]" />
                <h2 className="text-xl sm:text-2xl font-semibold text-white">
                  Achievements & Certifications
                </h2>
              </div>
              <p className="text-sm text-[#B3B3B3]">
                {unstopCertificates.length} verified Unstop certificates ({pdfCount} official PDFs + {unstopCertificates.length - pdfCount} high-resolution certificate downloads).
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {FILTER_OPTIONS.map((option) => {
                const active = activeFilter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setActiveFilter(option)}
                    className={`rounded-sm px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                      active
                        ? "bg-[#E50914] text-white"
                        : "border border-white/15 bg-[#090909] text-[#B3B3B3] hover:border-white/35 hover:text-white"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCertificates.map((cert, index) => {
              const safeBaseName = cert.eventName.replace(/[^a-zA-Z0-9]+/g, "_");
              const downloadHref = cert.localPdfPath ?? cert.imagePath;
              const downloadFileName = cert.localPdfPath
                ? `${safeBaseName}.pdf`
                : `${safeBaseName}.jpg`;

              return (
                <article
                  key={cert.id}
                  className={`card-depth flex flex-col overflow-hidden rounded-md border ${
                    cert.distinction
                      ? "border-[#E50914]/70 bg-[#191112]"
                      : "border-white/10 bg-[#090909]"
                  }`}
                >
                  {/* Visible Certificate Preview Image */}
                  <a
                    href={cert.previewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative block aspect-[1280/875] w-full overflow-hidden border-b border-white/10 bg-[#161616]"
                  >
                    <Image
                      src={cert.imagePath}
                      alt={`${cert.certificateName} — ${cert.eventName}`}
                      fill
                      priority={index < 6}
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    {cert.distinction ? (
                      <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-sm bg-[#E50914] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow">
                        <Trophy className="h-3 w-3" />
                        <span>{cert.distinction}</span>
                      </span>
                    ) : null}
                  </a>

                  {/* Download & Visit Actions directly below the image */}
                  <div className="grid grid-cols-2 gap-2.5 border-b border-white/10 bg-[#111111] p-3">
                    <a
                      href={downloadHref}
                      download={downloadFileName}
                      className="inline-flex items-center justify-center gap-1.5 rounded-sm bg-[#E50914] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#f40612]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download</span>
                    </a>

                    <a
                      href={cert.previewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-white/20 bg-[#181818] px-3 py-2 text-xs font-semibold text-white transition-colors hover:border-white/50 hover:bg-[#242424]"
                    >
                      <ExternalLink className="h-3.5 w-3.5 text-[#E50914]" />
                      <span>Visit</span>
                    </a>
                  </div>

                  {/* Certificate Details */}
                  <div className="flex flex-1 flex-col justify-between space-y-2 p-4">
                    <div className="space-y-1">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E50914]">
                        {cert.certificateName}
                      </p>
                      <h3 className="text-sm font-semibold text-white leading-snug">
                        {cert.eventName}
                      </h3>
                      {cert.parentEvent ? (
                        <p className="text-xs text-[#B3B3B3]">{cert.parentEvent}</p>
                      ) : null}
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2 text-[11px] text-[#8C8C8C]">
                      <span className="truncate" title={cert.organization}>
                        {cert.organization}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {cert.issueDate}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
