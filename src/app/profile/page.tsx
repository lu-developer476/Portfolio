"use client";

import { useEffect, useRef } from "react";
import Section from "@/components/Section";
import ProjectsCarousel from "@/components/ProjectsCarousel";
import DevLabSection from "@/components/DevLabSection";
import { personalProjects } from "@/config/personalprojects";
import { independentProjects } from "@/config/independentprojects";
import { professionalProjects } from "@/config/professionalprojects";
import {
  AlpineJSIcon,
  AnimeJSIcon,
  BootstrapIcon,
  CanvaIcon,
  CapCutIcon,
  ChartJSIcon,
  ClaudeIcon,
  CSS3Icon,
  CoffeeScriptIcon,
  CropperJSIcon,
  DjangoIcon,
  DockerIcon,
  DrawIoIcon,
  ElevenLabsIcon,
  FigmaIcon,
  FirebaseIcon,
  FramerIcon,
  GeminiIcon,
  GitHubIcon,
  GitlabIcon,
  LovableIcon,
  HaxeIcon,
  HowlerJSIcon,
  HTML5Icon,
  JavaScriptIcon,
  JiraIcon,
  MatterJSIcon,
  MelonJSIcon,
  N8nIcon,
  NetlifyIcon,
  NextJSIcon,
  NodeJSIcon,
  OpenAIIcon,
  PhaserIcon,
  PlannerIcon,
  PowerBiIcon,
  PhotoshopIcon,
  PostmanIcon,
  PythonIcon,
  ReactIcon,
  RenderIcon,
  ResendIcon,
  StackBlitzIcon,
  SupabaseIcon,
  SQLIcon,
  SwiperJSIcon,
  SweetAlert2Icon,
  TailwindIcon,
  TeamsIcon,
  TrelloIcon,
  ThreeJSIcon,
  ToneJSIcon,
  TypeScriptIcon,
  V0Icon,
  VantaJSIcon,
  VercelIcon,
  WhimsicalIcon,
  WixIcon,
} from "@/icons";
import { useLanguage } from "@/lib/i18n";

type TechIconProps = {
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
  className: string;
};

const iconClassName = "w-7 h-7 word delay-0";
const delayedIconClassName = (delay: number) => `w-7 h-7 word delay-${delay}`;
const techRowClassName = "grid gap-3 sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:items-center sm:gap-5";
const iconGroupClassName = "grid w-full min-w-0 grid-cols-5 justify-items-center gap-x-1 gap-y-4 sm:gap-x-2 lg:gap-x-3";
const skillListClassName = "skills-list grid grid-cols-2 lg:grid-cols-5 gap-2 text-sm text-cyber-neonGreen/60";

function labelAnimationClass(className: string) {
  return className
    .split(" ")
    .filter((classToken) => classToken === "word" || classToken.startsWith("delay-"))
    .join(" ");
}

function iconPresentationClass(className: string) {
  return className
    .split(" ")
    .filter((classToken) => classToken !== "word" && !classToken.startsWith("delay-"))
    .join(" ");
}

function SkillLabel({ skill }: { skill: string }) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const text = textRef.current;

    if (!container || !text) return;

    const fitText = () => {
      // Reset first so each measurement starts from the original text size.
      text.style.fontSize = "";

      const availableWidth = container.clientWidth;
      const textWidth = text.scrollWidth;

      if (!availableWidth || !textWidth || textWidth <= availableWidth) return;

      const baseFontSize = Number.parseFloat(window.getComputedStyle(text).fontSize);
      const fittedFontSize = baseFontSize * (availableWidth / textWidth);

      text.style.fontSize = `${fittedFontSize}px`;
    };

    fitText();

    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(fitText) : null;

    resizeObserver?.observe(container);
    window.addEventListener("resize", fitText);

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("resize", fitText);
    };
  }, [skill]);

  return (
    <span ref={containerRef} className="block w-full min-w-0 overflow-hidden">
      <span
        ref={textRef}
        className="word delay-4 inline-block"
        style={{ whiteSpace: "nowrap", overflowWrap: "normal", wordBreak: "normal" }}
      >
        {skill}
      </span>
    </span>
  );
}

