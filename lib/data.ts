import { ExternalLink, Github } from "lucide-react";
import type { ElementType } from "react";

export type Project = {
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  /** Shown when the code is private (no public links). */
  note?: string;
  links: {
    icon: ElementType;
    label: string;
    href: string;
  }[];
};

export const projectData: Project[] = [
  {
    title: "ULTRAFLIX",
    description:
      "Plataforma de streaming completa (SPA) construída com Catalogação, favoritos, avaliações e comentários.",
    tags: ["React", "Vite", "Firebase", "Context API", "Framer Motion"],
    imageUrl: "/images/ULTRAFLIX.png",
    links: [
      {
        icon: Github,
        label: "Código",
        href: "https://github.com/Tarsis59/ultraflix-react-project",
      },
      {
        icon: ExternalLink,
        label: "Demo",
        href: "https://ultraflix-react-project.vercel.app/",
      },
    ],
  },
  {
    title: "COFRE FORTE",
    description:
      "Aplicação Full-Stack para gerenciar assinaturas com foco em usabilidade e automações e controles financeiros.",
    tags: ["React", "Next.js", "Firebase", "Tailwind", "Framer Motion"],
    imageUrl: "/images/COFRE%20FORTE.png",
    links: [
      {
        icon: Github,
        label: "Código",
        href: "https://github.com/Tarsis59/cofre-forte",
      },
      {
        icon: ExternalLink,
        label: "Demo",
        href: "https://cofre-forte-6vip.vercel.app/",
      },
    ],
  },
  {
    title: "ZENITH",
    description:
      "Plataforma de produtividade gamificada com sistema de XP, níveis, moedas, loja de temas e conquistas.",
    tags: ["React", "Next.js", "TypeScript", "Firebase", "Tailwind"],
    imageUrl: "/images/ZENITH.png",
    links: [
      {
        icon: Github,
        label: "Código",
        href: "https://github.com/Tarsis59/zenith-app-react",
      },
      {
        icon: ExternalLink,
        label: "Demo",
        href: "https://zenith-app-task.netlify.app/dashboard",
      },
    ],
  },
  {
    title: "BARREIRINHAS",
    description:
      "Centro de Comando ERP & E-Commerce Headless",
    tags: ["React", "Next.js", "Firebase", "Tailwind", "Framer Motion"],
    imageUrl: "/images/BARREIRINHAS.png",
    links: [
      {
        icon: Github,
        label: "Código",
        href: "https://github.com/Tarsis59/barreirinhas-sistema",
      },
      {
        icon: ExternalLink,
        label: "Demo",
        href: "https://barreirinhas-sistema.vercel.app/",
      },
    ],
  },
  {
    title: "Raio-X 2026",
    description:
      "Plataforma cívica com dados públicos do TSE sobre candidatos: ETL próprio e IA protegida por guardrails de neutralidade e validação antes de publicar.",
    tags: ["Next.js", "Python", "Turborepo", "Playwright", "Claude API"],
    imageUrl: "/images/RAIOX.png",
    links: [
      {
        icon: Github,
        label: "Código",
        href: "https://github.com/Tarsis59/raio-x-2026",
      },
    ],
  },
  {
    title: "Imersa 3D",
    description:
      "SaaS imobiliário em 3D: fotos viram modelos 3D, com viewer web e pipeline de otimização de malhas.",
    tags: ["Next.js", "Fastify", "Three.js", "glTF", "Turborepo"],
    imageUrl: "/images/IMERSA3D.png",
    links: [
      {
        icon: Github,
        label: "Código",
        href: "https://github.com/Tarsis59/imersa-3d",
      },
    ],
  },
  {
    title: "RunLab Analytics",
    description:
      "Dashboard de analytics para uma comunidade de 500 membros: upload de base CSV, métricas, conversas, membros e insights.",
    tags: ["Next.js", "React", "TypeScript", "Recharts", "Framer Motion"],
    imageUrl: "/images/RUNLAB.png",
    links: [
      {
        icon: Github,
        label: "Código",
        href: "https://github.com/Tarsis59/runlab-analytics",
      },
      {
        icon: ExternalLink,
        label: "Demo",
        href: "https://runlab-analytics.vercel.app/",
      },
    ],
  },
  {
    title: "AdotaPet",
    description:
      "MVP web full stack para gestão de animais para adoção: cadastro, fotos, fluxo de adoção e painel administrativo com autenticação JWT.",
    tags: ["Angular", "Spring Boot", "Java", "PostgreSQL", "Docker"],
    imageUrl: "/images/ADOTAPET.png",
    links: [
      {
        icon: Github,
        label: "Código",
        href: "https://github.com/Tarsis59/adotapet",
      },
    ],
  },
  {
    title: "ProjectHelix",
    description:
      "API de alta performance desenvolvida com arquitetura em camadas, autenticação com JWT, SignalR e integração com PostgreSQL.",
    tags: [".NET 8", "C#", "ASP.NET Core", "PostgreSQL", "SignalR"],
    imageUrl: "/images/ProjectHelix.png",
    links: [
      {
        icon: Github,
        label: "Código",
        href: "https://github.com/Tarsis59/ProjectHelix-API",
      },
    ],
  },
  {
    title: "APOSTA-SITE",
    description:
      "Análise de apostas esportivas com IA: risco, valor esperado e critério de Kelly, chatbot e app instalável, com provedor de IA reserva e exportação para LGPD.",
    tags: ["FastAPI", "PostgreSQL", "Redis", "Sentry", "Next.js"],
    imageUrl: "/images/APOSTA.png",
    note: "Código privado · demonstração em entrevista",
    links: [],
  },
  {
    title: "Chat.Interview",
    description:
      "Copiloto de entrevistas em tempo real: extensão Chrome, transcrição com Whisper e respostas em streaming em cerca de 2 segundos.",
    tags: ["Next.js", "Supabase", "Chrome MV3", "Groq"],
    imageUrl: "/images/CHATINTERVIEW.png",
    note: "Código privado · demonstração em entrevista",
    links: [],
  },
];

