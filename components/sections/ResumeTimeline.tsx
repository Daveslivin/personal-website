"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Download } from "lucide-react";
import { useRef } from "react";
import { certifications, coreSkills, education, experience, professionalSummary } from "@/data/resume";
import { profile } from "@/data/profile";

export default function ResumeTimeline() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-20" ref={ref}>
      <div className="section">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div id="experience" className="scroll-mt-24">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-brand-400">
              Experience
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl md:text-5xl">
              Resume
            </h1>
          </div>
          <a
            href={profile.resumeUrl}
            download="David-Livingston-Resume.pdf"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-700 px-5 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:border-brand-500 hover:text-brand-400"
          >
            <Download size={15} />
            Download PDF
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="mb-14 max-w-4xl"
        >
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-500">
            Professional Summary
          </h2>
          <p className="leading-relaxed text-slate-400">{professionalSummary}</p>
        </motion.div>

        <div className="grid gap-16 lg:grid-cols-[2fr_1fr]">
          <div>
            <h2 className="mb-8 text-xs font-semibold uppercase tracking-widest text-slate-500">
              Work Experience
            </h2>
            <div className="relative">
              <div className="absolute bottom-0 left-0 top-2 w-px bg-slate-700" />

              <div className="space-y-10 pl-8">
                {experience.map((job, i) => (
                  <motion.div
                    key={`${job.company}-${job.role}-${i}`}
                    initial={{ opacity: 0, x: -16 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.45, delay: 0.1 + i * 0.1 }}
                    className="relative"
                  >
                    <span className="absolute -left-[2.125rem] top-1.5 h-3 w-3 rounded-full bg-brand-600 ring-4 ring-slate-950" />

                    <div className="mb-3 flex items-start gap-3">
                      {job.logo && (
                        <div className="relative mt-0.5 h-10 w-10 shrink-0 overflow-hidden rounded-md border border-slate-700 bg-slate-800">
                          <Image
                            src={job.logo}
                            alt={`${job.company} logo`}
                            fill
                            sizes="40px"
                            className="object-contain p-1"
                          />
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="mb-1 flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                          <h3 className="text-lg font-semibold text-slate-100">{job.role}</h3>
                          <span className="text-sm text-slate-600">·</span>
                          <span className="text-sm font-medium text-slate-400">{job.company}</span>
                        </div>
                        <p className="text-xs text-slate-500">{job.period} · {job.location}</p>
                      </div>
                    </div>

                    <ul className="space-y-2">
                      {job.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-2.5 text-sm leading-relaxed text-slate-400">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="space-y-10"
          >
            <div id="education" className="scroll-mt-24">
              <h2 className="mb-5 text-xs font-semibold uppercase tracking-widest text-slate-500">Education</h2>
              {education.map((edu) => (
                <div key={edu.institution}>
                  <p className="font-semibold text-slate-100">{edu.degree}</p>
                  <p className="text-sm text-slate-400">{edu.institution}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{edu.period}</p>
                  {edu.details.map((detail) => (
                    <p key={detail} className="mt-0.5 text-xs text-slate-500">{detail}</p>
                  ))}
                </div>
              ))}
            </div>

            <div id="skills" className="scroll-mt-24">
              <h2 className="mb-5 text-xs font-semibold uppercase tracking-widest text-slate-500">Skills</h2>
              <div className="space-y-4">
                {coreSkills.map((group) => (
                  <div key={group.label}>
                    <p className="mb-2 text-sm font-semibold text-slate-200">{group.label}</p>
                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span
                          key={`${group.label}-${skill}`}
                          className="rounded-full bg-slate-800 border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {certifications.length > 0 && (
              <div>
                <h2 className="mb-5 text-xs font-semibold uppercase tracking-widest text-slate-500">
                  Certifications & Awards
                </h2>
                <div className="space-y-3">
                  {certifications.map((cert) => (
                    <div key={cert.name} className="border-l-2 border-brand-700 pl-3">
                      <p className="text-sm font-medium text-slate-200">{cert.name}</p>
                      <p className="text-xs text-slate-500">{cert.issuer} · {cert.date}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
