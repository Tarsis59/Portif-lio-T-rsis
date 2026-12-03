"use client";

import { projectData } from "@/lib/data";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import React, { useMemo, useState } from "react";
import { ProjectCard } from "../ui/project-card";
import { SectionHeading } from "../ui/section-heading";

/** The eight technologies used by the most projects, most used first. */
const filterTags = (() => {
  const count = new Map<string, number>();
  projectData.forEach((p) => p.tags.forEach((t) => count.set(t, (count.get(t) ?? 0) + 1)));
  return [...count.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 8)
    .map(([t]) => t);
})();

const INITIAL = 6;

const chip = (on: boolean) =>
  `whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-300 ${
    on
      ? "border-primary/40 bg-primary/20 text-primary shadow-lg shadow-primary/10"
      : "border-white/10 bg-white/[0.03] text-foreground/70 hover:border-white/20 hover:bg-white/[0.06]"
  }`;

export const Projects: React.FC = () => {
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(
    () => (activeTag ? projectData.filter((p) => p.tags.includes(activeTag)) : projectData),
    [activeTag],
  );
  const visible = activeTag || showAll ? filtered : filtered.slice(0, INITIAL);
  const hidden = filtered.length - visible.length;

  return (
    <section id="projetos" className="relative w-full px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeading title="Projetos" subtitle="Do front-end à engenharia de IA — soluções completas" />

        <div role="group" aria-label="Filtrar projetos por tecnologia" className="mt-8 flex flex-wrap justify-center gap-2">
          <button type="button" aria-pressed={activeTag === null} onClick={() => setActiveTag(null)} className={chip(activeTag === null)}>
            Todos ({projectData.length})
          </button>
          {filterTags.map((tag) => (
            <button
              key={tag}
              type="button"
              aria-pressed={activeTag === tag}
              onClick={() => setActiveTag(activeTag === tag ? null : tag)}
              className={chip(activeTag === tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        <motion.ul layout className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project, i) => (
              <motion.li
                key={project.title}
                layout
                initial={{ opacity: 0, y: 28, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: Math.min(i, 5) * 0.04 }}
                whileHover={{ y: -6 }}
                className="h-full"
              >
                <ProjectCard project={project} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        {!activeTag && filtered.length > INITIAL ? (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              aria-expanded={showAll}
              className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/20"
            >
              {showAll ? "Mostrar menos" : `Ver todos os projetos (+${hidden})`}
              <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${showAll ? "rotate-180" : ""}`} aria-hidden />
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
};

export default Projects;
