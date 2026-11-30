import type { Language } from "@/lib/i18n";

export type LocalizedRoute = "home" | "profile" | "contact" | "references" | "laboratory";

const ROUTE_PATHS: Record<LocalizedRoute, Record<Language, string>> = {
  home: {
    es: "/",
    en: "/en",
  },
  profile: {
    es: "/perfil",
    en: "/profile",
  },
  contact: {
    es: "/contacto",
    en: "/contact",
  },
  references: {
    es: "/referencias",
    en: "/references",
  },
  laboratory: {
    es: "/laboratorio",
    en: "/laboratory",
  },
};

function normalizePathname(pathname: string): string {
  if (pathname === "/") return "/";
  return pathname.replace(/\/+$/, "");
}

export function localizedPath(route: LocalizedRoute, language: Language): string {
  return ROUTE_PATHS[route][language];
}

export function getRouteFromPathname(pathname: string): LocalizedRoute | null {
  const normalizedPathname = normalizePathname(pathname);

  for (const [route, paths] of Object.entries(ROUTE_PATHS) as [LocalizedRoute, Record<Language, string>][]) {
    if (paths.es === normalizedPathname || paths.en === normalizedPathname) {
      return route;
    }
  }

  return null;
}

export function getLanguageFromPathname(pathname: string): Language | null {
  const route = getRouteFromPathname(pathname);
  if (!route) return null;

  return normalizePathname(pathname) === ROUTE_PATHS[route].es ? "es" : "en";
}

export function getLocalizedPathname(pathname: string, language: Language): string {
  const route = getRouteFromPathname(pathname);
  return route ? localizedPath(route, language) : pathname;
}
