import { NextResponse } from "next/server";
import { refineAnswerWithClaude, type HistoryMessage } from "@/lib/claude-answer";
import { createLogEntry, logAssistantQuestion } from "@/lib/assistant-logs";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      question?: string;
      sessionId?: string;
      history?: HistoryMessage[];
    };

    const question = body.question?.trim() ?? "";

    if (question.length > 500) {
      return NextResponse.json(
        { error: "Questions must be 500 characters or fewer." },
        { status: 400 },
      );
    }

    const history = (body.history ?? []).slice(-12); // cap at 6 turns
    const result = await refineAnswerWithClaude(question, history);

    if (question) {
      const entry = createLogEntry(question, result, body.sessionId);
      await logAssistantQuestion(entry).catch((err: unknown) => {
        console.error("Failed to log assistant question", err);
      });
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error("Portfolio assistant failed", error);
    return NextResponse.json(
      { error: "The portfolio assistant could not answer right now." },
      { status: 500 },
    );
  }
}
