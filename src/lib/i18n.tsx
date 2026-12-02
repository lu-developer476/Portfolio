"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getLanguageFromPathname, getLocalizedPathname } from "@/lib/routes";

export type Language = "es" | "en";

const translations = {
  es: {
    languageName: "Español",
    nav: { about: "Perfil", contact: "Contacto", role: "Desarrollador Full Stack & Programador de Videojuegos", toggle: "Cambiar idioma a inglés", navigation: "Navegación", languages: "Idiomas", modes: "Modos", worldClock: "Horario mundial" },
    worldClock: {
      title: "Horario mundial",
      subtitle: "Detectado automáticamente según tu ubicación.",
      local: "Tu zona horaria",
      world: "Otras zonas del mundo"
    },
    footer: "Todos los derechos reservados • Built with React - Next.js - TypeScript - CoffeeScript - Node.js & Tailwind CSS • UX/UI Interface • Database powered by Firebase • Deployed on Vercel ®",
    hero: {
      titleGold: "Interfaces que escalan",
      titleWhite: "sin romper la experiencia",
      description: "Desarrollo productos digitales con foco en rendimiento, claridad estructural y criterio UX. Código mantenible. Feedback inmediato. Backend real listo para producción.",
      stats: {
        performance: "Core Web Vitals optimizados y render eficiente",
        ux: "Interacciones claras con validaciones en tiempo real",
        backend: "Firestore + API Routes listos para escalar",
        quality: "TypeScript, componentes reutilizables y código predecible",
        motion: "Microinteracciones y animaciones que guían sin distraer",
        labels: {
          performance: "Rendimiento",
          ux: "Experiencia de usuario",
          backend: "Backend listo",
          quality: "Calidad del código",
          motion: "Movimiento y UI"
        }
      },
      fallbackTagline: "Interfaces precisas. Arquitectura limpia. Experiencia sin fricción.",
      systemStatus: "> SISTEMA: EN LINEA • ESTADO: ACTIVO • SEÑAL: ESTABLE",
      systemVoice: "Sistema en línea. Estado activo. Señal estable."
    },
    home: {
      methodTitle: "Metodología",
      methodSubtitle: "Soy una persona curiosa y exigente conmigo mismo que, tras incursionar en éste mundo, encontró un espacio para canalizar las ideas y convertirlas en algo real, teniendo el desafío diario de resolver y mejorarse constantemente.",
      cards: [
        ["Frontend", "Interfaces modernas con Next.js y React priorizando claridad visual, estructura escalable y experiencia consistente. Trabajo con TypeScript para garantizar mantenibilidad y previsibilidad en cada componente"],
        ["UX / UI & Motion", "Diseño enfocado en usabilidad, jerarquía visual y feedback inmediato. Utilizo animaciones y microinteracciones estratégicas para guiar al usuario sin distraerlo ni sobrecargar la interfaz"],
        ["Arquitectura", "Integro backend ligeras con Firebase y API Routes en Netlify / Vercel, optimizando tiempos de desarrollo y manteniendo una base sólida para escalar funcionalidades según necesidad del proyecto"],
        ["Mentalidad de Producto", "Soluciones orientadas a resultados. Exploro herramientas y lenguajes no convencionales cuando aportan valor real al flujo de trabajo, priorizando eficiencia y claridad sobre modas pasajeras. Cada decisión técnica responde a claridad, rendimiento y experiencia del usuario final"]
      ]
    },
    about: {
      skillsTitle: "Stack tecnológico",
      skillsSubtitle: "",
      primaryStackTitle: "Principal",
      complementaryStackTitle: "Complementarios",
      frontendDescription: "Animaciones, Componentes, Interactividad, Diseño Responsivo",
      backendDescription: "API Design, Debugging, Email APIs, Refactoring, Web Storage",
      collaborativePlatformTitle: "Entorno",
      collaborativePlatformDescription: "Repositorios, control de versiones y colaboración en proyectos",
      layoutTitle: "Maquetación",
      layoutDescription: "Diseño visual, wireframes y prototipado de interfaces",
      cloudDeploymentsTitle: "Servidores Nube",
      cloudDeploymentsDescription: "Hosting, publicación y despliegue de aplicaciones",
      artificialIntelligenceTitle: "Inteligencia Artificial",
      artificialIntelligenceDescription: "Modelos generativos e integración de herramientas de IA",
      languagesTitle: "Lenguajes",
      frameworksTitle: "Frameworks",
      librariesTitle: "Bibliotecas",
      aiTitle: "IA",
      hostingToolsTitle: "Hosting y herramientas",
      softSkillsTitle: "Habilidades interpersonales",
      hardSkillsTitle: "Habilidades técnicas",
      hardSkills: ["Análisis Funcional", "Base de datos", "Diagrama de procesos", "Customer Experience", "Diseño UX/UI", "Storytelling", "User Research", "UX Writing", "Automatización de procesos", "Testing y depuración"],
      softSkills: ["Adaptabilidad", "Autonomía", "Colaboración", "Comunicación efectiva", "Organización", "Proactividad", "Resolución de problemas", "Responsabilidad", "Aprendizaje continuo", "Pensamiento crítico"],
      projectsTitle: "Proyectos desplegados",
      projectsSubtitle: "",
      professionalProjectsTitle: "Profesionales",
      independentProjectsTitle: "Independientes",
      originalProjectsTitle: "Originales"
    },
    contact: {
      title: "Contacto",
      subtitle: "Si estás buscando trabajar conmigo o tenés una idea en mente, no dudes en escribirme.",
      invite: "Te invito a conocer:",
      note: "Transformando los desafíos en nuevas oportunidades de aprendizaje y experiencias valiosas.",
      form: {
        personal: "Datos personales",
        namePlaceholder: "Nombre y apellido",
        serviceLabel: "¿Qué servicio te interesa?",
        servicePlaceholder: "Seleccioná una opción",
        services: {
          landingPage: "Landing Page",
          professionalWebsite: "Sitio Web profesional",
          onlineStore: "Catálogo o Tienda online",
          customWebApp: "Aplicación Web a medida (SPA)",
          redesign: "Rediseño y Optimización",
          customQuote: "Presupuesto personalizado",
          extras: "Opcionales y servicios adicionales",
          general: "Consulta general"
        },
        reason: "Contame más sobre tu proyecto",
        messagePlaceholder: "Contame en qué te puedo ayudar...",
        sending: "Un momento por favor...",
        submit: "Enviar",
        privacy: "Tu información será tratada de forma confidencial para responder tu mensaje.",
        successTitle: "Éxito",
        successText: "Mensaje recibido. Revisa tu casilla principal y/o Spam.",
        errorTitle: "Fallo al enviar",
        unknownError: "Error desconocido",
        retry: "Probá de nuevo en un minuto."
      }
    },
    projects: {
      preview: "Vista previa",
      livePreview: "Vista previa en vivo de",
      previewOf: "Vista previa de",
      comingSoonTag: "PRÓXIMAMENTE",
      descriptions: {
        chint: "Sitio web reversionado con enfoque en el análisis entre la IA e interacción social en la actualidad. Desplegado en Netlify.",
        "irbis-supplies": "Tienda online ficticia refactorizada de JavaScript vanilla con arquitectura modular. Desplegado en Netlify.",
        "art-syntex": "Tienda online ficticia reconstruida con base de datos integrada. Desplegado en Firebase.",
        dinosauria: "Enciclopedia de los dinosaurios ficticios más populares de la cultura moderna. Desplegado en Vercel.",
        "calcu-len": "Calculadora integral de usos múltiples. Desplegado en Vercel.",
        "calcu-lenD": "Convertidor no oficial de monedas. Desplegado en Vercel.",
        "tick-tack-toe": "Videojuego web desarrollado con Python y Django. Desplegado en Render.",
        minesweeper: "Videojuego web desarrollado con Python y Django. Desplegado en Render.",
        "la-buena-mesa": "Landing page gastronómica realizada con React y Typescript. Desplegado en Vercel.",
        "gran-milla": "SPA turística realizada con React y Typescript. Desplegado con Vercel.",
        "2048": "Videojuego web desarrollado con Python y Django. Desplegado en Render.",
        boaworm: "Videojuego web desarrollado con Python y Django. Desplegado en Render.",
        ajedrez: "Videojuego web desarrollado con Python y Django con base de datos integrada. Desplegado en Render.",
        hangman: "Videojuego web desarrollado con Python y Django con base de datos integrada. Desplegado en Render.",
        "frogger-rally": "Videojuego web desarrollado con Python y Django con base de datos integrada. Desplegado en Render.",
        "do-fu-ioh": "Videojuego web desarrollado con Python y Django con base de datos integrada. Desplegado en Render.",
        "2042": "Videojuego web desarrollado con Python y Django. Desplegado en Render.",
        "coming-soon": "☑️ Nuevos proyectos en fase de desarrollo."
      },
      titles: { ajedrez: "Ajedrez", hangman: "El Ahorcado", "coming-soon": "En proceso…" },
      tags: {
        "User Experience": "Experiencia de usuario",
        "Motion Design": "Diseño en movimiento",
      } as Record<string, string>
    }
  },
  en: {
    languageName: "English",
    nav: { about: "Profile", contact: "Contact", role: "Full Stack Developer & Videogames Programmer", toggle: "Switch language to Spanish", navigation: "Navigation", languages: "Languages", modes: "Modes", worldClock: "World clock" },
    worldClock: {
      title: "World clock",
      subtitle: "Automatically detected from your location.",
      local: "Your time zone",
      world: "Other time zones"
    },
    footer: "All rights reserved • Built with React - Next.js - TypeScript - CoffeeScript - Node.js & Tailwind CSS • UX/UI Interface • Database powered by Firebase • Deployed on Vercel ®",
    hero: {
      titleGold: "Interfaces that scale",
      titleWhite: "without breaking the experience",
      description: "I build digital products with a focus on performance, structural clarity, and thoughtful UX. Maintainable code. Immediate feedback. A production-ready backend.",
      stats: {
        performance: "Optimized Core Web Vitals and efficient rendering",
        ux: "Clear interactions with real-time validation",
        backend: "Firestore + API Routes ready to scale",
        quality: "TypeScript, reusable components, and predictable code",
        motion: "Microinteractions and animations that guide without distracting",
        labels: {
          performance: "Performance",
          ux: "User Experience",
          backend: "Backend Ready",
          quality: "Code Quality",
          motion: "Motion & UI"
        }
      },
      fallbackTagline: "Precise interfaces. Clean architecture. Frictionless experience.",
      systemStatus: "> SYSTEM: ONLINE • STATUS: DEPLOYED • SIGNAL: STABLE",
      systemVoice: "System online. Status deployed. Signal stable."
    },
    home: {
      methodTitle: "Methodology",
      methodSubtitle: "I am curious and hold myself to high standards. After discovering this field, I found a place to channel ideas and turn them into something real—facing the daily challenge of solving problems and continually improving.",
      cards: [
        ["Frontend", "Modern interfaces with Next.js and React, prioritizing visual clarity, scalable structure, and a consistent experience. I use TypeScript to ensure maintainability and predictability in every component."],
        ["UX / UI & Motion", "Design focused on usability, visual hierarchy, and immediate feedback. I use strategic animations and microinteractions to guide users without distracting or overloading the interface."],
        ["Architecture", "I integrate lightweight backends with Firebase and API Routes on Netlify and Vercel, streamlining development while maintaining a solid foundation that can scale with each project's needs."],
        ["Product Mindset", "Results-oriented solutions. I explore unconventional tools and languages when they add real value to the workflow, prioritizing efficiency and clarity over passing trends. Every technical decision supports clarity, performance, and the end-user experience."]
      ]
    },
    about: {
      skillsTitle: "Technology Stack",
      skillsSubtitle: "",
      primaryStackTitle: "Core Stack",
      complementaryStackTitle: "Complementary Stack",
      frontendDescription: "Animations, Components, Interactivity, Responsive Design",
      backendDescription: "API Design, Debugging, Email APIs, Refactoring, Web Storage",
      collaborativePlatformTitle: "Environment",
      collaborativePlatformDescription: "Repositories, version control, and project collaboration",
      layoutTitle: "Layout",
      layoutDescription: "Visual design, wireframes, and interface prototyping",
      cloudDeploymentsTitle: "Cloud Servers",
      cloudDeploymentsDescription: "Application hosting, publishing, and deployment",
      artificialIntelligenceTitle: "Artificial Intelligence",
      artificialIntelligenceDescription: "Generative models and AI tool integrations",
      languagesTitle: "Languages",
      frameworksTitle: "Frameworks",
      librariesTitle: "Libraries",
      aiTitle: "AI",
      hostingToolsTitle: "Hosting & Tools",
      softSkillsTitle: "Soft Skills",
      hardSkillsTitle: "Technical Skills",
      hardSkills: ["Functional Analysis", "Database", "Process Diagrams", "Customer Experience", "UX/UI Design", "Storytelling", "User Research", "UX Writing", "Process Automation", "Testing & Debugging"],
      softSkills: ["Adaptability", "Autonomy", "Collaboration", "Effective Communication", "Organization", "Proactivity", "Problem Solving", "Accountability", "Continuous Learning", "Critical Thinking"],
      projectsTitle: "Completed work",
      projectsSubtitle: "The result of understanding, creating, adapting, and refining… ready to be explored.",
      professionalProjectsTitle: "Professional",
      independentProjectsTitle: "Independent Games",
      originalProjectsTitle: "Originals"
    },
    contact: {
      title: "Contact",
      subtitle: "If you would like to work with me or have an idea in mind, feel free to get in touch.",
      invite: "You can also find me on:",
      note: "Transforming challenges into new learning opportunities and valuable experiences.",
      form: {
        personal: "Personal information",
        namePlaceholder: "Full name",
        serviceLabel: "Which service are you interested in?",
        servicePlaceholder: "Choose an option",
        services: {
          landingPage: "Landing Page",
          professionalWebsite: "Professional Website",
          onlineStore: "Catalog or Online Store",
          customWebApp: "Single Page Application (SPA)",
          redesign: "Redesign and Optimization",
          customQuote: "Custom quote",
          extras: "Optional and additional services",
          general: "General inquiry"
        },
        reason: "Tell me more about your project",
        messagePlaceholder: "Tell me how I can help you...",
        sending: "Sending...",
        submit: "Send",
        privacy: "Your information will be kept confidential and used only to respond to your message.",
        successTitle: "Success",
        successText: "Message received. Please check your inbox and spam folder.",
        errorTitle: "Failed to send",
        unknownError: "Unknown error",
        retry: "Try again in one minute."
      }
    },
    projects: {
      preview: "Preview",
      livePreview: "Live preview of",
      previewOf: "Preview of",
      comingSoonTag: "COMING SOON",
      descriptions: {
        chint: "Redesigned website exploring the relationship between AI and social interaction today. Deployed on Netlify.",
        "irbis-supplies": "Fictional online store refactored from vanilla JavaScript with modular architecture. Deployed on Netlify.",
        "art-syntex": "Fictional online store rebuilt with an integrated database. Deployed on Firebase.",
        dinosauria: "Encyclopedia of popular dinosaurs from modern fiction and culture. Deployed on Vercel.",
        "calcu-len": "Comprehensive multi-purpose calculator. Deployed on Vercel.",
        "calcu-lenD": "Unofficial currency converter. Deployed on Vercel.",
        "tick-tack-toe": "Web-based game developed with Python and Django. Deployed on Render.",
        minesweeper: "Web-based game developed with Python and Django. Deployed on Render.",
        "la-buena-mesa": "Restaurant landing page built with React and TypeScript. Deployed on Vercel.",
        "gran-milla": "Tourism-focused SPA built with React and TypeScript. Deployed on Vercel.",
        "ascendo-crescendo": "Digital mentoring platform for students, developers, and technology professionals. Deployed on Wix.",
        arkhe: "Digital art and culture museum combining an interactive experience with a diverse collection of works. Deployed on Framer.",
        "2048": "Web-based game developed with Python and Django. Deployed on Render.",
        boaworm: "Web-based game developed with Python and Django. Deployed on Render.",
        ajedrez: "Web-based game developed with Python and Django. Deployed on Render.",
        "monster-duelists": "Web-based game developed with Python and Django. Deployed on Render.",
        hangman: "Web-based game developed with Python and Django. Deployed on Render.",
        "jumping-frogger": "Web-based game developed with Python and Django. Deployed on Render.",
        "bunny-quest": "Web-based game developed with Python and Django. Deployed on Render.",
        "paper-duck": "Web-based game developed with Python and Django. Deployed on Render.",
        "otter-rescue": "Web-based game developed with Python and Django. Deployed on Render.",
        "frogger-rally": "Web video game developed with Python and Django with an integrated database. Deployed on Render.",
        "do-fu-ioh": "Web video game developed with Python and Django with an integrated database. Deployed on Render.",
        "2042": "Web-based game developed with Python and Django. Deployed on Render.",
        "grupo-meridiano": "Real estate website built to manage and showcase property listings. Deployed on Vercel.",
        "gestoría-ays": "Official website for consulting and administrative services. Deployed on Netlify.",
        "coming-soon": "☑️ New projects currently in development."
      },
      titles: { ajedrez: "Chess", hangman: "Hangman", "coming-soon": "In progress…" },
      tags: {
        "Mentoría": "Mentoring",
        "Educación": "Education",
        "Tecnología": "Technology",
        "Edición Digital": "Digital Editing",
        "Arte Animado": "Animated Art",
        "Inmobiliaria": "Real Estate",
        "Consultora": "Consulting",
        "Asistencia y Simplicidad": "Assistance and Simplicity"
      } as Record<string, string>
    }
  }
} as const;