function TechIcon({ label, Icon, className }: TechIconProps) {
  const animationClassName = labelAnimationClass(className);
  const labelContainerRef = useRef<HTMLSpanElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const container = labelContainerRef.current;
    const text = labelRef.current;

    if (!container || !text) return;

    const fitLabel = () => {
      // Restore the responsive base size before measuring each time.
      text.style.fontSize = "";

      const availableWidth = container.clientWidth;
      const textWidth = text.scrollWidth;

      if (!availableWidth || !textWidth || textWidth <= availableWidth) return;

      const baseFontSize = Number.parseFloat(window.getComputedStyle(text).fontSize);
      text.style.fontSize = `${baseFontSize * (availableWidth / textWidth)}px`;
    };

    fitLabel();

    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(fitLabel) : null;

    resizeObserver?.observe(container);
    window.addEventListener("resize", fitLabel);

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("resize", fitLabel);
    };
  }, [label]);

  return (
    <span className="flex w-full min-w-0 flex-col items-center gap-1 text-center text-[0.6rem] leading-tight text-white/70 sm:text-[0.65rem]">
      <span className={animationClassName}>
        <Icon className={iconPresentationClass(className)} />
      </span>
      <span ref={labelContainerRef} className="block w-full min-w-0 overflow-hidden">
        <span
          ref={labelRef}
          className={`${animationClassName} inline-block whitespace-nowrap`}
          style={{ whiteSpace: "nowrap", overflowWrap: "normal", wordBreak: "normal" }}
        >
          {label}
        </span>
      </span>
    </span>
  );
}

