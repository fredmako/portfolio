"use client";

import { useState } from "react";
import Link from "next/link";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#work", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 border-b border-white/[0.08]">
      <nav className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link href="/" className="flex items-center gap-3" aria-label="Fredrick Makori home">
          <span className="brand-mark">FM</span>
          <span className="text-lg font-bold tracking-tight text-white sm:text-xl">Fredrick Makori</span>
        </Link>
        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className={link.href === "#home" ? "nav-link nav-link-active" : "nav-link"}>{link.label}</a>
          ))}
        </div>
        <a href="#contact" className="nav-cta hidden items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white lg:inline-flex">
          Let’s Talk <span aria-hidden="true">↗</span>
        </a>
        <button onClick={() => setIsOpen(!isOpen)} className="rounded-xl border border-white/10 p-2.5 text-slate-200 lg:hidden" aria-label={isOpen ? "Close menu" : "Open menu"} aria-expanded={isOpen}>
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8"><path strokeLinecap="round" d={isOpen ? "M6 6l12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"} /></svg>
        </button>
      </nav>
      {isOpen && (
        <div className="mobile-nav border-t border-white/10 px-5 pb-5 pt-3 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navLinks.map((link) => <a key={link.href} href={link.href} onClick={() => setIsOpen(false)} className="rounded-lg px-3 py-3 text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white">{link.label}</a>)}
            <a href="#contact" onClick={() => setIsOpen(false)} className="mt-2 rounded-xl bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white">Contact Me</a>
          </div>
        </div>
      )}
    </header>
  );
}