type Translation = (typeof translations)[Language];

type LanguageContextValue = {
  language: Language;
  toggleLanguage: () => void;
  t: Translation;
};

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [language, setLanguage] = useState<Language>(() => getLanguageFromPathname(pathname) ?? "es");

  // The URL is the source of truth. This also makes direct links and browser
  // back/forward navigation restore the language represented by the route.
  useEffect(() => {
    const routeLanguage = getLanguageFromPathname(pathname);
    if (!routeLanguage) return;

    setLanguage(routeLanguage);
    try {
      window.localStorage.setItem("portfolio-language", routeLanguage);
    } catch {
      // Routing still determines the language when storage is unavailable.
    }
  }, [pathname]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      toggleLanguage: () => {
        const nextLanguage = language === "es" ? "en" : "es";
        setLanguage(nextLanguage);

        try {
          window.localStorage.setItem("portfolio-language", nextLanguage);
        } catch {
          // The language still changes for the current session.
        }

        const nextPathname = getLocalizedPathname(pathname, nextLanguage);
        if (nextPathname !== pathname) {
          const suffix = `${window.location.search}${window.location.hash}`;
          router.push(`${nextPathname}${suffix}`);
        }
      },
      t: translations[language]
    }),
    [language, pathname, router]
  );

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }

  return context;
}
