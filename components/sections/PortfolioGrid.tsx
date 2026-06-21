"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import CaseStudy from "./CaseStudy";

const companyMeta: Record<string, { logo: string; displayName: string }> = {
  Buildertrend: {
    logo: "/logos/buildertrend.jpg",
    displayName: "Buildertrend",
  },
  "Personal Project": {
    logo: "/logos/paycheck-by-paycheck.jpg",
    displayName: "Paycheck by Paycheck",
  },
};

const companies = Array.from(new Set(portfolio.map((p) => p.company)));

export default function PortfolioGrid() {
  return (
    <section className="py-20">
      <div className="section">
        <div className="mb-12">
          <p className="text-xs font-semibold tracking-widest text-brand-400 uppercase mb-2">
            All Work
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-100 tracking-tight mb-4">
            Portfolio
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl">
            Roles, projects, and initiatives across product management, analytics,
            and real estate — each with measurable outcomes.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="space-y-16"
        >
          {companies.map((company) => {
            const meta = companyMeta[company];
            const items = portfolio.filter((p) => p.company === company);

            return (
              <div key={company}>
                <div className="flex items-center gap-3 mb-6">
                  {meta && (
                    <div className="relative h-8 w-8 overflow-hidden rounded-lg shrink-0 bg-black">
                      <Image
                        src={meta.logo}
                        alt={meta.displayName}
                        fill
                        className="object-contain p-0.5"
                        sizes="32px"
                      />
                    </div>
                  )}
                  <h2 className="text-lg font-semibold text-slate-100">
                    {meta?.displayName ?? company}
                  </h2>
                  <div className="flex-1 h-px bg-slate-800" />
                </div>

                <div className="space-y-4">
                  {items.map((item) => (
                    <CaseStudy key={item.id} item={item} />
                  ))}
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
