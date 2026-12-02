"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { CheckCircle2, Users } from "lucide-react";
import type { MouseEvent } from "react";
import { SectionHeading } from "../ui/section-heading";

type Case = {
  title: string;
  client: string;
  team?: boolean;
  problem: string;
  solution: string;
  metric: { value: string; label: string };
  results: string[];
  flow: string[];
  stack: string[];
};

// Client work at Nogma. No client names, people or infrastructure identifiers.
const cases: Case[] = [
  {
    title: "CRM e agente de WhatsApp para rede de clínicas",
    client: "Rede de clínicas · 2 unidades",
    problem:
      "Atendimento e agendamento por WhatsApp feitos à mão, com conflito de horários entre equipes e respostas lentas fora do expediente.",
    solution:
      "CRM com agenda única e um agente que conversa, consulta horários livres e agenda sozinho. API em NestJS com Drizzle, web em Next.js 16 e PostgreSQL com Row Level Security, em VPS com Docker Swarm e Traefik.",
    metric: { value: "−70%", label: "custo por resposta com cache de prompt" },
    results: [
      "1.868 testes automatizados",
      "Replay de 197 conversas reais avaliadas por um juiz LLM",
      "Agenda à prova de conflito garantida no próprio banco",
    ],
    flow: ["WhatsApp", "Webhook", "Agente IA", "Banco", "Resposta"],
    stack: ["NestJS", "Drizzle", "Next.js 16", "PostgreSQL", "Redis", "OpenAI", "Docker Swarm"],
  },
  {
    title: "CRM de leads com agente no n8n para rede esportiva",
    client: "Rede esportiva · 5 unidades",
    team: true,
    problem: "Leads chegando pelo WhatsApp em cinco unidades, sem funil único nem visão de quem respondeu o quê.",
    solution:
      "Inbox de WhatsApp, funil em kanban e módulo de campeonatos em Next.js 15 no Cloudflare Workers, com Supabase e um agente orquestrado no n8n com filas, retries e alerta de falha.",
    metric: { value: "19/20", label: "conversas corretas a US$ 0,0007 por resposta" },
    results: [
      "216 migrations com Row Level Security por papel",
      "Cerca de 1.000 casos de teste e CI com smoke test",
      "Consumo de banda do banco corrigido após diagnóstico de ~900 MB/dia",
    ],
    flow: ["Lead", "HMAC", "n8n + filas", "Funil", "Equipe"],
    stack: ["Next.js 15", "Cloudflare Workers", "Supabase", "n8n", "WhatsApp Cloud API", "Vitest"],
  },
  {
    title: "Painel de gestão de obras com assistente de IA",
    client: "Construtora",
    problem: "Pedidos, financeiro e acompanhamento de obras espalhados em planilhas e conversas.",
    solution:
      "Painel com pedidos, financeiro, relatórios em PDF e Excel, avisos por WhatsApp e um assistente de IA para consultas, entregue em fases com auditorias de segurança.",
    metric: { value: "343", label: "arquivos de teste, 21 fases e 2 auditorias" },
    results: ["84 migrations, 23 delas com Row Level Security", "4 cenários end-to-end com Playwright", "Relatórios em PDF e Excel em um clique"],
    flow: ["Pedido", "Financeiro", "Assistente IA", "Relatórios"],
    stack: ["Next.js 16", "Supabase", "Claude", "React PDF", "ExcelJS", "Playwright"],
  },
];

