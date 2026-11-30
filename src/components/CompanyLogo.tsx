"use client";

import type { ComponentType } from "react";
import {
  AdobeIcon,
  AppleIcon,
  AstroIcon,
  AtlassianIcon,
  FigmaIcon,
  FramerIcon,
  GitHubIcon,
  GoogleIcon,
  LinearIcon,
  MicrosoftIcon,
  MozillaIcon,
  NetlifyIcon,
  NotionIcon,
  ReactIcon,
  ShopifyIcon,
  StripeIcon,
  TailwindIcon,
  TiendanubeIcon,
  VercelIcon,
  ViteIcon,
  WixIcon,
} from "@/icons";

type CompanyLogoProps = {
  slug: string;
  className?: string;
};

type LogoComponent = ComponentType<{ className?: string }>;

const localLogos: Record<string, LogoComponent> = {
  adobe: AdobeIcon,
  apple: AppleIcon,
  astro: AstroIcon,
  atlassian: AtlassianIcon,
  figma: FigmaIcon,
  framer: FramerIcon,
  github: GitHubIcon,
  google: GoogleIcon,
  linear: LinearIcon,
  microsoft: MicrosoftIcon,
  mozilla: MozillaIcon,
  netlify: NetlifyIcon,
  notion: NotionIcon,
  react: ReactIcon,
  shopify: ShopifyIcon,
  stripe: StripeIcon,
  tailwindcss: TailwindIcon,
  nuvemshop: TiendanubeIcon,
  vercel: VercelIcon,
  vite: ViteIcon,
  wix: WixIcon,
};

export default function CompanyLogo({
  slug,
  className = "h-full w-full max-h-full max-w-full object-contain",
}: CompanyLogoProps) {
  const Logo = localLogos[slug];

  if (Logo) {
    return <Logo className={`company-logo-svg ${className}`} />;
  }

  // Unknown references stay local; known brands are mapped to their repository SVG above.
  return (
    <span
      aria-hidden="true"
      className={`flex h-full w-full items-center justify-center text-xs font-bold tracking-tight text-white/75 ${className.replace(/object-contain/g, "")}`}
    >
      {slug.slice(0, 2).toUpperCase()}
    </span>
  );
}
