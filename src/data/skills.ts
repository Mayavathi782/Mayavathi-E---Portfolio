import type { SkillCategory } from "@/types";

export const skillDomain = "Software Development";

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    name: "Programming Languages",
    description: "Core languages used for algorithms, problem-solving, and application logic.",
    skills: ["C", "C++", "Java", "Python"],
  },
  {
    id: "frontend",
    name: "Frontend Development",
    description: "Client-side technologies for responsive, interactive web interfaces.",
    skills: ["HTML", "CSS", "JavaScript", "React.js", "Vite"],
  },
  {
    id: "backend",
    name: "Backend Development",
    description: "Server-side frameworks for APIs, business logic, and web services.",
    skills: ["Spring Boot", "Node.js", "Express.js"],
  },
  {
    id: "databases",
    name: "Databases",
    description: "Relational and document data stores for persistent application state.",
    skills: ["MySQL", "MongoDB", "PostgreSQL", "PL/SQL"],
  },
  {
    id: "build-tools",
    name: "Build Tools",
    description: "Tooling for dependency management, bundling, and streamlined builds.",
    skills: ["Maven", "Vite"],
  },
  {
    id: "professional",
    name: "Professional Skills",
    description: "Collaborative and analytical strengths applied across engineering teams.",
    skills: ["Problem Solving", "Teamwork", "Leadership"],
  },
];
