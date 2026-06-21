"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Send, CheckCircle, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "Something went wrong");
      }

      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong");
    }
  };

  return (
    <section id="contact" className="bg-slate-900 py-20">
      <div ref={ref} className="section">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="max-w-xl mx-auto"
        >
          <p className="text-xs font-semibold tracking-widest text-brand-400 uppercase mb-2 text-center">
            Get In Touch
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-100 tracking-tight mb-3 text-center">
            Let&apos;s Talk
          </h2>
          <p className="text-slate-400 text-center mb-10">
            Open to conversations about product, new roles, or collaborations.
          </p>

          {status === "success" ? (
            <div className="flex flex-col items-center gap-3 py-12 text-center">
              <CheckCircle className="text-emerald-400" size={40} />
              <p className="text-lg font-semibold text-slate-100">Message sent!</p>
              <p className="text-slate-400 text-sm">Thanks for reaching out — I&apos;ll get back to you soon.</p>
              <button onClick={() => setStatus("idle")} className="mt-2 text-sm text-brand-400 underline underline-offset-2 hover:text-brand-300">
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-1.5">Name</label>
                  <input
                    id="name" name="name" type="text" required
                    value={form.name} onChange={handleChange} placeholder="Your name"
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-700 bg-slate-800 text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-1.5">Email</label>
                  <input
                    id="email" name="email" type="email" required
                    value={form.email} onChange={handleChange} placeholder="you@example.com"
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-700 bg-slate-800 text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-1.5">Message</label>
                <textarea
                  id="message" name="message" required rows={5}
                  value={form.message} onChange={handleChange} placeholder="What's on your mind?"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-700 bg-slate-800 text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition resize-none"
                />
              </div>

              {status === "error" && (
                <div className="flex items-center gap-2 text-red-400 text-sm bg-red-950 border border-red-800 rounded-lg px-4 py-2.5">
                  <AlertCircle size={15} className="shrink-0" />
                  {errorMsg || "Something went wrong. Please try again."}
                </div>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className={cn(
                  "w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium text-sm transition-colors",
                  status === "loading"
                    ? "bg-brand-700 text-white cursor-not-allowed"
                    : "bg-brand-600 hover:bg-brand-500 text-white"
                )}
              >
                {status === "loading" ? (
                  <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Sending…</>
                ) : (
                  <><Send size={15} />Send Message</>
                )}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
