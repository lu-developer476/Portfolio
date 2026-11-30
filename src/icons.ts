import { createElement } from "react";

type ExternalSvgProps = { className?: string };

function externalSvg(src: string, invertOnLight = false) {
  return function ExternalSvgIcon({ className }: ExternalSvgProps) {
    return createElement("img", {
      src,
      alt: "",
      "aria-hidden": true,
      draggable: false,
      decoding: "async",
      className: [className, invertOnLight ? "brand-logo-invert-on-light" : ""]
        .filter(Boolean)
        .join(" "),
      style: { objectFit: "contain" },
    });
  };
}

export const AdobeIcon = externalSvg("/brand-logos/adobe.svg");
export const FigmaIcon = externalSvg("/brand-logos/figma.svg");
export const FramerIcon = externalSvg("/brand-logos/framer.svg", true);
export const NotionIcon = externalSvg("/brand-logos/notion.svg", true);
export const ReactIcon = externalSvg("/brand-logos/react.svg");
export const ViteIcon = externalSvg("/brand-logos/vite.svg");

export { default as AlpineJSIcon } from "@/assets/svg/alpinejs.svg";
export { default as AnimeJSIcon } from "@/assets/svg/animejs.svg";
export { default as BootstrapIcon } from "@/assets/svg/bootstrap.svg";
export { default as CanvaIcon } from "@/assets/svg/canva.svg";
export { default as CapCutIcon } from "@/assets/svg/capcut.svg";
export { default as ChartJSIcon } from "@/assets/svg/chartjs.svg";
export { default as CoffeeScriptIcon } from "@/assets/svg/coffeescript.svg";
export { default as CropperJSIcon } from "@/assets/svg/cropperjs.svg";
export { default as CSS3Icon } from "@/assets/svg/css3.svg";
export { default as DjangoIcon } from "@/assets/svg/django.svg";
export { default as DockerIcon } from "@/assets/svg/docker.svg";
export { default as DrawIoIcon } from "@/assets/svg/draw-io.svg";
export { default as ElevenLabsIcon } from "@/assets/svg/elevenlabs.svg";
export { default as FirebaseIcon } from "@/assets/svg/firebasehosting.svg";
export { default as GeminiIcon } from "@/assets/svg/gemini.svg";
export { default as GitHubIcon } from "@/assets/svg/github.svg";
export { default as GitlabIcon } from "@/assets/svg/gitlab.svg";
export { default as HaxeIcon } from "@/assets/svg/haxe.svg";
export { default as HowlerJSIcon } from "@/assets/svg/howlerjs.svg";
export { default as HTML5Icon } from "@/assets/svg/html5.svg";
export { default as JavaScriptIcon } from "@/assets/svg/javascript.svg";
export { default as MatterJSIcon } from "@/assets/svg/matterjs.svg";
export { default as MelonJSIcon } from "@/assets/svg/melonjs.svg";
export { default as N8nIcon } from "@/assets/svg/n8n.svg";
export { default as NetlifyIcon } from "@/assets/svg/netlifyhosting.svg";
export { default as NextJSIcon } from "@/assets/svg/nextjs.svg";
export { default as NodeJSIcon } from "@/assets/svg/nodejs.svg";
export { default as OpenAIIcon } from "@/assets/svg/openai.svg";
export { default as PhaserIcon } from "@/assets/svg/phaser.svg";
export { default as PhotoshopIcon } from "@/assets/svg/adobe-photoshop.svg";
export { default as PostmanIcon } from "@/assets/svg/postman.svg";
export { default as PowerBiIcon } from "@/assets/svg/power-bi.svg";
export { default as PythonIcon } from "@/assets/svg/python.svg";
export { default as RenderIcon } from "@/assets/svg/renderhosting.svg";
export { default as ResendIcon } from "@/assets/svg/resend.svg";
export { default as StackBlitzIcon } from "@/assets/svg/stackblitz.svg";
export { default as SupabaseIcon } from "@/assets/svg/supabasehosting.svg";
export { default as SQLIcon } from "@/assets/svg/microsoft-sql-server.svg";
export { default as SweetAlert2Icon } from "@/assets/svg/sweetalert2.svg";
export { default as SwiperJSIcon } from "@/assets/svg/swiperjs.svg";
export { default as TailwindIcon } from "@/assets/svg/tailwindcss.svg";
export { default as ThreeJSIcon } from "@/assets/svg/threejs.svg";
export { default as ToneJSIcon } from "@/assets/svg/tonejs.svg";
export { default as TypeScriptIcon } from "@/assets/svg/typescript.svg";
export { default as V0Icon } from "@/assets/svg/v0.svg";
export { default as VantaJSIcon } from "@/assets/svg/vantajs.svg";
export { default as VercelIcon } from "@/assets/svg/vercelhosting.svg";
export { default as WhimsicalIcon } from "@/assets/svg/whimsical.svg";
export { default as WixIcon } from "@/assets/svg/wix.svg";

export { default as AppleIcon } from "@/assets/svg/apple.svg";
export { default as AstroIcon } from "@/assets/svg/astro.svg";
export { default as AtlassianIcon } from "@/assets/svg/atlassian.svg";
export { default as GoogleIcon } from "@/assets/svg/google.svg";
export { default as LinearIcon } from "@/assets/svg/linear.svg";
export const MicrosoftIcon = externalSvg("/brand-logos/microsoft.svg");
export { default as MozillaIcon } from "@/assets/svg/mozilla.svg";
export { default as ShopifyIcon } from "@/assets/svg/shopify.svg";
export { default as StripeIcon } from "@/assets/svg/stripe.svg";
export { default as TiendanubeIcon } from "@/assets/svg/tiendanube.svg";
