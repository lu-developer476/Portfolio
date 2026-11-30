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
  NetlifyBrandIcon,
  NotionIcon,
  ReactIcon,
  ShopifyIcon,
  StripeIcon,
  TailwindIcon,
  VercelIcon,
  ViteIcon,
  WixIcon,
} from "@/icons";

type CompanyLogoProps = {
  slug: string;
  logoColor: string;
  logoUrl?: string;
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
  netlify: NetlifyBrandIcon,
  notion: NotionIcon,
  react: ReactIcon,
  shopify: ShopifyIcon,
  stripe: StripeIcon,
  tailwindcss: TailwindIcon,
  vercel: VercelIcon,
  vite: ViteIcon,
  wix: WixIcon,
};

export default function CompanyLogo({
  slug,
  logoColor,
  logoUrl,
  className = "h-8 w-8 object-contain",
}: CompanyLogoProps) {
  const Logo = localLogos[slug];

  if (Logo) {
    return <Logo className={className} />;
  }

  return (
    <img
      src={logoUrl ?? `https://cdn.simpleicons.org/${slug}/${logoColor}`}
      alt=""
      width="32"
      height="32"
      loading="lazy"
      decoding="async"
      className={className}
    />
  );
}
