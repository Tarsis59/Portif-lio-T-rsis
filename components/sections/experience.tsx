"use client";

import { motion, Variants } from "framer-motion";
import { Briefcase, Calendar, Sparkles } from "lucide-react";
import { SectionHeading } from "../ui/section-heading";

const experienceData = [
  {
    title: "Pesquisador em IA Aplicada (Projeto BAH.IA)",
    company: "Universidade Estadual de Santa Cruz (UESC)",
    companyUrl: "https://www.uesc.br/",
    date: "Jan de 2023 - Dez de 2023",
    description:
      "Pesquisa e implementação de modelos de Inteligência Artificial no Projeto BAH.IA, levando IA a plataformas de educação para escolas. Desenvolvimento de APIs em .NET e Python para consumo e integração de dados entre sistemas, e de soluções para processamento e automação de fluxos aplicadas a um contexto educacional real.",
    stack: [".NET", "C#", "Python"],
  },
  {
    title: "Desenvolvedor Mobile (Restic 36)",
    company: "CEPEDI",
    companyUrl: "https://www.cepedi.org.br/",
    date: "Jul de 2024 - Dez de 2024",
    description:
      "Aplicações multiplataforma em React Native, Expo e TypeScript, do levantamento de requisitos à entrega, com equipes multidisciplinares. Componentes reutilizáveis, estado com Redux, Zustand e Context API, integração com APIs REST e autenticação, e melhorias contínuas de performance e usabilidade.",
    stack: ["React Native", "Expo", "TypeScript", "Firebase"],
  },
  {
    title: "Engenheiro de Software",
    company: "CroSoften",
    companyUrl: "https://crosoften.com/",
    date: "Jan de 2025 - Dez de 2025",
    description:
      "Três frentes: Android nativo, web com Angular e qualidade, com responsabilidade sobre CI/CD e observabilidade. Módulos em Kotlin com Jetpack Compose, MVVM e sincronização off-line com tratamento de conflito; painéis Angular com APIs REST e GraphQL; estratégia de testes unitários, de UI e E2E (JUnit, MockK, Espresso, Cypress) na pipeline para reduzir regressões antes do deploy.",
    stack: ["Kotlin", "Jetpack Compose", "Angular", "GraphQL", "GitLab CI", "Sentry"],
  },
  {
    title: "AI & Software Engineer",
    company: "WiseChats",
    companyUrl: "#",
    date: "Jan de 2026 - Jun de 2026",
    description:
      "Engenharia de software e IA numa plataforma SaaS de CRM. Funcionalidades ponta a ponta em React, Next.js, Node.js e Python; serviços e APIs em NestJS e FastAPI com REST e webhooks; LLMs, LangChain, embeddings e agentes para automação de processos; modelagem e otimização de PostgreSQL e Redis, com deploy em AWS e Vercel via CI/CD.",
    stack: ["TypeScript", "Python", "NestJS", "FastAPI", "PostgreSQL", "Redis", "AWS"],
  },
  {
    title: "Engenheiro de Software",
    company: "Nogma",
    companyUrl: "#",
    date: "Set de 2026 - Atual",
    description:
      "Sistemas em produção para clientes reais, do banco ao agente de IA. CRM com agente de WhatsApp para rede de clínicas (1.868 testes automatizados, custo por resposta −70% com cache de prompt); CRM de leads para rede esportiva, em equipe (216 migrations com Row Level Security, agente correto em 19 de 20 conversas); painel de gestão de obras com assistente de IA (343 arquivos de teste, entregue em 21 fases com 2 auditorias de segurança).",
    stack: ["TypeScript", "Next.js", "NestJS", "Supabase", "n8n", "OpenAI", "Docker"],
  },
];

const sortedExperience = [...experienceData].reverse();

const itemVariants: Variants = {
  hidden: { opacity: 0, x: -48 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.22, 0.8, 0.2, 1], staggerChildren: 0.08 },
  },
};

const circleVariants: Variants = {
  hidden: { scale: 0 },
  visible: {
    scale: 1,
    transition: { duration: 0.42, ease: [0.34, 1.56, 0.64, 1] },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.52, ease: [0.22, 0.8, 0.2, 1] },
  },
};

export const Experience = () => {
  return (
    <section id="experiencia" className="w-full max-w-5xl mx-auto py-24 px-4 sm:px-6">
      <SectionHeading title="Experiência" subtitle="Minha jornada profissional" />

      {/* Each entry reveals on its own: the whole timeline is taller than a phone screen,
          so a single threshold on the container would never be reached there. */}
      <div className="relative flex flex-col mt-12">
        {/* Animated timeline line */}
        <div className="absolute left-4 top-2 bottom-0 w-0.5 -translate-x-1/2 z-0 bg-gradient-to-b from-primary/70 via-primary/35 to-primary/5" />

        {sortedExperience.map((item, i) => (
          <motion.div
            key={item.company + i}
            className="relative pl-12 mb-10 z-10"
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            {/* Circle indicator */}
            <motion.div
              className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center"
              variants={circleVariants}
            >
              <motion.div
                className="absolute w-8 h-8 bg-primary/20 rounded-full animate-ping"
                style={{ animationDuration: "3s" }}
              />
              <div className="relative w-4 h-4 bg-primary rounded-full border-4 border-background ring-2 ring-primary/30" />
            </motion.div>

            {/* Glass card */}
            <motion.div variants={cardVariants}>
              <div className="p-6 bg-white/[0.03] border border-white/[0.08] rounded-xl shadow-lg hover:border-primary/40 hover:bg-white/[0.05] transition-all duration-500 group">
                {/* Current badge */}
                {i === 0 && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/15 border border-primary/30 text-xs font-semibold text-primary mb-3">
                    <Sparkles className="h-3 w-3" />
                    Atual
                  </span>
                )}

                <h3 className="font-outfit text-xl font-bold text-foreground group-hover:text-white transition-colors duration-300">
                  {item.title}
                </h3>

                {item.companyUrl !== "#" ? (
                  <a
                    href={item.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-primary font-medium hover:underline mt-1"
                  >
                    <Briefcase className="w-4 h-4" />
                    {item.company}
                  </a>
                ) : (
                  <p className="inline-flex items-center gap-2 text-primary font-medium mt-1">
                    <Briefcase className="w-4 h-4" />
                    {item.company}
                  </p>
                )}

                <div className="flex items-center gap-2 text-sm text-foreground/50 mt-2">
                  <Calendar className="w-4 h-4" />
                  <span>{item.date}</span>
                </div>

                <p className="text-foreground/75 mt-4 text-base leading-relaxed group-hover:text-foreground/90 transition-colors duration-300">
                  {item.description}
                </p>

                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tecnologias">
                  {item.stack.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary/90"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