/** A pipeline whose light travels from the first node to the last, on a loop. */
function Flow({ steps, reduce }: { steps: string[]; reduce: boolean }) {
  return (
    <div className="relative mt-8">
      <div className="absolute left-3 right-3 top-[11px] h-px bg-white/10" aria-hidden />
      {!reduce && (
        <motion.div
          aria-hidden
          className="absolute top-[10px] h-[3px] w-24 rounded-full bg-gradient-to-r from-transparent via-primary to-transparent blur-[1px]"
          initial={{ left: "0%" }}
          animate={{ left: ["0%", "calc(100% - 6rem)"] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.4 }}
        />
      )}
      <ol className="relative flex justify-between gap-2">
        {steps.map((s, i) => (
          <motion.li
            key={s}
            className="flex min-w-0 flex-col items-center gap-2 text-center"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 + i * 0.12, duration: 0.45 }}
          >
            <span className="relative grid size-6 place-items-center rounded-full border border-primary/50 bg-background">
              <span className="size-2 rounded-full bg-primary shadow-[0_0_12px_#09bfed]" />
            </span>
            <span className="text-[11px] font-medium leading-tight text-foreground/70 sm:text-xs">{s}</span>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

function CaseCard({ item, index }: { item: Case; index: number }) {
  const reduce = useReducedMotion() ?? false;
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 150, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 150, damping: 18 });
  const glowX = useTransform(mx, [-0.5, 0.5], ["0%", "100%"]);
  const glowY = useTransform(my, [-0.5, 0.5], ["0%", "100%"]);
  const glow = useTransform([glowX, glowY], ([x, y]: string[]) => `radial-gradient(32rem circle at ${x} ${y}, rgba(9,191,237,0.12), transparent 45%)`);

  const onMove = (e: MouseEvent<HTMLElement>) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.article
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={reduce ? undefined : { rotateX: rx, rotateY: ry, transformPerspective: 1200 }}
      initial={reduce ? false : { opacity: 0, y: 80, rotateX: 28, scale: 0.92, filter: "blur(12px)" }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: index * 0.08 }}
      className="group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.03] p-6 shadow-2xl backdrop-blur-xl transition-colors duration-500 hover:border-primary/40 sm:p-10"
    >
      <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: glow }} />
      <div className="relative grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div>
          <div className="flex flex-wrap items-center gap-3 text-sm text-foreground/60">
            <span>{item.client}</span>
            {item.team ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-secondary/40 bg-secondary/10 px-3 py-0.5 text-xs font-semibold text-violet-300">
                <Users className="h-3 w-3" aria-hidden />
                Projeto em equipe · Nogma
              </span>
            ) : null}
          </div>
          <h3 className="mt-3 font-outfit text-2xl font-bold leading-tight text-foreground sm:text-3xl">{item.title}</h3>
          <p className="mt-5 leading-relaxed text-foreground/75">
            <strong className="font-semibold text-foreground">Problema. </strong>
            {item.problem}
          </p>
          <p className="mt-3 leading-relaxed text-foreground/75">
            <strong className="font-semibold text-foreground">Solução. </strong>
            {item.solution}
          </p>
          <Flow steps={item.flow} reduce={reduce} />
        </div>

        <div className="flex flex-col">
          <div className="rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 to-secondary/10 p-6">
            <p className="font-outfit text-5xl font-extrabold tracking-tight sm:text-6xl">
              <span className="bg-gradient-to-r from-primary to-cyan-200 bg-clip-text text-transparent">{item.metric.value}</span>
            </p>
            <p className="mt-2 text-sm text-foreground/70">{item.metric.label}</p>
          </div>
          <ul className="mt-6 space-y-3">
            {item.results.map((r) => (
              <li key={r} className="flex gap-3 text-sm leading-snug text-foreground/85 sm:text-base">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                {r}
              </li>
            ))}
          </ul>
          <ul className="mt-auto flex flex-wrap gap-2 pt-6" aria-label="Tecnologias">
            {item.stack.map((t) => (
              <li key={t} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-foreground/75">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.article>
  );
}

export const Cases = () => (
  <section id="casos" className="relative w-full px-4 py-24">
    <div className="mx-auto max-w-6xl">
      <SectionHeading title="Sistemas em Produção" subtitle="Do problema do cliente ao resultado medido" />
      <div className="flex flex-col gap-10 [perspective:1400px]">
        {cases.map((c, i) => (
          <CaseCard key={c.title} item={c} index={i} />
        ))}
      </div>
    </div>
  </section>
);

export default Cases;
