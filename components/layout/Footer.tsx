import Link from "next/link";
import { ExternalLink, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 md:flex-row md:px-10 lg:px-16">
        <p className="text-sm text-slate-500">
          Copyright {new Date().getFullYear()} {profile.name}. Built with Next.js & Tailwind.
        </p>
        <div className="flex items-center gap-5">
          <Link href={`mailto:${profile.email}`} aria-label="Email" className="text-slate-500 transition-colors hover:text-brand-400">
            <Mail size={18} />
          </Link>
          <Link href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-slate-500 transition-colors hover:text-brand-400">
            <Linkedin size={18} />
          </Link>
          <Link href={profile.appUrl} target="_blank" rel="noopener noreferrer" aria-label="Paycheck by Paycheck" className="text-slate-500 transition-colors hover:text-brand-400">
            <ExternalLink size={18} />
          </Link>
          {profile.github && (
            <Link href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-slate-500 transition-colors hover:text-brand-400">
              <Github size={18} />
            </Link>
          )}
        </div>
      </div>
    </footer>
  );
}
