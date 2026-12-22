const RECRUITER_REF_KEY = "portfolio:recruiter-ref";

export function normalizeRecruiterRef(value: string | null): string | null {
  if (!value) return null;

  const normalized = value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40)
    .replace(/-+$/g, "");

  return normalized || null;
}

export function resolveRecruiterRef(): string | null {
  if (typeof window === "undefined") return null;

  const params = new URLSearchParams(window.location.search);

  try {
    if (params.has("ref")) {
      const incomingRef = normalizeRecruiterRef(params.get("ref"));

      if (incomingRef) {
        window.sessionStorage.setItem(RECRUITER_REF_KEY, incomingRef);
      } else {
        window.sessionStorage.removeItem(RECRUITER_REF_KEY);
      }
    }

    return normalizeRecruiterRef(
      window.sessionStorage.getItem(RECRUITER_REF_KEY)
    );
  } catch {
    return normalizeRecruiterRef(params.get("ref"));
  }
}
