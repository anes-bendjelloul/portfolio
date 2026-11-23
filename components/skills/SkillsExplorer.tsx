"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  BrainCircuit,
  CodeXml,
  LayoutTemplate,
  Server,
  Wrench,
} from "lucide-react";
import type { SkillCategory } from "@/data/skills";

const icons: Record<SkillCategory["icon"], typeof CodeXml> = {
  code: CodeXml,
  layout: LayoutTemplate,
  server: Server,
  brain: BrainCircuit,
  wrench: Wrench,
};

export function SkillsExplorer({ categories }: { categories: SkillCategory[] }) {
  const [activeId, setActiveId] = useState(categories[0].id);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const active = categories.find((c) => c.id === activeId) ?? categories[0];
  const ActiveIcon = icons[active.icon];

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    const forward = e.key === "ArrowDown" || e.key === "ArrowRight";
    const backward = e.key === "ArrowUp" || e.key === "ArrowLeft";
    if (!forward && !backward && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    const next =
      e.key === "Home"
        ? 0
        : e.key === "End"
          ? categories.length - 1
          : (index + (forward ? 1 : -1) + categories.length) % categories.length;
    const id = categories[next].id;
    setActiveId(id);
    tabRefs.current[id]?.focus();
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
      <div
        role="tablist"
        aria-label="Skill categories"
        aria-orientation="vertical"
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden"
      >
        {categories.map((category, i) => {
          const selected = category.id === activeId;
          return (
            <button
              key={category.id}
              ref={(el) => {
                tabRefs.current[category.id] = el;
              }}
              role="tab"
              type="button"
              id={`tab-${category.id}`}
              aria-selected={selected}
              aria-controls={`panel-${category.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveId(category.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`group relative flex shrink-0 items-baseline gap-4 whitespace-nowrap border-b border-line py-3 pr-6 text-left transition-colors lg:py-5 ${
                selected ? "text-ink" : "text-subtle hover:text-ink"
              }`}
            >
              <span
                aria-hidden
                className="hidden font-mono text-xs sm:inline"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-xl font-semibold tracking-[-0.03em] sm:text-2xl lg:text-4xl">
                {category.title}
              </span>
              <span
                aria-hidden
                className="ml-auto hidden font-mono text-xs text-subtle lg:inline"
              >
                {category.skills.length}
              </span>
              {selected && (
                <motion.span
                  layoutId="skill-tab-indicator"
                  aria-hidden
                  className="absolute -bottom-px left-0 h-0.5 w-full bg-accent"
                  transition={{ type: "spring", stiffness: 380, damping: 36 }}
                />
              )}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`panel-${active.id}`}
        aria-labelledby={`tab-${active.id}`}
        tabIndex={0}
        className="min-h-[22rem]"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <div className="flex items-center gap-4">
              <span className="inline-flex size-11 items-center justify-center rounded-full bg-accent-soft text-accent">
                <ActiveIcon aria-hidden className="size-5" />
              </span>
              <p className="max-w-sm text-base leading-6 text-muted">
                {active.description}
              </p>
            </div>

            <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
              {active.skills.map((skill, i) => (
                <motion.li
                  key={skill.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.04 * i, ease: "easeOut" }}
                  className="group flex cursor-default flex-col justify-between gap-8 rounded-2xl border border-line bg-surface p-4 transition-all duration-200 hover:-translate-y-1 hover:border-accent hover:shadow-lift sm:p-5"
                >
                  <span className="inline-flex h-11 min-w-11 items-center justify-center self-start rounded-xl bg-accent-soft px-3 font-mono text-sm font-semibold text-accent transition-colors duration-200 group-hover:bg-accent group-hover:text-white">
                    {skill.mark}
                  </span>
                  <span className="text-lg font-semibold leading-tight tracking-[-0.02em]">
                    {skill.name}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