/** Tipo de certificado */
export type Certificate = {
  title: string;
  issuer: string;
  date: string;
  image: string;
  link: string;
};

/** Dados dos certificados */
export const certificatesData: Certificate[] = [
  {
    title: "Desenvolvimento Mobile",
    issuer: "CEPEDI",
    date: "Concluído em Dezembro de 2024",
    image: "/images/certs/CEPEDI.png",
    link: "/images/pasts/CEPEDI.pdf",
  },
    {
    title: "Projeto de Extensão BAH.IA",
    issuer: "BAH.IA",
    date: "Concluído 13/12/2024",
    image: "/images/certs/BAH.IA.png",
    link: "/images/pasts/BAH.IA.pdf",
  },
  {
    title: "MINICURSOS SINFORM",
    issuer: "Sinform",
    date: "Concluído 2023/2025",
    image: "/images/certs/SINFORM.png",
    link: "/images/certs/SINFORM 2023-2025.pdf",
  },
  {
    title: "Python AI Backend Developer",
    issuer: "DIO",
    date: "Concluído 25/06/2024",
    image: "/images/certs/DIO.png",
    link: "/images/pasts/dio.pdf",
  },
    {
    title: "Full Stack Developer",
    issuer: "Desenvolvedor.IO",
    date: "Concluído 19/08/2024",
    image: "/images/certs/DESENVOLVEDOR.IO.png",
    link: "/images/pasts/desenvolvedor.io.pdf",
  },
  {
    title: "Desenvolvimento Web Full Stack Node",
    issuer: "Digital House",
    date: "Concluído em Maio de 2024",
    image: "/images/certs/DIGITAL.png",
    link: "/images/pasts/digital.pdf",
  },
];
