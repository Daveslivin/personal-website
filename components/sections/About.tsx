"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { profile } from "@/data/profile";
import { education } from "@/data/resume";

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="bg-slate-900 py-20">
      <div ref={ref} className="section">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-brand-400">
            Background
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-100 md:text-4xl">
            About Me
          </h2>
        </motion.div>

        <div className="grid gap-12 md:grid-cols-2 lg:gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-5">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full shadow-md ring-4 ring-slate-800">
                <Image
                  src={profile.avatar}
                  alt={profile.name}
                  fill
                  className="object-cover"
                  sizes="80px"
                  priority
                />
              </div>
              <div>
                <p className="font-semibold text-slate-100">{profile.name}</p>
                <p className="text-sm text-slate-400">{profile.title} · {profile.company}</p>
                <p className="text-sm text-slate-400">{profile.location}</p>
              </div>
            </div>

            <p className="text-lg leading-relaxed text-slate-400">{profile.bio}</p>

            {profile.personal && (
              <p className="text-base leading-relaxed text-slate-500">{profile.personal}</p>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-500">
                Education
              </h3>
              {education.map((edu) => (
                <div key={edu.institution} className="mb-3">
                  <p className="font-medium text-slate-200">{edu.degree}</p>
                  <p className="text-sm text-slate-400">{edu.institution} · {edu.period}</p>
                  {edu.details.map((detail) => (
                    <p key={detail} className="mt-0.5 text-sm text-slate-500">{detail}</p>
                  ))}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Husband & father of four", sub: "Family first" },
                { label: "Faith-driven", sub: "Foundation of everything" },
                { label: "Construction SaaS", sub: "Domain of expertise" },
                { label: "Omaha, NE", sub: "Based locally, thinking broadly" },
              ].map((item) => (
                <div key={item.label} className="rounded-xl border border-slate-700 bg-slate-800 p-4">
                  <p className="font-semibold text-slate-100 leading-snug">{item.label}</p>
                  <p className="mt-1 text-xs text-slate-500">{item.sub}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
