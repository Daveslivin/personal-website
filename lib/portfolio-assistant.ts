export type AssistantSource = {
  label: string;
  url: string;
  type?: "profile" | "resume" | "experience" | "education" | "skills" | "portfolio";
};

export type AssistantAnswer = {
  answer: string;
  sources: AssistantSource[];
  confidence: "high" | "medium" | "low";
  intent: string;
  topics: string[];
  suggestedQuestions: string[];
};

export const starterQuestions = [
  "What PM experience does David have?",
  "Which project best shows product thinking?",
  "What is David's background in data and analytics?",
  "How has David driven measurable outcomes?",
];
