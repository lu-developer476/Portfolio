import type { Project } from "@/types/project";

const upcomingProjectTags = ["PRÓXIMAMENTE"];

export const professionalProjects: Project[] = [
  {
    slug: "chint",
    title: "CHINT",
    year: "2024",
    description: "Sitio web reversionado con enfoque en el análisis entre la IA e interacción social en la actualidad. Desplegado en Netlify.",
    tags: ["HTML", "CSS", "UX/UI", "Netlify"],
    demo: "https://chint.netlify.app/",
  },
  {
    slug: "la-buena-mesa",
    title: "La Buena Mesa",
    year: "2026",
    description: "Single Page Application (SPA) gastronómica realizada con React y Typescript. Desplegado en Vercel.",
    tags: ["HTML", "CSS", "TypeScript", "React", "UX/UI", "Vercel"],
    demo: "https://labuenamesa.vercel.app/",
  },
  {
    slug: "gran-milla",
    title: "Gran Milla",
    year: "2026",
    description: "Single Page Application (SPA) turística realizada con React y Typescript. Desplegado con Vercel.",
    tags: ["HTML", "CSS", "TypeScript", "React", "UX/UI", "Vercel"],
    demo: "https://granmilla.vercel.app/",
  },
  {
    slug: "ascendo-crescendo",
    title: "Ascendo Crescendo",
    year: "2026",
    description: "Plataforma digital de mentoría para estudiantes, desarrolladores y profesionales del sector tecnológico. Desplegado en Wix.",
    tags: ["Mentoría", "Educación", "Tecnología", "UX/UI", "Wix"],
    demo: "https://lu-dev.wixsite.com/ascendo-crescendo",
  },
  {
    slug: "arkhe",
    title: "ARKHÉ",
    year: "2026",
    description: "Museo digital de arte y cultura que combina la experiencia interactiva y una colección diversa de obras. Desplegado en Framer.",
    tags: ["Edición Digital", "Arte Animado", "UX/UI", "Motion Design", "Framer"],
    demo: "https://arkhe-digital-musem.framer.website/",
  },
  {
    slug: "grupo-meridiano",
    title: "Grupo Meridiano",
    year: "2026",
    description: "Sitio web de bienes raíces, desarrollado para la gestión y exhibición de propiedades. Desplegado en Vercel.",
    tags: ["Inmobiliaria", "React", "Node.js", "User Experience", "UX/UI", "Vercel"],
    demo: "https://grupomeridiano.vercel.app/",
  },
  {
    slug: "gestoría-ays",
    title: "Gestoría AyS",
    year: "2026",
    description: "Sitio web oficial de consultoría y gestiones administrativas. Desplegado en Netlify.",
    tags: ["Consultora", "Asistencia y Simplicidad", "React", "Node.js", "User Experience", "UX/UI", "Netlify"],
    demo: "https://asistenciaysimplicidad.netlify.app/",
  },
  {
    slug: "carpintería-el-xeneize",
    title: "Carpintería El Xeneize",
    year: "2026",
    description: "Landing Page de servicios de carpintería. Desplegado en Lovable.",
    tags: ["Carpintería", "React", "TypeScript", "User Experience", "UX/UI", "Lovable"],
    demo: "https://carpinteriaelxeneize.lovable.app/",
  },
  {
    slug: "coming-soon",
    title: "En proceso…",
    year: "❔",
    description: "☑️ Nuevos proyectos en fase de desarrollo.",
    previewImage: "/developer-preview.svg",
    previewAlt: "Chico codeando de perfil en una computadora de escritorio",
    tags: upcomingProjectTags
  },
];