export default function AboutPage() {
  const { language, t } = useLanguage();

  const techSectionTitles = {
    "Languages": t.about.languagesTitle,
    "Frameworks": t.about.frameworksTitle,
    "Libraries": t.about.librariesTitle,
    "Tools": t.about.toolsTitle,
  } as const;

  const coreStackSections = [
    {
      title: "Frontend",
      description: t.about.frontendDescription,
      items: [
        ["HTML5", HTML5Icon],
        ["CSS3", CSS3Icon],
        ["Tailwind", TailwindIcon],
        ["JavaScript", JavaScriptIcon],
        ["React", ReactIcon],
        ["TypeScript", TypeScriptIcon],
        ["Next.js", NextJSIcon],
      ],
    },
    {
      title: "Backend",
      description: t.about.backendDescription,
      items: [
        ["Firebase", FirebaseIcon],
        ["Django", DjangoIcon],
        ["Python", PythonIcon],
        ["Node.js", NodeJSIcon],
      ],
    },
    {
      title: t.about.layoutTitle,
      description: t.about.layoutDescription,
      items: [["Figma", FigmaIcon]],
    },
    {
      title: t.about.collaborativePlatformTitle,
      description: t.about.collaborativePlatformDescription,
      items: [["GitHub", GitHubIcon]],
    },
    {
      title: t.about.cloudDeploymentsTitle,
      description: t.about.cloudDeploymentsDescription,
      items: [
        ["Vercel", VercelIcon],
        ["Render", RenderIcon],
      ],
    },
    {
      title: t.about.artificialIntelligenceTitle,
      description: t.about.artificialIntelligenceDescription,
      items: [
        ["OpenAI", OpenAIIcon],
        ["Gemini", GeminiIcon],
      ],
    },
  ] satisfies {
    title: string;
    description: string;
    items: [string, React.ComponentType<{ className?: string }>][];
  }[];
  const techSections = [
    {
      title: "Languages",
      items: [
        ["CoffeeScript", CoffeeScriptIcon, iconClassName],
      ],
    },
    {
      title: "Frameworks",
      items: [
        ["Alpine.js", AlpineJSIcon, iconClassName],
        ["Bootstrap", BootstrapIcon, iconClassName],
        ["Haxe", HaxeIcon, iconClassName],
        ["Melon.js", MelonJSIcon, iconClassName],
        ["Phaser", PhaserIcon, iconClassName],
      ],
    },
    {
      title: "Libraries",
      items: [
        ["Anime.js", AnimeJSIcon, iconClassName],
        ["Chart.js", ChartJSIcon, iconClassName],
        ["Cropper.js", CropperJSIcon, iconClassName],
        ["Howler.js", HowlerJSIcon, iconClassName],
        ["Matter.js", MatterJSIcon, iconClassName],
        ["SweetAlert2", SweetAlert2Icon, iconClassName],
        ["Swiper.js", SwiperJSIcon, iconClassName],
        ["Three.js", ThreeJSIcon, iconClassName],
        ["Tone.js", ToneJSIcon, iconClassName],
        ["Vanta.js", VantaJSIcon, iconClassName],
      ],
    },
    {
function TechIcon({ label, Icon, className }: TechIconProps) {
  const animationClassName = labelAnimationClass(className);
  const labelContainerRef = useRef<HTMLSpanElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const container = labelContainerRef.current;
    const text = labelRef.current;

    if (!container || !text) return;

    const fitLabel = () => {
      // Restore the responsive base size before measuring each time.
      text.style.fontSize = "";

      const availableWidth = container.clientWidth;
      const textWidth = text.scrollWidth;

      if (!availableWidth || !textWidth || textWidth <= availableWidth) return;

      const baseFontSize = Number.parseFloat(window.getComputedStyle(text).fontSize);
      text.style.fontSize = `${baseFontSize * (availableWidth / textWidth)}px`;
    };

    fitLabel();

    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(fitLabel) : null;

    resizeObserver?.observe(container);
    window.addEventListener("resize", fitLabel);

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("resize", fitLabel);
    };
  }, [label]);

  return (
    <span className="flex w-full min-w-0 flex-col items-center gap-1 text-center text-[0.6rem] leading-tight text-white/70 sm:text-[0.65rem]">
      <span className={animationClassName}>
        <Icon className={iconPresentationClass(className)} />
      </span>
      <span ref={labelContainerRef} className="block w-full min-w-0 overflow-hidden">
        <span
          ref={labelRef}
          className={`${animationClassName} inline-block whitespace-nowrap`}
          style={{ whiteSpace: "nowrap", overflowWrap: "normal", wordBreak: "normal" }}
        >
          {label}
        </span>
      </span>
    </span>
  );
}      title: "Tools",
      items: [
        ["Canva", CanvaIcon, delayedIconClassName(3)],
        ["CapCut", CapCutIcon, delayedIconClassName(3)],
        ["Claude", ClaudeIcon, delayedIconClassName(3)],
        ["Docker", DockerIcon, delayedIconClassName(3)],
        ["draw.io", DrawIoIcon, delayedIconClassName(3)],
        ["ElevenLabs", ElevenLabsIcon, delayedIconClassName(3)],
        ["Framer", FramerIcon, delayedIconClassName(3)],
        ["GitLab", GitlabIcon, delayedIconClassName(3)],
        ["Jira", JiraIcon, delayedIconClassName(3)],
        ["Lovable", LovableIcon, delayedIconClassName(3)],
        ["n8n", N8nIcon, delayedIconClassName(3)],
        ["Netlify", NetlifyIcon, delayedIconClassName(3)],
        ["Photoshop", PhotoshopIcon, delayedIconClassName(3)],
        ["Planner", PlannerIcon, delayedIconClassName(3)],
        ["Postman", PostmanIcon, delayedIconClassName(3)],
        ["Power BI", PowerBiIcon, delayedIconClassName(3)],
        ["Resend", ResendIcon, delayedIconClassName(3)],
        ["SQL Server", SQLIcon, delayedIconClassName(3)],
        ["StackBlitz", StackBlitzIcon, delayedIconClassName(3)],
        ["Supabase", SupabaseIcon, delayedIconClassName(3)],
        ["Teams", TeamsIcon, delayedIconClassName(3)],
        ["Trello", TrelloIcon, delayedIconClassName(3)],
        ["v0", V0Icon, delayedIconClassName(3)],
        ["Whimsical", WhimsicalIcon, delayedIconClassName(3)],
        ["Wix", WixIcon, delayedIconClassName(3)],
      ],
    },
  ] satisfies { title: string; items: [string, React.ComponentType<{ className?: string }>, string][] }[];

  const sortSkills = (skills: readonly string[]) =>
    [...skills].sort((a, b) => a.localeCompare(b, language, { sensitivity: "base" }));

  const skillSections = [
    {
      icon: "💡",
      title: t.about.softSkillsTitle,
      skills: language === "es" ? t.about.softSkills : sortSkills(t.about.softSkills),
    },
    {
      icon: "💻",
      title: t.about.hardSkillsTitle,
      skills: language === "es" ? t.about.hardSkills : sortSkills(t.about.hardSkills),
    },
  ];

  return (
    <div className="space-y-14">
      <Section
        id="skills"
        title={t.about.skillsTitle}
        subtitle={t.about.skillsSubtitle}
      >
        <h3 className="mb-4 text-xl font-semibold text-cyber-gold">
          {t.about.primaryStackTitle}
        </h3>
        <div className="mb-6 overflow-hidden rounded-xl border border-cyber-neonGreen/25 bg-black/35 p-4 sm:p-5 md:p-6">
          <div key={language} className="grid gap-4 md:grid-cols-2">
            {coreStackSections.map(({ title, description, items }) => (
              <div
                key={title}
                className="min-w-0 rounded-lg border border-white/10 bg-black/30 p-3 sm:p-4"
              >
                <h4 className="text-base font-semibold text-white">{title}</h4>

                <p className="mt-1 text-xs leading-5 text-white/55">
                  {description}
                </p>

                <div
                  className={`mt-3 grid min-w-0 gap-1 ${items.length === 7 ? "grid-cols-12 xl:grid-cols-7" : items.length === 1 ? "grid-cols-1" : items.length === 2 ? "grid-cols-2" : items.length === 3 ? "grid-cols-3" : "grid-cols-4"}`}
                >
                  {items.map(([label, Icon], index) => (
                    <div
                      key={label}
                      className={`group flex min-w-0 min-h-14 flex-col items-center justify-center gap-1 rounded-md border border-white/10 bg-white/[0.025] px-0.5 py-2 text-center transition-colors duration-200 hover:border-cyber-neonGreen/40 hover:bg-cyber-neonGreen/5 ${items.length === 7 ? (index < 3 ? "col-span-4 xl:col-span-1" : "col-span-3 xl:col-span-1") : ""}`}
                    >
                      <span className="profile-tech-logo profile-tech-logo--compact" aria-hidden="true"><Icon className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110 sm:h-5 sm:w-5" /></span>
                      <span className="min-w-0 max-w-full text-[0.44rem] font-medium leading-tight text-white/80 sm:text-[0.52rem] xl:text-[0.58rem] [overflow-wrap:anywhere]">{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <h3 className="mb-4 text-xl font-semibold text-cyber-gold">
          {t.about.complementaryStackTitle}
        </h3>
        <div key={language} className="w-full max-w-full overflow-hidden rounded-xl border border-white/10 bg-black/35 p-4 sm:p-5 md:p-6 space-y-4 text-white/85 leading-7">
          {techSections.slice(0, 3).map(({ title, items }) => (
            <div key={title} className={techRowClassName}>
              <strong className="shrink-0">{techSectionTitles[title as keyof typeof techSectionTitles]}</strong>

              <div className={iconGroupClassName}>
                {items.map(([label, Icon, className]) => (
                  <TechIcon
                    key={label}
                    label={label}
                    Icon={Icon}
                    className={className}
                  />
                ))}
              </div>
            </div>
          ))}

          {techSections.slice(3).map(({ title, items }) => (
            <div key={title} className={techRowClassName}>
              <strong className="shrink-0">{techSectionTitles[title as keyof typeof techSectionTitles]}</strong>

              <div className={iconGroupClassName}>
                {items.map(([label, Icon, className]) => (
                  <TechIcon
                    key={label}
                    label={label}
                    Icon={Icon}
                    className={className}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {skillSections.map(({ icon, title, skills }, index) => (
          <div key={title}>
            <hr className={`my-6 border-t ${index ? "border-white/25" : "border-white/20"}`} />

            <div className="mt-6">
              <h3 className="text-white/90 font-semibold mb-2">
                <span className="text-lg font-semibold text-cyber-gold">{icon} {title}</span>
              </h3>

              <div key={language} className={skillListClassName}>
                {skills.map((skill) => (
                  <SkillLabel key={skill} skill={skill} />
                ))}
              </div>
            </div>
          </div>
        ))}
      </Section>

      <Section
        id="projects"
        title={t.about.projectsTitle}
        subtitle={t.about.projectsSubtitle}
      >
        <div className="space-y-10">
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-cyber-gold">
              {t.about.professionalProjectsTitle}
            </h3>
            <ProjectsCarousel expanded items={professionalProjects} />
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-cyber-gold">
              {t.about.independentProjectsTitle}
            </h3>
            <ProjectsCarousel expanded items={independentProjects} />
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-cyber-gold">
              {t.about.originalProjectsTitle}
            </h3>
            <ProjectsCarousel expanded items={personalProjects} />
          </div>
        </div>
      </Section>

      <DevLabSection />
    </div>
  );
}
