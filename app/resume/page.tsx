import type { Metadata } from "next";
import ResumeTimeline from "@/components/sections/ResumeTimeline";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Work experience, education, skills, and certifications for David Livingston.",
};

export default function ResumePage() {
  return <ResumeTimeline />;
}
