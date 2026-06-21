import { mkdir, readFile, appendFile } from "node:fs/promises";
import path from "node:path";
import type { AssistantAnswer } from "@/lib/portfolio-assistant";

export type AssistantLogEntry = {
  id: string;
  question: string;
  answer: string;
  intent: string;
  topics: string[];
  confidence: AssistantAnswer["confidence"];
  sources: AssistantAnswer["sources"];
  wasAnswered: boolean;
  createdAt: string;
  sessionId?: string;
};

const logDir = path.join(process.cwd(), ".assistant-data");
const logPath = path.join(logDir, "queries.jsonl");

function hasSupabaseConfig() {
  return Boolean(
    process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY,
  );
}

async function supabaseRequest<T>(
  pathName: string,
  init: RequestInit = {},
): Promise<T | null> {
  if (!hasSupabaseConfig()) return null;

  const response = await fetch(
    `${process.env.SUPABASE_URL}/rest/v1/${pathName}`,
    {
      ...init,
      headers: {
        apikey: process.env.SUPABASE_SERVICE_ROLE_KEY!,
        Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
        "Content-Type": "application/json",
        Prefer: "return=representation",
        ...(init.headers ?? {}),
      },
      cache: "no-store",
    },
  );

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Supabase request failed: ${response.status} ${body}`);
  }

  if (response.status === 204) return null;
  return (await response.json()) as T;
}

export function createLogEntry(
  question: string,
  answer: AssistantAnswer,
  sessionId?: string,
): AssistantLogEntry {
  return {
    id: crypto.randomUUID(),
    question,
    answer: answer.answer,
    intent: answer.intent,
    topics: answer.topics,
    confidence: answer.confidence,
    sources: answer.sources,
    wasAnswered: answer.intent !== "unanswered" && answer.confidence !== "low",
    createdAt: new Date().toISOString(),
    sessionId,
  };
}

export async function logAssistantQuestion(entry: AssistantLogEntry) {
  if (hasSupabaseConfig()) {
    await supabaseRequest<AssistantLogEntry[]>("assistant_messages", {
      method: "POST",
      body: JSON.stringify({
        id: entry.id,
        question: entry.question,
        answer: entry.answer,
        intent: entry.intent,
        topics: entry.topics,
        confidence: entry.confidence,
        sources: entry.sources,
        was_answered: entry.wasAnswered,
        session_id: entry.sessionId ?? null,
        created_at: entry.createdAt,
      }),
    });
    return;
  }

  await mkdir(logDir, { recursive: true });
  await appendFile(logPath, `${JSON.stringify(entry)}\n`, "utf8");
}

export async function readAssistantLogs(limit = 200): Promise<AssistantLogEntry[]> {
  if (hasSupabaseConfig()) {
    const rows = await supabaseRequest<
      Array<{
        id: string;
        question: string;
        answer: string;
        intent: string;
        topics: string[];
        confidence: AssistantLogEntry["confidence"];
        sources: AssistantLogEntry["sources"];
        was_answered: boolean;
        session_id: string | null;
        created_at: string;
      }>
    >(
      `assistant_messages?select=*&order=created_at.desc&limit=${limit}`,
      { method: "GET" },
    );

    return (rows ?? []).map((row) => ({
      id: row.id,
      question: row.question,
      answer: row.answer,
      intent: row.intent,
      topics: row.topics ?? [],
      confidence: row.confidence,
      sources: row.sources ?? [],
      wasAnswered: row.was_answered,
      sessionId: row.session_id ?? undefined,
      createdAt: row.created_at,
    }));
  }

  try {
    const file = await readFile(logPath, "utf8");
    return file
      .trim()
      .split("\n")
      .filter(Boolean)
      .map((line) => JSON.parse(line) as AssistantLogEntry)
      .reverse()
      .slice(0, limit);
  } catch {
    return [];
  }
}

export function summarizeLogs(logs: AssistantLogEntry[]) {
  const topicCounts = new Map<string, number>();
  const intentCounts = new Map<string, number>();

  logs.forEach((log) => {
    intentCounts.set(log.intent, (intentCounts.get(log.intent) ?? 0) + 1);
    log.topics.forEach((topic) => {
      topicCounts.set(topic, (topicCounts.get(topic) ?? 0) + 1);
    });
  });

  const sortCounts = (counts: Map<string, number>) =>
    Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([label, count]) => ({ label, count }));

  return {
    totalQuestions: logs.length,
    unansweredQuestions: logs.filter((log) => !log.wasAnswered).length,
    topTopics: sortCounts(topicCounts),
    topIntents: sortCounts(intentCounts),
    recentQuestions: logs.slice(0, 12),
  };
}
