import type { AppRoute, NavItem } from "@/types";

export const ROUTES = {
  INTRO: "/" as AppRoute,
  PROFILES: "/profiles" as AppRoute,
  HOME: "/home" as AppRoute,
  ABOUT: "/about" as AppRoute,
  SKILLS: "/skills" as AppRoute,
  PROJECTS: "/projects" as AppRoute,
  EXPERIENCE: "/experience" as AppRoute,
  EDUCATION: "/education" as AppRoute,
  CONTACT: "/contact" as AppRoute,
} as const;

export function getProjectDetailRoute(slug: string): string {
  return `${ROUTES.PROJECTS}/${slug}`;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: ROUTES.HOME },
  { label: "About", href: ROUTES.ABOUT },
  { label: "Skills", href: ROUTES.SKILLS },
  { label: "Projects", href: ROUTES.PROJECTS },
  { label: "Experience", href: ROUTES.EXPERIENCE },
  { label: "Education", href: ROUTES.EDUCATION },
  { label: "Contact", href: ROUTES.CONTACT },
];

export const ONBOARDING_ROUTES: ReadonlySet<string> = new Set([
  ROUTES.INTRO,
  ROUTES.PROFILES,
]);

export function isOnboardingRoute(pathname: string): boolean {
  return ONBOARDING_ROUTES.has(pathname);
}

export function isNavItemActive(pathname: string, href: string): boolean {
  if (href === ROUTES.PROJECTS) {
    return pathname === ROUTES.PROJECTS || pathname.startsWith(`${ROUTES.PROJECTS}/`);
  }
  return pathname === href;
}
