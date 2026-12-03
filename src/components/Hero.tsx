"use client";

import { useEffect, useMemo, useRef } from "react";
import "swiper/css";
import "swiper/css/pagination";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import ThreeBackground from "./ThreeBackground";
import KiroshiOverlay from "./KiroshiOverlay";
import { useLanguage } from "@/lib/i18n";

export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const { t } = useLanguage();

  const stats = useMemo(
    () => [
      { label: t.hero.stats.labels.performance, value: "⚙️ + 📈", hint: t.hero.stats.performance },
      { label: t.hero.stats.labels.ux, value: "🧭 + 🔎", hint: t.hero.stats.ux },
      { label: t.hero.stats.labels.backend, value: "🔐 + 🛠️ + 🌐", hint: t.hero.stats.backend },
      { label: t.hero.stats.labels.quality, value: "🧩 + ✅", hint: t.hero.stats.quality },
      { label: t.hero.stats.labels.motion, value: "🎬 + ✨", hint: t.hero.stats.motion }
    ],
    [t.hero.stats]
  );

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const { animate } = await import("animejs");
      if (cancelled) return;

      animate(titleRef.current, {
        translateY: [20, 0],
        opacity: [0, 1],
        duration: 900,
        ease: "outExpo"
      });

      animate(".hero-glow", {
        opacity: [0.12, 0.28, 0.18],
        duration: 2600,
        loop: true,
        ease: "inOutSine"
      });
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="hero-section relative isolate flex min-h-[auto] items-center overflow-hidden px-4 py-10 sm:min-h-[70vh] sm:px-6 sm:py-14 md:min-h-[75vh] md:px-10 md:py-20 lg:min-h-[80vh] lg:px-12 lg:py-24">
      <ThreeBackground />
      <KiroshiOverlay />

      {/* Glows adaptados */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-[300px] w-[300px] md:h-[420px] md:w-[420px] rounded-full bg-cyber-gold/15 blur-3xl hero-glow" />
      <div className="pointer-events-none absolute -right-24 top-0 h-[300px] w-[300px] md:h-[420px] md:w-[420px] rounded-full bg-cyber-violet/20 blur-3xl hero-glow" />

      <div className="relative z-10 w-full max-w-none min-w-0">

        <h1
          ref={titleRef}
          className="w-full max-w-full text-[clamp(1.05rem,5.2vw,2.7rem)] font-extrabold leading-[1.08] tracking-tight opacity-0 sm:text-[clamp(1.8rem,5.2vw,2.7rem)] md:text-[clamp(2rem,5.2vw,2.7rem)] lg:text-[clamp(3.75rem,5vw,7rem)]"
        >
          <span className="text-cyber-gold block whitespace-nowrap">
            {t.hero.titleGold}
          </span>
          <span className="text-white block whitespace-nowrap">
            {t.hero.titleWhite}
          </span>
        </h1>

        <p className="mt-5 w-full max-w-none break-words text-sm leading-relaxed text-white/75 sm:mt-6 sm:text-base md:text-lg lg:text-[clamp(1.125rem,1.35vw,1.75rem)]">
{t.hero.description}
        </p>

        {/* Stats: carrusel en móvil/tablet, grilla fija en desktop */}
        <div className="text-white/75 mt-8 lg:hidden">
          <Swiper
            modules={[Pagination]}
            pagination={{ clickable: true }}
            spaceBetween={14}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2.1 }
            }}
            className="!pb-10"
          >
            {stats.map((stat) => (
              <SwiperSlide key={stat.label} className="h-auto">
                <Stat label={stat.label} value={stat.value} hint={stat.hint} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="mt-8 hidden text-white/75 lg:grid lg:grid-cols-6 lg:gap-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={index < 3 ? "col-span-2" : index === 3 ? "col-span-2 col-start-2" : "col-span-2 col-start-4"}
            >
              <Stat label={stat.label} value={stat.value} hint={stat.hint} />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

function Stat({
  label,
  value,
  hint
}: {
  label: string;
  value: string;
  hint: string;
}) {
  return (
    <div className="h-full rounded-lg border border-white/10 bg-black/40 backdrop-blur-sm p-4 transition hover:border-cyber-gold/40">
      <div className="flex items-center justify-between">
        <div className="text-[10px] md:text-xs text-white/50 uppercase tracking-widest">
          {label}
        </div>
        <div className="text-base md:text-lg">{value}</div>
      </div>
      <div className="light-electric-blue mt-2 text-xs md:text-sm text-white/70 leading-snug">
        {hint}
      </div>
    </div>
  );
}
