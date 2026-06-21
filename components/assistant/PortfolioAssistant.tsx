"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, Bot, Loader2, Send, Sparkles, X } from "lucide-react";
import { starterQuestions } from "@/lib/portfolio-assistant";
import type { HistoryMessage } from "@/lib/claude-answer";

function BoldText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i} className="font-semibold text-slate-100">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

type AssistantResponse = {
  answer: string;
  sources: Array<{ label: string; url: string }>;
  confidence: "high" | "medium" | "low";
  suggestedQuestions: string[];
};

type Turn = {
  id: string;
  question: string;
  response: AssistantResponse;
};

export default function PortfolioAssistant() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [pendingQuestion, setPendingQuestion] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const sessionId = useMemo(() => crypto.randomUUID(), []);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [turns, isLoading]);

  function buildHistory(): HistoryMessage[] {
    return turns
      .flatMap((turn) => [
        { role: "user" as const, content: turn.question },
        { role: "assistant" as const, content: JSON.stringify(turn.response) },
      ])
      .slice(-12);
  }

  async function askPortfolio(nextQuestion = question) {
    const clean = nextQuestion.trim();
    if (!clean || isLoading) return;

    setPendingQuestion(clean);
    setQuestion("");
    setIsLoading(true);
    setError("");

    try {
      const res = await fetch("/api/portfolio-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: clean, sessionId, history: buildHistory() }),
      });

      if (!res.ok) throw new Error("Request failed");
      const response = (await res.json()) as AssistantResponse;

      setTurns((prev) => [
        ...prev,
        { id: crypto.randomUUID(), question: clean, response },
      ]);
    } catch {
      setError("I couldn't answer that right now. Try again in a moment.");
    } finally {
      setIsLoading(false);
      setPendingQuestion("");
    }
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void askPortfolio();
  }

  const lastIndex = turns.length - 1;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-[560px] w-[360px] flex-col rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl ring-1 ring-slate-700"
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between border-b border-slate-800 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-800 text-brand-400">
                  <Bot size={15} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-100">Portfolio Assistant</p>
                  <div className="flex items-center gap-1 text-xs text-slate-500">
                    <span>Powered by</span>
                    <Image src="/logos/claude.svg" alt="Claude" width={14} height={14} className="inline-block" />
                    <span>Claude</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-800 hover:text-slate-300"
              >
                <X size={15} />
              </button>
            </div>

            {/* Chat body */}
            <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-4">
              {turns.length === 0 && !isLoading && (
                <div className="flex flex-wrap gap-2">
                  {starterQuestions.map((starter) => (
                    <button
                      key={starter}
                      type="button"
                      onClick={() => void askPortfolio(starter)}
                      className="rounded-full border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-400 transition hover:border-brand-600 hover:text-brand-400"
                    >
                      {starter}
                    </button>
                  ))}
                </div>
              )}

              {turns.map((turn, i) => (
                <div key={turn.id} className="space-y-2">
                  {/* User bubble */}
                  <div className="flex justify-end">
                    <div className="max-w-[80%] rounded-2xl bg-brand-700 px-3 py-2 text-sm text-slate-100">
                      {turn.question}
                    </div>
                  </div>

                  {/* Assistant answer */}
                  <div className="rounded-xl border border-slate-800 bg-slate-800/50 p-3">
                    <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-slate-500">
                      <Sparkles size={11} className="text-brand-400" />
                      Answer
                    </div>
                    <p className="text-sm leading-relaxed text-slate-300">
                      <BoldText text={turn.response.answer} />
                    </p>

                    {turn.response.sources.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {turn.response.sources.map((source) => (
                          <Link
                            key={`${source.label}-${source.url}`}
                            href={source.url}
                            className="inline-flex items-center gap-1 rounded-full border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-400 transition hover:border-brand-600 hover:text-brand-400"
                          >
                            {source.label}
                            <ArrowUpRight size={10} />
                          </Link>
                        ))}
                      </div>
                    )}

                    {i === lastIndex && !isLoading && turn.response.suggestedQuestions.length > 0 && (
                      <div className="mt-2.5 border-t border-slate-700 pt-2.5">
                        <p className="mb-1.5 text-xs font-semibold uppercase tracking-widest text-slate-500">
                          Follow-up
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {turn.response.suggestedQuestions.map((suggestion) => (
                            <button
                              key={suggestion}
                              type="button"
                              onClick={() => void askPortfolio(suggestion)}
                              className="rounded-full border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-400 transition hover:border-brand-600 hover:text-brand-400"
                            >
                              {suggestion}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* In-flight turn */}
              {isLoading && (
                <div className="space-y-2">
                  <div className="flex justify-end">
                    <div className="max-w-[80%] rounded-2xl bg-brand-700 px-3 py-2 text-sm text-slate-100">
                      {pendingQuestion}
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-slate-800/50 p-3">
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <Loader2 size={13} className="animate-spin text-brand-400" />
                      Thinking...
                    </div>
                  </div>
                </div>
              )}

              {error && (
                <div className="rounded-xl border border-red-900/30 bg-red-950/20 p-3">
                  <p className="text-sm text-red-400">{error}</p>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="shrink-0 border-t border-slate-800 p-4">
              <form onSubmit={onSubmit} className="flex gap-2">
                <label className="sr-only" htmlFor="portfolio-question-fab">
                  Ask a portfolio question
                </label>
                <input
                  id="portfolio-question-fab"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  maxLength={500}
                  placeholder={turns.length > 0 ? "Ask a follow-up..." : "Ask about experience, skills, or fit..."}
                  className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-slate-800 px-3 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-900"
                />
                <button
                  type="submit"
                  disabled={isLoading || !question.trim()}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-600 text-white transition hover:bg-brand-500 disabled:cursor-not-allowed disabled:bg-slate-700"
                  aria-label="Ask question"
                >
                  {isLoading ? (
                    <Loader2 className="animate-spin" size={16} />
                  ) : (
                    <Send size={15} />
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAB */}
      <motion.button
        onClick={() => setOpen((o) => !o)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center gap-2.5 rounded-full bg-brand-600 px-5 py-3.5 text-sm font-medium text-white shadow-lg transition-colors hover:bg-brand-700"
      >
        <Bot size={17} />
        Ask my portfolio
      </motion.button>
    </div>
  );
}
