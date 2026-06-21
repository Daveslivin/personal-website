"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Download, MapPin, Building2 } from "lucide-react";
import { profile } from "@/data/profile";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center pt-16">
      <div
        className="absolute inset-0 -z-10 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #e2e8f0 1px, transparent 1px), linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="section w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left: text */}
          <div>
            <motion.p
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="mb-6 text-sm font-medium uppercase tracking-widest text-brand-400"
            >
              {profile.title} · {profile.company}
            </motion.p>

            <motion.h1
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="mb-6 text-4xl font-bold leading-[1.05] tracking-tight text-slate-100 sm:text-5xl md:text-6xl"
            >
              {profile.name.split(" ").map((word, i) => (
                <span key={i} className={i === 1 ? "text-brand-400" : ""}>
                  {word}
                  {i === 0 ? " " : ""}
                </span>
              ))}
            </motion.h1>

            <motion.p
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="mb-10 max-w-xl text-base font-light leading-relaxed text-slate-400 sm:text-xl"
            >
              {profile.tagline}
            </motion.p>

            <motion.div
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="flex flex-wrap gap-4"
            >
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-500"
              >
                View My Work
              </Link>
              <a
                href={profile.resumeUrl}
                download="David-Livingston-Resume.pdf"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-6 py-3 text-sm font-medium text-slate-300 transition-colors hover:border-brand-500 hover:text-brand-400"
              >
                <Download size={15} />
                Download Resume
              </a>
            </motion.div>
          </div>

          {/* Right: photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden lg:flex justify-center items-center"
          >
            <div className="absolute right-0 top-8 h-80 w-80 rounded-full bg-brand-900 opacity-30 blur-3xl -z-10" />
            <div className="absolute left-8 bottom-8 h-48 w-48 rounded-full bg-slate-800 opacity-50 blur-2xl -z-10" />

            <div className="relative h-[440px] w-[360px] overflow-hidden rounded-3xl shadow-2xl ring-1 ring-slate-700">
              <Image
                src={profile.avatar}
                alt={profile.name}
                fill
                className="object-cover object-top"
                sizes="360px"
                priority
              />
            </div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.75, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -right-6 top-12 flex items-center gap-3 rounded-2xl bg-slate-800 px-4 py-3 shadow-lg ring-1 ring-slate-700"
            >
              <Building2 size={16} className="text-brand-400 shrink-0" />
              <div>
                <p className="text-xs font-semibold text-slate-100">Product Manager</p>
                <p className="text-xs text-slate-400">Buildertrend</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -left-6 bottom-16 flex items-center gap-3 rounded-2xl bg-slate-800 px-4 py-3 shadow-lg ring-1 ring-slate-700"
            >
              <MapPin size={16} className="text-brand-400 shrink-0" />
              <p className="text-xs font-semibold text-slate-100">Omaha, NE</p>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
