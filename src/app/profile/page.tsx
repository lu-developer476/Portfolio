"use client";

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
  HowlerJSIcon,
  HTML5Icon,
  JavaScriptIcon,
  MatterJSIcon,
  MelonJSIcon,
  N8nIcon,
  NetlifyIcon,
  NextJSIcon,
  NodeJSIcon,
  OpenAIIcon,
  PhaserIcon,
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
const iconGroupClassName = "grid grid-cols-[repeat(auto-fit,minmax(4.75rem,4.75rem))] justify-start gap-x-3 gap-y-4 sm:grid-cols-[repeat(auto-fit,minmax(5rem,5rem))] sm:gap-x-4 lg:gap-x-5";
const skillListClassName = "skills-list grid grid-cols-2 md:grid-cols-3 gap-2 text-sm text-cyber-neonGreen/60";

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

function TechIcon({ label, Icon, className }: TechIconProps) {
  const animationClassName = labelAnimationClass(className);

  return (
    <span className="flex w-[4.75rem] flex-col items-center gap-1 text-center text-[0.6rem] leading-tight text-white/70 sm:w-20 sm:text-[0.65rem]">
      <span className={animationClassName}>
        <Icon className={iconPresentationClass(className)} />
      </span>
      <span className={`${animationClassName} whitespace-nowrap`}>{label}</span>
    </span>
  );
}

