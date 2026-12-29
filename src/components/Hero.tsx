"use client";

import Image from "next/image";

const links = [
  { label: "GitHub", href: "https://github.com/Fredrickmakori", icon: "github" },
  { label: "Email", href: "mailto:fredmako@gmail.com", icon: "mail" },
];

function SocialIcon({ type }: { type: string }) {
  if (type === "github") return <svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" fill="currentColor" aria-hidden="true"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.75-1.32-3.75-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.1 2.62.1 2.62.87 1.49 2.28 1.06 2.84.81.09-.63.34-1.06.62-1.31-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.62 5.23-5.11 5.5.35.3.66.88.66 1.78v2.64c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/></svg>;
  return <svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>;
}

function TechMark({ name }: { name: string }) {
  if (name === "React") return <svg viewBox="0 0 48 48" className="h-10 w-10" fill="none" stroke="#61dafb" strokeWidth="2"><ellipse cx="24" cy="24" rx="21" ry="8"/><ellipse cx="24" cy="24" rx="21" ry="8" transform="rotate(60 24 24)"/><ellipse cx="24" cy="24" rx="21" ry="8" transform="rotate(120 24 24)"/><circle cx="24" cy="24" r="3.2" fill="#61dafb" stroke="none"/></svg>;
  if (name === "Node.js") return <svg viewBox="0 0 48 48" className="h-10 w-10" fill="none" stroke="#68a063" strokeWidth="2.5" strokeLinejoin="round"><path d="m24 3.5 18 10.2v20.6L24 44.5 6 34.3V13.7L24 3.5Z"/><path d="M18 29c0 3.5 2.1 5.3 5.2 5.3 3.8 0 5.8-2.2 5.8-6V15.8"/></svg>;
  if (name === "Google Cloud") return <svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden="true"><path d="M17 36h19a8 8 0 0 0 1-16 13 13 0 0 0-24-3 9.5 9.5 0 0 0 4 19Z" fill="#4285F4"/><path d="M12 34a9 9 0 0 1 1-17l6 8a6 6 0 0 0-2 11Z" fill="#34A853"/><path d="M13 17a13 13 0 0 1 23 3l-9 3a6 6 0 0 0-8 2Z" fill="#EA4335"/><path d="M18 36h18a8 8 0 0 0 1-16l-9 3a6 6 0 0 1-2 10H18Z" fill="#FBBC04"/></svg>;
  return <span className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-[26px] font-light text-white ring-1 ring-white/15">N</span>;
}

const highlights = [
  { label: "React", detail: "4+ years", icon: <TechMark name="React" /> },
  { label: "Node.js", detail: "3+ years", icon: <TechMark name="Node.js" /> },
  { label: "Google Cloud", detail: "3+ years", icon: <TechMark name="Google Cloud" /> },
  { label: "Next.js", detail: "Modern web apps", icon: <TechMark name="Next.js" /> },
];

export default function Hero() {
  return (
    <section id="home" className="hero-shell relative isolate overflow-hidden px-5 pb-8 pt-28 sm:px-8 lg:px-12 lg:pt-32">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-orb hero-orb-a" aria-hidden="true" />
      <div className="hero-orb hero-orb-b" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid items-center gap-4 lg:min-h-[650px] lg:grid-cols-[1.04fr_.96fr]">
          <div className="relative z-20 max-w-3xl pb-8 pt-8 lg:pb-20 lg:pt-0">
            <div className="hero-status mb-7"><span className="hero-status-dot" /> SOFTWARE ENGINEER <span className="hero-status-line" /> KENYA · OPEN TO OPPORTUNITIES</div>
            <h1 className="max-w-4xl text-[clamp(3.2rem,7vw,6.5rem)] font-extrabold leading-[.91] tracking-[-.065em] text-white">
              Fredrick Makori <span className="hero-name-gradient block">Omwando.</span>
            </h1>
            <p className="mt-7 text-lg font-semibold tracking-[-.02em] text-slate-200 sm:text-xl">Full-Stack Developer <span className="px-1 text-blue-400">/</span> Frontend Engineer</p>
            <p className="mt-5 max-w-xl text-[15px] leading-8 text-slate-400 sm:text-base">
              I design and build thoughtful digital products — from polished React interfaces to dependable APIs, cloud integrations and multi-tenant platforms.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#work" className="hero-primary-button inline-flex items-center gap-3 rounded-xl px-6 py-3.5 text-sm font-bold text-white">Explore my work <span aria-hidden="true">↗</span></a>
              <a href="#contact" className="hero-secondary-button inline-flex items-center gap-3 rounded-xl px-6 py-3.5 text-sm font-semibold text-white">Get in touch <span aria-hidden="true">→</span></a>
            </div>
            <div className="mt-8 flex items-center gap-3">
              {links.map((link) => <a key={link.label} href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined} aria-label={link.label} className="hero-social-link"><SocialIcon type={link.icon} /></a>)}
              <span className="ml-2 text-xs font-medium tracking-wide text-slate-500">CODE · BUILD · SHIP</span>
            </div>
          </div>
          <div className="hero-portrait-wrap relative mx-auto flex w-full max-w-[600px] items-end justify-center lg:h-[650px] lg:max-w-none">
            <div className="hero-portrait-frame" aria-hidden="true" />
            <div className="hero-portrait-glow" aria-hidden="true" />
            <Image src="/profile.jpg" alt="Professional portrait of Fredrick Makori Omwando" width={900} height={1100} priority className="hero-portrait relative z-10 w-full max-w-[550px] object-contain object-bottom" />
            <div className="hero-portrait-caption"><span className="h-2 w-2 rounded-full bg-emerald-400" /> Building useful things with code</div>
          </div>
        </div>
        <div className="relative z-20 grid grid-cols-2 gap-3 border-t border-white/10 pt-5 sm:gap-4 lg:grid-cols-4">
          {highlights.map((item) => <div key={item.label} className="hero-tech-card flex items-center gap-3 rounded-2xl px-3 py-4 sm:gap-4 sm:px-5"><div className="shrink-0">{item.icon}</div><div className="min-w-0"><p className="truncate text-sm font-bold text-white sm:text-base">{item.label}</p><p className="mt-1 text-xs text-slate-400 sm:text-sm">{item.detail}</p></div></div>)}
        </div>
      </div>
    </section>
  );
}
