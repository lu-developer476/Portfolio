"use client";

import Image from "next/image";
import { personalProjects } from "@/config/personalprojects";
import type { Project } from "@/types/project";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Swiper as SwiperInstance } from "swiper";
import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";
import { useHoverSound } from "@/lib/useHoverSound";
import { useLanguage } from "@/lib/i18n";
import ProjectFeedback from "@/components/ProjectFeedback";

type ProjectsCarouselProps = {
  expanded?: boolean;
  items?: Project[];
};

export default function ProjectsCarousel({ expanded = false, items = personalProjects }: ProjectsCarouselProps) {
  const list = expanded ? items : items.slice(0, 5);
  const { play } = useHoverSound("zoom");
  const { language, t } = useLanguage();
  const [enabledPreviews, setEnabledPreviews] = useState<Record<string, boolean>>({});
  const swiperRef = useRef<SwiperInstance | null>(null);

  return (
    <div className="relative">
      <Swiper
        onSwiper={(swiper) => { swiperRef.current = swiper; }}
        spaceBetween={24}
        slidesPerView={1}
        className="projects-arrow-carousel"
      >
      {list.map((p) => {
        const isPreviewEnabled = Boolean(enabledPreviews[p.slug]);
        const localizedTitle = language === "en"
          ? t.projects.titles[p.slug as keyof typeof t.projects.titles] ?? p.title
          : p.title;

        const CardContent = (
          <article
            className={`project-card group flex h-full flex-col overflow-hidden rounded-2xl border bg-black/40 p-6 transition-all duration-300
            ${
              p.demo
                ? "project-card-live cursor-pointer border-white/100 hover:border-cyber-neonGreen/60 hover:shadow-neonGreen hover:bg-black/50"
                : "border-white/100 hover:border-cyber-gold/40 hover:bg-black/50"
            }`}
          >
            {/* Header */}
            <div className="flex items-start justify-between">
              <h3 className="text-lg font-semibold text-cyber-gold transition group-hover:text-white">
                {localizedTitle}
              </h3>

              <span className="text-[11px] tracking-wider text-white/100 border border-white/100 px-2 py-1 rounded-md">
                {p.year}
              </span>
            </div>

            {/* Site preview */}
            {(p.demo || p.previewImage) && (
              <div className="project-preview mt-5 overflow-hidden rounded-xl border border-cyber-neonGreen/35 bg-black/70 shadow-inner shadow-cyber-neonGreen/10">
                <div className="project-preview-viewport relative bg-cyber-black">
                  {p.demo ? (
                    <iframe
                      src={p.demo}
                      title={`${t.projects.livePreview} ${localizedTitle}`}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      scrolling="no"
                      className={`project-preview-frame pointer-events-none border-0 bg-white ${
                        isPreviewEnabled ? "" : "project-preview-frame--locked"
                      }`}
                    />
                  ) : (
                    <Image
                      src={p.previewImage ?? ""}
                      alt={`${t.projects.previewOf} ${localizedTitle}`}
                      fill
                      sizes="(min-width: 768px) 520px, 85vw"
                      className="project-preview-image object-cover"
                    />
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                  {p.demo && !isPreviewEnabled && (
                    <button
                      type="button"
                      className="project-preview-enable absolute inset-0 z-10 flex items-center justify-center px-6 text-center"
                      aria-label={`${t.projects.previewOf} ${localizedTitle}`}
                      onClick={(event) => {
                        event.preventDefault();
                        event.stopPropagation();
                        setEnabledPreviews((current) => ({
                          ...current,
                          [p.slug]: true,
                        }));
                      }}
                    >
                      <span className="project-preview-enable-label rounded-full border border-cyber-neonGreen/70 bg-black/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-cyber-neonGreen shadow-neonGreen">
                        {t.projects.preview}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Description */}
            <p className="project-description light-electric-blue mt-4 text-sm leading-relaxed text-white/100">
              {language === "en"
                ? t.projects.descriptions[p.slug as keyof typeof t.projects.descriptions] ?? p.description
                : p.description}
            </p>

            {/* Tags */}
            {p.tags && p.tags.length > 0 && (
              <div className="project-tags mt-4 flex flex-wrap gap-2">
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] px-2 py-1 rounded-md border border-white/100 bg-black/60 text-white/100 transition group-hover:border-white/100"
                  >
                    {p.slug === "coming-soon"
                      ? t.projects.comingSoonTag
                      : t.projects.tags[tag] ?? tag}
                  </span>
                ))}
              </div>
            )}

            {/* Feedback controls follow the description and technology tags. */}
            {(p.demo || p.previewImage) && (
              <ProjectFeedback projectSlug={p.slug} projectTitle={localizedTitle} language={language} />
            )}
          </article>
        );

        return (
          <SwiperSlide key={p.slug}>
            {p.demo ? (
              <div
                role="link"
                tabIndex={0}
                className="block h-full"
                onMouseEnter={play}
                onClick={() => window.open(p.demo, "_blank", "noopener,noreferrer")}
                onKeyDown={(event) => {
                  if (event.target !== event.currentTarget) return;
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    window.open(p.demo, "_blank", "noopener,noreferrer");
                  }
                }}
              >
                {CardContent}
              </div>
            ) : (
              CardContent
            )}
          </SwiperSlide>
        );
      })}
      </Swiper>
      <button type="button" className="swiper-chevron-nav swiper-chevron-nav-prev" onClick={() => swiperRef.current?.slidePrev()} aria-label={language === "es" ? "Proyecto anterior" : "Previous project"}>
        <ChevronLeft size={20} strokeWidth={1.8} aria-hidden="true" />
      </button>
      <button type="button" className="swiper-chevron-nav swiper-chevron-nav-next" onClick={() => swiperRef.current?.slideNext()} aria-label={language === "es" ? "Proyecto siguiente" : "Next project"}>
        <ChevronRight size={20} strokeWidth={1.8} aria-hidden="true" />
      </button>
    </div>
  );
}