export default function AboutPage() {
  const { language, t } = useLanguage();

  const coreStackDescription = language === "es"
    ? "Tecnologías que utilizo de forma recurrente para desarrollar aplicaciones web, desde la interfaz hasta la lógica del servidor."
    : "Technologies I use regularly to build web applications, from the user interface to server-side logic.";

  const coreStackSections = [
    {
      title: "Frontend",
      description: language === "es"
        ? "Interfaces, componentes reutilizables y experiencias web responsive."
        : "Interfaces, reusable components, and responsive web experiences.",
      items: [
        ["React", ReactIcon],
        ["Next.js", NextJSIcon],
        ["TypeScript", TypeScriptIcon],
        ["JavaScript", JavaScriptIcon],
        ["Tailwind CSS", TailwindIcon],
      ],
    },
    {
      title: "Backend",
      description: language === "es"
        ? "Lógica de negocio, desarrollo de aplicaciones y servicios del servidor."
        : "Business logic, application development, and server-side services.",
      items: [
        ["Node.js", NodeJSIcon],
        ["Python", PythonIcon],
        ["Django", DjangoIcon],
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
        ["CSS3", CSS3Icon, iconClassName],
        ["CoffeeScript", CoffeeScriptIcon, iconClassName],
        ["HTML5", HTML5Icon, iconClassName],
        ["JavaScript", JavaScriptIcon, iconClassName],
        ["Node.js", NodeJSIcon, iconClassName],
        ["Python", PythonIcon, iconClassName],
        ["SQL Server", SQLIcon, iconClassName],
        ["TypeScript", TypeScriptIcon, iconClassName],
      ],
    },
    {
      title: "Frameworks",
      items: [
        ["Alpine.js", AlpineJSIcon, iconClassName],
        ["Bootstrap", BootstrapIcon, iconClassName],
        ["Django", DjangoIcon, iconClassName],
        ["Melon.js", MelonJSIcon, iconClassName],
        ["Next.js", NextJSIcon, iconClassName],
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
        ["React", ReactIcon, iconClassName],
        ["SweetAlert2", SweetAlert2Icon, iconClassName],
        ["Swiper.js", SwiperJSIcon, iconClassName],
        ["Tailwind", TailwindIcon, iconClassName],
        ["Three.js", ThreeJSIcon, iconClassName],
        ["Tone.js", ToneJSIcon, iconClassName],
        ["Vanta.js", VantaJSIcon, iconClassName],
      ],
    },
    {
      title: "AI",
      items: [
        ["ElevenLabs", ElevenLabsIcon, delayedIconClassName(3)],
        ["Gemini", GeminiIcon, delayedIconClassName(3)],
        ["n8n", N8nIcon, delayedIconClassName(3)],
        ["OpenAI", OpenAIIcon, delayedIconClassName(3)],
        ["v0", V0Icon, delayedIconClassName(3)],
      ],
    },
    {
      title: "Hosting & Tools",
      items: [
        ["Canva", CanvaIcon, delayedIconClassName(4)],
        ["CapCut", CapCutIcon, delayedIconClassName(4)],
        ["Docker", DockerIcon, delayedIconClassName(4)],
        ["draw.io", DrawIoIcon, delayedIconClassName(4)],
        ["Figma", FigmaIcon, delayedIconClassName(4)],
        ["Firebase", FirebaseIcon, delayedIconClassName(4)],
        ["Framer", FramerIcon, delayedIconClassName(4)],
        ["GitHub", GitHubIcon, delayedIconClassName(4)],
        ["GitLab", GitlabIcon, delayedIconClassName(4)],
        ["Netlify", NetlifyIcon, delayedIconClassName(4)],
        ["Photoshop", PhotoshopIcon, delayedIconClassName(4)],
        ["Postman", PostmanIcon, delayedIconClassName(4)],
        ["Power BI", PowerBiIcon, delayedIconClassName(4)],
        ["Render", RenderIcon, delayedIconClassName(4)],
        ["Resend", ResendIcon, delayedIconClassName(4)],
        ["StackBlitz", StackBlitzIcon, delayedIconClassName(4)],
        ["Supabase", SupabaseIcon, delayedIconClassName(4)],
        ["Vercel", VercelIcon, delayedIconClassName(4)],
        ["Whimsical", WhimsicalIcon, delayedIconClassName(4)],
        ["Wix", WixIcon, delayedIconClassName(4)],
      ],
    },
  ] satisfies { title: string; items: [string, React.ComponentType<{ className?: string }>, string][] }[];

  const skillSections = [
    { icon: "💡", title: "Soft Skills", skills: t.about.softSkills },
    { icon: "💻", title: "Hard Skills", skills: t.about.hardSkills },
  ];

  return (
    <div className="space-y-14">
      <Section
        id="skills"
        title={t.about.skillsTitle}
        subtitle={t.about.skillsSubtitle}
      >
        <div className="mb-6 overflow-hidden rounded-xl border border-cyber-neonGreen/25 bg-black/35 p-4 sm:p-5 md:p-6">
          <div className="mb-5 flex flex-col gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-1 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-cyber-neonGreen">
                01 / CORE STACK
              </p>
              <h3 className="text-xl font-semibold text-cyber-gold">Core Stack</h3>
              <p className="mt-1 max-w-3xl text-sm leading-6 text-white/70">
                {coreStackDescription}
              </p>
            </div>

            <span className="w-fit rounded-full border border-cyber-neonGreen/30 px-3 py-1 text-[0.65rem] font-semibold tracking-[0.16em] text-cyber-neonGreen">
              FULL STACK
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {coreStackSections.map(({ title, description, items }, sectionIndex) => (
              <div
                key={title}
                className="rounded-lg border border-white/10 bg-black/30 p-4 sm:p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <h4 className="text-base font-semibold text-white">{title}</h4>
                  <span className="font-mono text-xs text-cyber-neonGreen/70">
                    {String(sectionIndex + 1).padStart(2, "0")}
                  </span>
                </div>

                <p className="mt-1 text-xs leading-5 text-white/55">
                  {description}
                </p>

                <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {items.map(([label, Icon]) => (
                    <div
                      key={label}
                      className="group flex min-h-[5.5rem] flex-col items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.025] px-2 py-3 text-center transition-colors duration-200 hover:border-cyber-neonGreen/40 hover:bg-cyber-neonGreen/5"
                    >
                      <Icon className="h-8 w-8 transition-transform duration-200 group-hover:scale-110" />
                      <span className="text-xs font-medium text-white/80">{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full max-w-full overflow-hidden rounded-xl border border-white/10 bg-black/35 p-4 sm:p-5 md:p-6 space-y-4 text-white/85 leading-7">
          {techSections.slice(0, 3).map(({ title, items }) => (
            <div key={title} className={techRowClassName}>
              <strong className="shrink-0">{title}</strong>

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

          {/* Frontend */}
          <div className={techRowClassName}>
            <strong className="shrink-0">Frontend</strong>

            <span className="light-electric-blue word delay-1 min-w-0">
              {t.about.frontend}
            </span>
          </div>

          {/* Backend */}
          <div className={techRowClassName}>
            <strong className="shrink-0">Backend</strong>

            <span className="light-electric-blue word delay-2 min-w-0">
              API Design, Debugging, Email APIs, Refactoring, Web Storage
            </span>
          </div>

          {techSections.slice(3).map(({ title, items }) => (
            <div key={title} className={techRowClassName}>
              <strong className="shrink-0">{title}</strong>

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

              <div className={skillListClassName}>
                {skills.map((skill, skillIndex) => (
                  <span key={skillIndex} className="word delay-4">{skill}</span>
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
