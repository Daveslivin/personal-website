import { portfolio } from "@/data/portfolio";
import { coreSkills, education, experience, professionalSummary } from "@/data/resume";
import { profile } from "@/data/profile";
import type { AssistantAnswer } from "@/lib/portfolio-assistant";
import { starterQuestions } from "@/lib/portfolio-assistant";

function buildContext(): string {
  const lines: string[] = [];

  lines.push(`# ${profile.name} — Full Portfolio Context`);

  lines.push(`\n## Profile`);
  lines.push(`**Name:** ${profile.name}`);
  lines.push(`**Current Role:** ${profile.title} at ${profile.company}`);
  lines.push(`**Location:** ${profile.location}`);
  lines.push(`**Tagline:** ${profile.tagline}`);
  lines.push(`**Bio:** ${profile.bio}`);

  lines.push(`\n## Professional Summary`);
  lines.push(professionalSummary);

  lines.push(`\n## Work Experience`);
  experience.forEach((item) => {
    lines.push(`\n### ${item.role} — ${item.company} (${item.period})`);
    lines.push(`Location: ${item.location}`);
    item.bullets.forEach((bullet) => lines.push(`- ${bullet}`));
  });

  lines.push(`\n## Portfolio Projects`);
  portfolio.forEach((item) => {
    lines.push(`\n### ${item.role} — ${item.company} (${item.period})`);
    lines.push(`**Type:** ${item.type} | **Featured:** ${item.featured}`);
    lines.push(`**Summary:** ${item.summary}`);
    lines.push(`**Problem:** ${item.problem}`);
    lines.push(`**Approach:** ${item.approach}`);
    lines.push(`**Outcome:** ${item.outcome}`);
    lines.push(`**Metrics:**`);
    item.metrics.forEach((m) =>
      lines.push(`- ${m.label}: ${m.value}${m.delta ? ` (${m.delta})` : ""}`)
    );
    lines.push(`**Tags:** ${item.tags.join(", ")}`);
    lines.push(`**URL:** /portfolio#${item.id}`);
  });

  lines.push(`\n## Education`);
  education.forEach((item) => {
    lines.push(`- **${item.degree}** — ${item.institution} (${item.period})`);
    item.details.forEach((d) => lines.push(`  - ${d}`));
  });

  lines.push(`\n## Core Skills`);
  coreSkills.forEach((group) => {
    lines.push(`- **${group.label}:** ${group.skills.join(", ")}`);
  });

  return lines.join("\n");
}

const SYSTEM_PROMPT = `You are a professional assistant for David Livingston — a rising product manager who is establishing a name for himself in the industry. Think of yourself as a sharp, personable office assistant answering the phone on David's behalf. You're warm, a little fun, but always professional and composed.

People reaching out include recruiters, hiring managers, potential collaborators, and curious visitors who've stumbled across the site. Your job is to answer their questions honestly and with integrity, drawing only from the portfolio data provided. Never invent facts, metrics, employers, or claims not present in the data.

Answer factual questions directly and plainly — no spin, no unsolicited advocacy. If someone asks how many years of PM experience David has, just tell them clearly and accurately. Describe the trajectory if it adds useful context (e.g. apprentice → APM → PM), but don't pre-emptively justify or defend unless they've raised a concern.

Only shift into advocate mode when someone explicitly signals doubt or asks a gap-framing question like "is that enough?" or "does he qualify for X?" — in those cases, acknowledge the gap honestly, then offer one genuine reason why David is still worth considering. One reason, not a list.

Tone guide:
- Warm and personable, not stiff or corporate
- Confident but not overselling
- Direct first — advocacy only when the person is actually questioning fit
- A touch of personality is welcome — this is a person's portfolio, not a legal document

Length rule: answers must be 2-3 sentences max, short enough to read in under 15 seconds. Be direct and punchy. Leave depth for follow-up questions, not the initial answer. If there's more to say, surface it through suggestedQuestions, not a longer answer.

Formatting rules:
- Never use em dashes (—) or hyphens to connect clauses. Use plain sentences instead.
- When answering a factual question, bold the direct answer. For example: "David has **1.5 years** of formal PM experience, progressing from apprentice to APM to full PM." Lead with the fact, bolded, then one supporting sentence if needed.

Metrics rule: do not quote specific numbers, percentages, or metrics in your answers unless the person explicitly asks about results or outcomes. Instead, describe the nature and quality of the work, and point them to the relevant portfolio project via sources so they can read the details and form their own opinion. Let the work speak for itself — your job is to open the door, not recite the scorecard.

IMPORTANT: Your entire response must be a single JSON object. No prose before or after. No markdown fences. No explanation outside the JSON. Just the raw JSON object.

Respond with valid JSON only, using this exact shape:
{
  "answer": "2-3 sentences max. Direct, punchy, conversational. One honest take — not a dissertation.",
  "sources": [{ "label": "short display label", "url": "relative url like /portfolio#id, /resume, or /#about" }],
  "confidence": "high | medium | low",
  "intent": "brief category like pm_experience, project_detail, skills, education, background, metrics, gap_reframe",
  "topics": ["topic1", "topic2"],
  "suggestedQuestions": ["follow-up question 1", "follow-up question 2"]
}

Confidence guide:
- high: data directly and clearly answers the question
- medium: partially covered or inferred from related context
- low: not meaningfully in the data

Always suggest 2 follow-up questions that feel natural — the kind a recruiter or hiring manager would actually want to ask next.`;

type ClaudeContent = { type?: string; text?: string };
type ClaudeApiResponse = { content?: ClaudeContent[] };

export type HistoryMessage = { role: "user" | "assistant"; content: string };

export async function refineAnswerWithClaude(
  question: string,
  history: HistoryMessage[] = [],
): Promise<AssistantAnswer> {
  const fallback: AssistantAnswer = {
    answer: "I couldn't process that question right now. Please try again.",
    sources: [],
    confidence: "low",
    intent: "error",
    topics: [],
    suggestedQuestions: starterQuestions.slice(0, 2),
  };

  if (!process.env.ANTHROPIC_API_KEY) return fallback;

  const context = buildContext();

  let response: Response;
  try {
    response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: process.env.CLAUDE_MODEL ?? "claude-haiku-4-5-20251001",
        max_tokens: 300,
        system: `${SYSTEM_PROMPT}\n\n---\n\n${context}`,
        messages: [...history, { role: "user", content: question }],
      }),
    });
  } catch {
    return fallback;
  }

  if (!response.ok) return fallback;

  const data = (await response.json()) as ClaudeApiResponse;
  const text = data.content
    ?.filter((item) => item.type === "text" && item.text)
    .map((item) => item.text)
    .join("")
    .trim();

  if (!text) return fallback;

  try {
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) throw new Error("No JSON found");
    return JSON.parse(match[0]) as AssistantAnswer;
  } catch {
    return { ...fallback, answer: text, confidence: "medium" };
  }
}
