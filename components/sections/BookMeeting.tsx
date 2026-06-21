"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { Calendar } from "lucide-react";
import { profile } from "@/data/profile";

const CALENDLY_SCRIPT = "https://assets.calendly.com/assets/external/widget.js";
const isPlaceholder = profile.calendlyUrl.includes("YOUR_USERNAME");

export default function BookMeeting() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const widgetLoaded = useRef(false);

  useEffect(() => {
    if (isPlaceholder || widgetLoaded.current) return;

    const existing = document.querySelector(`script[src="${CALENDLY_SCRIPT}"]`);
    if (existing) return;

    const script = document.createElement("script");
    script.src = CALENDLY_SCRIPT;
    script.async = true;
    document.head.appendChild(script);
    widgetLoaded.current = true;
  }, []);

  return (
    <section id="book" className="py-20">
      <div ref={ref} className="section">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center max-w-xl mx-auto"
        >
          <p className="text-xs font-semibold tracking-widest text-brand-400 uppercase mb-2">
            Let&apos;s Connect
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-100 tracking-tight mb-3">
            Schedule a Meeting
          </h2>
          <p className="text-slate-400">
            Pick a time that works for you — whether it&apos;s to talk product,
            explore an opportunity, or just connect.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          {isPlaceholder ? (
            /* Placeholder shown until Calendly URL is set */
            <div className="max-w-2xl mx-auto border-2 border-dashed border-slate-700 rounded-2xl p-12 flex flex-col items-center gap-4 text-center bg-slate-800">
              <Calendar size={36} className="text-slate-600" />
              <div>
                <p className="font-semibold text-slate-300 mb-1">Calendly embed goes here</p>
                <p className="text-sm text-slate-500">
                  Update{" "}
                  <code className="bg-slate-700 px-1.5 py-0.5 rounded text-xs font-mono text-slate-300">data/profile.ts</code>
                  {" "}→{" "}
                  <code className="bg-slate-700 px-1.5 py-0.5 rounded text-xs font-mono text-slate-300">calendlyUrl</code>
                  {" "}with your Calendly link to activate the booking widget.
                </p>
              </div>
            </div>
          ) : (
            /* Live Calendly inline widget */
            <div
              className="calendly-inline-widget w-full rounded-2xl overflow-hidden border border-slate-700"
              data-url={`${profile.calendlyUrl}?hide_gdpr_banner=1&primary_color=3348eb`}
              style={{ minWidth: "320px", height: "700px" }}
            />
          )}
        </motion.div>
      </div>
    </section>
  );
}
