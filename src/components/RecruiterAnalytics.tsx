"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { resolveRecruiterRef } from "@/lib/recruiter-tracking";

type AnalyticsPayload = {
  route: string;
  path: string;
};

const VISITED_SECTIONS_KEY = "portfolio:recruiter-visited-sections";

function sendPageview(route: string, path: string): void {
  if (typeof window === "undefined") return;

  window.va =
    window.va ??
    ((event: "beforeSend" | "event" | "pageview", properties?: unknown) => {
      window.vaq = window.vaq ?? [];
      window.vaq.push([event, properties]);
    });

  const payload: AnalyticsPayload = { route, path };
  window.va("pageview", payload);
}

function getVisitedSections(): Set<string> {
  try {
    const stored = window.sessionStorage.getItem(VISITED_SECTIONS_KEY);
    const parsed: unknown = stored ? JSON.parse(stored) : [];

    return new Set(
      Array.isArray(parsed)
        ? parsed.filter((value): value is string => typeof value === "string")
        : []
    );
  } catch {
    return new Set();
  }
}

function saveVisitedSections(visited: Set<string>): void {
  try {
    window.sessionStorage.setItem(
      VISITED_SECTIONS_KEY,
      JSON.stringify(Array.from(visited))
    );
  } catch {
    // Analytics must never interfere with the portfolio experience.
  }
}

function toSectionSlug(id: string): string {
  return id
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function RecruiterAnalytics() {
  const pathname = usePathname();
  const visitedSectionsRef = useRef<Set<string> | null>(null);

  useEffect(() => {
    const ref = resolveRecruiterRef();
    const normalizedPath = pathname.replace(/\/+$/, "");
    const pagePath = ref
      ? `/ref/${ref}${normalizedPath}`
      : pathname || "/";

    sendPageview(pathname || "/", pagePath);

    if (!ref) return;

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main section[id]")
    );

    if (sections.length === 0) return;

    const visited = visitedSectionsRef.current ?? getVisitedSections();
    visitedSectionsRef.current = visited;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || entry.intersectionRatio < 0.35) return;

          const section = entry.target as HTMLElement;
          const slug = toSectionSlug(section.id);
          if (!slug) return;

          const visitKey = `${ref}:${normalizedPath || "/"}:${slug}`;
          if (visited.has(visitKey)) {
            observer.unobserve(section);
            return;
          }

          visited.add(visitKey);
          saveVisitedSections(visited);
          sendPageview(
            `${pathname || "/"}/isla/${slug}`,
            `/ref/${ref}/isla/${slug}`
          );
          observer.unobserve(section);
        });
      },
      { threshold: [0.35] }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
