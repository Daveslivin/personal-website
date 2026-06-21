import type { Metadata } from "next";
import PortfolioGrid from "@/components/sections/PortfolioGrid";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Case studies and projects across product management, analytics, and real estate.",
};

export default function PortfolioPage() {
  return <PortfolioGrid />;
}
