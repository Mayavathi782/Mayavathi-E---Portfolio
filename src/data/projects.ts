import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "divesync",
    number: "01",
    title: "DiveSync",
    subtitle: "Personalized Driver Hiring Platform",
    category: "Mobility & Matching Platform",
    shortDescription: "Personalized Driver Hiring Platform",
    overview:
      "A platform that helps customers hire verified and suitable drivers for their own cars through requirement-based driver matching.",
    features: [
      "Driver profile comparison",
      "Requirement-based driver matching",
      "Driver requests and assignments",
      "Availability tracking",
      "Secure payment management",
    ],
    visual: {
      accentHex: "#E50914",
      secondaryHex: "#2A1215",
      pattern: "grid",
      genreBadge: "FEATURED SERIES · 01",
    },
  },
  {
    slug: "rescuegrid",
    number: "02",
    title: "RESCUEGRID",
    subtitle: "Emergency Response and Disaster Relief Management System",
    category: "Crisis & Relief Coordination",
    shortDescription: "Emergency Response and Disaster Relief Management System",
    overview:
      "A platform designed to manage emergency and disaster situations efficiently through real-time disaster information and priority-based incident management.",
    features: [
      "Disaster information management",
      "Priority-based incident management",
      "Hospital and shelter coordination",
      "Relief resource management",
      "Donation coordination",
    ],
    visual: {
      accentHex: "#DC2626",
      secondaryHex: "#1F1212",
      pattern: "radar",
      genreBadge: "CRISIS RESPONSE · 02",
    },
  },
  {
    slug: "air-pollution-forecasting",
    number: "03",
    title: "Air Pollution–Weather Coupled Forecasting System",
    subtitle: "Environmental Monitoring and Forecasting",
    category: "Environmental Data & Forecasting",
    shortDescription: "Environmental Monitoring and Forecasting",
    overview:
      "A system designed to monitor air pollution and weather conditions across Delhi NCR, analyze pollution levels and predict pollutant concentrations and AQI levels for the next 72 hours.",
    features: [
      "Real-time environmental monitoring",
      "Air quality analysis",
      "72-hour AQI forecasting",
      "Pollution maps",
      "Smoke-plume tracking",
      "Health-related information",
    ],
    visual: {
      accentHex: "#0EA5E9",
      secondaryHex: "#0F1B24",
      pattern: "horizon",
      genreBadge: "ENVIRONMENTAL · 03",
    },
  },
  {
    slug: "farmers-consultation-portal",
    number: "04",
    title: "Farmers Consultation Portal",
    subtitle: "Agricultural Disease Diagnosis and Farmer Support System",
    category: "AgriTech Support Platform",
    shortDescription: "Agricultural Disease Diagnosis and Farmer Support System",
    overview:
      "A digital platform designed to help farmers identify and understand common crop diseases and access agricultural knowledge.",
    features: [
      "Crop disease information",
      "Disease images and videos",
      "Suitable solution information",
      "Farmer consultation",
      "Knowledge sharing",
    ],
    visual: {
      accentHex: "#22C55E",
      secondaryHex: "#101E16",
      pattern: "botanical",
      genreBadge: "AGRITECH · 04",
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
