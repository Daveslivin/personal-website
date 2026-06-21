import Link from "next/link";
import { BarChart3, Lock, MessageSquareText } from "lucide-react";
import { readAssistantLogs, summarizeLogs } from "@/lib/assistant-logs";

export const dynamic = "force-dynamic";

type PageProps = {
  searchParams?: {
    key?: string;
  };
};

function isAuthorized(key?: string) {
  const requiredKey = process.env.INSIGHTS_ACCESS_KEY;
  return !requiredKey || key === requiredKey;
}

export default async function AssistantInsightsPage({ searchParams }: PageProps) {
  if (!isAuthorized(searchParams?.key)) {
    return (
      <section className="min-h-screen bg-slate-50 px-6 py-32">
        <div className="mx-auto max-w-xl rounded-lg border border-slate-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
            <Lock size={18} />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Insights locked</h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Add the private access key as a query parameter to view assistant
            question analytics.
          </p>
        </div>
      </section>
    );
  }

  const logs = await readAssistantLogs();
  const summary = summarizeLogs(logs);
  const keyQuery = searchParams?.key ? `?key=${searchParams.key}` : "";

  return (
    <section className="min-h-screen bg-slate-50 px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-brand-600">
              Assistant Insights
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              What people are asking
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600">
              Review anonymous portfolio questions, repeated themes, and gaps
              that could become better interview stories or stronger site
              content.
            </p>
          </div>
          <Link
            href="/#ask"
            className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-brand-300 hover:text-brand-700"
          >
            Open assistant
          </Link>
        </div>

        <div className="mb-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Total questions</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">
              {summary.totalQuestions}
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Unanswered or low confidence</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">
              {summary.unansweredQuestions}
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Data source</p>
            <p className="mt-2 text-lg font-semibold text-slate-900">
              {process.env.SUPABASE_URL ? "Supabase" : "Local JSONL"}
            </p>
          </div>
        </div>

        <div className="mb-6 grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <BarChart3 size={18} className="text-brand-600" />
              <h2 className="font-semibold text-slate-900">Top topics</h2>
            </div>
            <div className="space-y-3">
              {summary.topTopics.length ? (
                summary.topTopics.map((topic) => (
                  <div key={topic.label}>
                    <div className="mb-1 flex justify-between text-sm">
                      <span className="font-medium text-slate-700">
                        {topic.label}
                      </span>
                      <span className="text-slate-500">{topic.count}</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-brand-500"
                        style={{
                          width: `${Math.max(
                            12,
                            (topic.count / summary.totalQuestions) * 100,
                          )}%`,
                        }}
                      />
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-slate-500">
                  No topic data yet. Ask the assistant a few questions first.
                </p>
              )}
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <MessageSquareText size={18} className="text-brand-600" />
              <h2 className="font-semibold text-slate-900">Top intents</h2>
            </div>
            <div className="space-y-3">
              {summary.topIntents.length ? (
                summary.topIntents.map((intent) => (
                  <div
                    key={intent.label}
                    className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-sm"
                  >
                    <span className="font-medium text-slate-700">
                      {intent.label.replace(/_/g, " ")}
                    </span>
                    <span className="text-slate-500">{intent.count}</span>
                  </div>
                ))
              ) : (
                <p className="text-sm text-slate-500">No intent data yet.</p>
              )}
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 p-5">
            <h2 className="font-semibold text-slate-900">Recent questions</h2>
          </div>
          <div className="divide-y divide-slate-100">
            {summary.recentQuestions.length ? (
              summary.recentQuestions.map((log) => (
                <div key={log.id} className="p-5">
                  <div className="mb-2 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <p className="font-medium text-slate-900">{log.question}</p>
                    <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-500">
                      {log.confidence} confidence
                    </span>
                  </div>
                  <p className="line-clamp-2 text-sm leading-relaxed text-slate-600">
                    {log.answer}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {log.topics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-700"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              ))
            ) : (
              <div className="p-5 text-sm text-slate-500">
                No questions logged yet. Try asking one on the homepage, then
                refresh this page.
              </div>
            )}
          </div>
        </div>

        {process.env.INSIGHTS_ACCESS_KEY && (
          <p className="mt-5 text-xs text-slate-400">
            Private URL: /assistant-insights{keyQuery}
          </p>
        )}
      </div>
    </section>
  );
}
