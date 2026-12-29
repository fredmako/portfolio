export default function Contact() {
  return (
    <section id="contact" className="section-shell border-t border-white/[0.06] px-5 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-2xl">
          <span className="section-eyebrow">LET’S CONNECT</span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">Have a project or opportunity in mind?</h2>
          <p className="mt-4 leading-7 text-slate-400">I’m open to discussing software engineering roles, collaborations and thoughtful digital products. Reach out and let’s talk.</p>
        </div>
        <div className="grid gap-5 lg:grid-cols-[.9fr_1.1fr]">
          <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-blue-950/60 to-slate-950 p-7 sm:p-9">
            <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>
            </div>
            <p className="text-sm font-semibold text-slate-400">EMAIL ME</p>
            <a href="mailto:fredmako@gmail.com" className="mt-2 inline-block break-all text-xl font-bold text-white transition-colors hover:text-blue-300 sm:text-2xl">fredmako@gmail.com</a>
            <p className="mt-5 text-sm leading-6 text-slate-400">The best way to reach me for professional opportunities and project conversations.</p>
            <a href="mailto:fredmako@gmail.com" className="mt-8 inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-500">Send an email <span aria-hidden="true">↗</span></a>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#0b1628] p-7 sm:p-9">
            <h3 className="text-xl font-bold text-white">Find me online</h3>
            <p className="mt-2 text-sm leading-6 text-slate-400">Explore my code and the products I’ve been building.</p>
            <a href="https://github.com/Fredrickmakori" target="_blank" rel="noopener noreferrer" className="mt-7 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.035] p-4 transition hover:border-blue-400/40 hover:bg-blue-500/[0.06]">
              <span className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white"><svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.75-1.32-3.75-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.1 2.62.1 2.62.87 1.49 2.28 1.06 2.84.81.09-.63.34-1.06.62-1.31-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.62 5.23-5.11 5.5.35.3.66.88.66 1.78v2.64c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/></svg></span><span><span className="block text-sm font-semibold text-white">GitHub</span><span className="mt-1 block text-xs text-slate-400">github.com/Fredrickmakori</span></span></span><span className="text-lg text-blue-300">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
