"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import type { PortfolioItem } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const typeLabel: Record<string, string> = {
  "case-study": "Case Study",
  project: "Project",
  initiative: "Initiative",
};

export default function CaseStudy({ item }: { item: PortfolioItem }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      id={item.id}
      className="scroll-mt-24 border border-slate-700 rounded-2xl overflow-hidden hover:border-brand-600 transition-colors duration-200"
    >
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full text-left p-6 flex items-start justify-between gap-4 group"
      >
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span
              className={cn(
                "text-xs font-semibold px-2.5 py-1 rounded-full",
                item.type === "case-study"
                  ? "bg-brand-950 text-brand-400"
                  : item.type === "project"
                  ? "bg-emerald-950 text-emerald-400"
                  : "bg-amber-950 text-amber-400"
              )}
            >
              {typeLabel[item.type]}
            </span>
            {item.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="text-xs px-2.5 py-1 rounded-full bg-slate-800 text-slate-400">
                {tag}
              </span>
            ))}
          </div>

          <h3 className="text-lg font-semibold text-slate-100 mb-1">{item.role}</h3>
          <p className="text-sm text-slate-400 mb-3">{item.company} · {item.period}</p>
          <p className="text-sm text-slate-400 leading-relaxed">{item.summary}</p>
        </div>

        <ChevronDown
          size={18}
          className={cn("shrink-0 text-slate-500 mt-1 transition-transform duration-200", expanded && "rotate-180")}
        />
      </button>

      <div className="border-t border-slate-800">
        <div className="flex flex-col sm:flex-row sm:divide-x divide-slate-800">
          {item.metrics.slice(0, 3).map((m) => (
            <div key={m.label} className="flex-1 px-5 py-3 border-b sm:border-b-0 border-slate-800 last:border-b-0">
              <p className="text-lg font-bold text-brand-400">{m.value}</p>
              <p className="text-xs text-slate-500 mt-0.5">{m.label}</p>
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="border-t border-slate-800 p-6 grid md:grid-cols-3 gap-6">
              {[
                { label: "The Problem", body: item.problem },
                { label: "My Approach", body: item.approach },
                { label: "The Outcome", body: item.outcome },
              ].map(({ label, body }) => (
                <div key={label}>
                  <h4 className="text-xs font-semibold text-brand-400 uppercase tracking-widest mb-2">{label}</h4>
                  <p className="text-sm text-slate-400 leading-relaxed">{body}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
