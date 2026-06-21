"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { profile } from "@/data/profile";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/resume", label: "Resume" },
  { href: "/#book", label: "Book a Call" },
  { href: "/#contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-slate-800 bg-slate-950/90 shadow-sm backdrop-blur-md"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-10 lg:px-16">
        <Link
          href="/"
          className="font-semibold tracking-tight text-slate-100 transition-colors hover:text-brand-400"
        >
          {profile.name.split(" ")[0]}
          <span className="text-brand-500">.</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-brand-400",
                pathname === link.href ? "text-brand-400" : "text-slate-400",
              )}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={profile.appUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 transition-colors hover:text-brand-400"
          >
            App
            <ExternalLink size={13} />
          </a>
        </nav>

        <button
          className="flex flex-col gap-1.5 p-2 md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={cn("block h-0.5 w-6 bg-slate-300 transition-transform duration-200", menuOpen && "translate-y-2 rotate-45")} />
          <span className={cn("block h-0.5 w-6 bg-slate-300 transition-opacity duration-200", menuOpen && "opacity-0")} />
          <span className={cn("block h-0.5 w-6 bg-slate-300 transition-transform duration-200", menuOpen && "-translate-y-2 -rotate-45")} />
        </button>
      </div>

      {menuOpen && (
        <div className="border-b border-slate-800 bg-slate-950 px-6 pb-4 md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block py-2 text-sm font-medium text-slate-300 transition-colors hover:text-brand-400"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={profile.appUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-1.5 py-2 text-sm font-medium text-slate-300 transition-colors hover:text-brand-400"
          >
            App
            <ExternalLink size={13} />
          </a>
        </div>
      )}
    </header>
  );
}
