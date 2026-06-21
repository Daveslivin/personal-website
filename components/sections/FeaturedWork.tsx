"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const typeLabel: Record<string, string> = {
  "case-study": "Case Study",
  project: "Project",
  initiative: "Initiative",
};

export default function FeaturedWork() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const featured = portfolio.filter((item) => item.featured);

  return (
    <section id="work" className="py-20">
      <div ref={ref} className="section">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12"
        >
          <div>
            <p className="text-xs font-semibold tracking-widest text-brand-400 uppercase mb-2">
              Selected Work
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-100 tracking-tight">
              Featured Projects
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-400 hover:text-brand-300 transition-colors shrink-0"
          >
            View all work <ArrowRight size={14} />
          </Link>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {featured.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-slate-800 border border-slate-700 rounded-2xl p-6 hover:border-brand-600 hover:shadow-lg hover:shadow-brand-950/20 transition-all duration-200"
            >
              <div className="flex items-center gap-2 mb-4">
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
              </div>

              <h3 className="font-semibold text-slate-100 mb-1">{item.role}</h3>
              <p className="text-sm text-slate-400 mb-3">{item.company} · {item.period}</p>
              <p className="text-sm text-slate-400 leading-relaxed mb-5">{item.summary}</p>

              <div className="space-y-2">
                {item.metrics.slice(0, 2).map((m) => (
                  <div key={m.label} className="flex items-center justify-between border-t border-slate-700 pt-2">
                    <span className="text-xs text-slate-500">{m.label}</span>
                    <span className="text-sm font-semibold text-brand-400">{m.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
