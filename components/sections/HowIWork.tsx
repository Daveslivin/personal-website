"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Search, GitBranch, Users, FlaskConical, TrendingUp } from "lucide-react";

const principles = [
  {
    icon: Search,
    title: "Frame the real problem",
    body: "I separate symptoms from root causes — especially in complex workflows where the visible feature gap is rarely the actual problem. A messy B2B workflow usually means something upstream is broken.",
  },
  {
    icon: GitBranch,
    title: "Map how work actually moves",
    body: "I trace work across people, tools, and records to find where context breaks down. That's usually where the highest-value opportunity is hiding — and where building the wrong thing is most expensive.",
  },
  {
    icon: Users,
    title: "Use discovery to reduce ambiguity",
    body: "Customer interviews, internal expertise, and workflow mapping turn broad problem spaces into focused bets. I don't write specs for problems I haven't validated.",
  },
  {
    icon: FlaskConical,
    title: "Sequence toward learning",
    body: "I prefer phased releases, prototypes, and POCs that validate direction before overbuilding. Smaller bets, faster feedback, and a clear path to scale when the bet pays off.",
  },
  {
    icon: TrendingUp,
    title: "Connect decisions to business impact",
    body: "Product work should tie to adoption, retention, workflow efficiency, support reduction, or migration needs — not just ship. I try to define what winning looks like before we start building.",
  },
];

export default function HowIWork() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="how-i-work" className="bg-slate-950 py-20">
      <div ref={ref} className="section">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="text-xs font-semibold tracking-widest text-brand-400 uppercase mb-2">
            Process
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-100 tracking-tight mb-3">
            How I Approach Product Work
          </h2>
          <p className="text-slate-400 max-w-xl">
            The outputs are case studies. The inputs are these five things.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {principles.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="bg-slate-800 border border-slate-700 rounded-2xl p-6 hover:border-brand-600 transition-colors duration-200"
              >
                <div className="w-9 h-9 rounded-lg bg-slate-700 flex items-center justify-center mb-4">
                  <Icon size={18} className="text-brand-400" />
                </div>
                <h3 className="font-semibold text-slate-100 mb-2">{p.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{p.body}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
