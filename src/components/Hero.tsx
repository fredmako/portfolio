"use client";

import Image from "next/image";

function ArrowIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4"><path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function GithubIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="currentColor"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.75-1.32-3.75-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.1 2.62.1 2.62.87 1.49 2.28 1.06 2.84.81.09-.63.34-1.06.62-1.31-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.62 5.23-5.11 5.5.35.3.66.88.66 1.78v2.64c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/></svg>;
}

function MailIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>;
}

function ReactMark() {
  return <svg viewBox="0 0 48 48" className="h-11 w-11" aria-hidden="true" fill="none" stroke="#22d3ee" strokeWidth="2.2"><ellipse cx="24" cy="24" rx="21" ry="8"/><ellipse cx="24" cy="24" rx="21" ry="8" transform="rotate(60 24 24)"/><ellipse cx="24" cy="24" rx="21" ry="8" transform="rotate(120 24 24)"/><circle cx="24" cy="24" r="3.5" fill="#22d3ee" stroke="none"/></svg>;
}

function NodeMark() {
  return <svg viewBox="0 0 48 48" className="h-11 w-11" aria-hidden="true" fill="none" stroke="#62d84e" strokeWidth="2.5" strokeLinejoin="round"><path d="m24 4 17 9.5v21L24 44 7 34.5v-21L24 4Z"/><path d="M18 29c0 3 2 5 5 5 4 0 6-2 6-6V16m-11 0h11"/></svg>;
}

function CloudMark() {
  return <svg viewBox="0 0 48 48" className="h-11 w-11" aria-hidden="true"><path d="M17 36h19a8 8 0 0 0 1-16 13 13 0 0 0-24-3 9.5 9.5 0 0 0 4 19Z" fill="#4285F4"/><path d="M12 34a9 9 0 0 1 1-17l6 8a6 6 0 0 0-2 11Z" fill="#34A853"/><path d="M13 17a13 13 0 0 1 23 3l-9 3a6 6 0 0 0-8 2Z" fill="#EA4335"/><path d="M18 36h18a8 8 0 0 0 1-16l-9 3a6 6 0 0 1-2 10H18Z" fill="#FBBC04"/></svg>;
}

function NextMark() {
  return <div className="flex h-11 w-11 items-center justify-center rounded-full bg-black text-white ring-1 ring-white/10"><span className="text-3xl font-light leading-none">N</span></div>;
}

const highlights = [
  { label: "React", detail: "4+ Years Experience", icon: <ReactMark /> },
  { label: "Node.js", detail: "3+ Years Experience", icon: <NodeMark /> },
  { label: "Google Cloud", detail: "3+ Years Experience", icon: <CloudMark /> },
  { label: "Next.js", detail: "Modern Web Apps", icon: <NextMark /> },
];

export default function Hero() {
  return (
    <section id="home" className="hero-shell relative isolate overflow-hidden px-5 pb-8 pt-28 sm:px-8 lg:px-12 lg:pb-10 lg:pt-36">
      <div className="hero-glow hero-glow-one" aria-hidden="true" />
      <div className="hero-glow hero-glow-two" aria-hidden="true" />
      <div className="mx-auto max-w-7xl">
        <div className="grid min-h-[570px] items-center gap-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-2">
          <div className="relative z-10 max-w-3xl pb-4 lg:pb-16">
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.045] px-4 py-2.5 text-sm font-medium text-slate-100 shadow-lg shadow-black/10 backdrop-blur">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_14px_rgba(52,211,153,.8)]" />
              Software Engineer
              <span className="text-slate-500">→</span>
            </div>
            <h1 className="max-w-4xl text-5xl font-extrabold leading-[.98] tracking-[-.055em] text-white sm:text-6xl md:text-7xl xl:text-[6.2rem]">
              Fredrick Makori
              <span className="hero-name-gradient block">Omwando</span>
            </h1>
            <p className="mt-7 text-xl font-medium tracking-tight text-slate-300 sm:text-2xl">
              Full Stack Developer <span className="text-slate-600">|</span> Problem Solver <span className="text-slate-600">|</span> Innovator
            </p>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
              I build modern, scalable and user-friendly web applications using React, Next.js, Node.js and Google Cloud. I’m passionate about turning ideas into powerful digital solutions.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a href="#work" className="hero-primary-button inline-flex items-center gap-3 rounded-full px-7 py-4 text-sm font-bold text-white sm:text-base">
                <span className="text-lg">‹ ›</span> View My Projects <ArrowIcon />
              </a>
              <a href="#contact" className="hero-secondary-button inline-flex items-center gap-3 rounded-full px-7 py-4 text-sm font-semibold text-white sm:text-base">
                <MailIcon /> Contact Me
              </a>
            </div>
            <div className="mt-8 flex items-center gap-3">
              <a href="https://github.com/Fredrickmakori" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="hero-social-link"><GithubIcon /></a>
              <a href="mailto:fredmako@gmail.com" aria-label="Email Fredrick" className="hero-social-link"><MailIcon /></a>
              <a href="#work" aria-label="View portfolio projects" className="hero-social-link"><span className="text-xl">⌘</span></a>
            </div>
          </div>
          <div className="hero-portrait-wrap relative mx-auto flex w-full max-w-[610px] items-end justify-center lg:mt-0 lg:h-[650px] lg:max-w-none">
            <div className="hero-portrait-halo" aria-hidden="true" />
            <div className="hero-portrait-shape" aria-hidden="true" />
            <Image src="/profile.jpg" alt="Portrait of Fredrick Makori Omwando" width={900} height={1100} priority className="hero-portrait relative z-10 w-full max-w-[560px] object-contain object-bottom" />
          </div>
        </div>
        <div className="relative z-20 grid grid-cols-2 gap-3 sm:gap-4 lg:-mt-1 lg:grid-cols-4">
          {highlights.map((item) => (
            <div key={item.label} className="hero-skill-card flex min-h-[100px] items-center gap-3 rounded-2xl px-4 py-4 sm:gap-4 sm:px-6">
              <div className="shrink-0">{item.icon}</div>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-white sm:text-base">{item.label}</p>
                <p className="mt-1 text-xs text-slate-400 sm:text-sm">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
