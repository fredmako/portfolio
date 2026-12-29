export default function Education() {
  return (
    <section id="education" className="section-shell border-t border-white/[0.06] px-5 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl"><div className="section-heading mb-10"><span className="section-eyebrow">FOUNDATION</span><h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">Education & certification.</h2><p className="mt-4 text-base leading-7 text-slate-400">The academic foundation behind my engineering practice.</p></div>
        <div className="grid gap-5 lg:grid-cols-[1.2fr_.8fr]">
          <article className="education-card flex gap-5 rounded-2xl p-6 sm:p-8"><div className="education-icon"><svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="m2 9 10-5 10 5-10 5L2 9Z"/><path d="M6 11v5c3.5 3 8.5 3 12 0v-5M22 9v7"/></svg></div><div><p className="section-eyebrow">BACHELOR’S DEGREE · 2025</p><h3 className="mt-2 text-lg font-bold text-white sm:text-xl">Bachelor of Science in Computer Technology</h3><p className="mt-2 text-sm text-slate-400">Multimedia University of Kenya</p><span className="mt-4 inline-flex rounded-lg border border-white/10 bg-white/[.035] px-3 py-2 text-xs font-medium text-slate-300">Second Class Honours (Lower Division)</span></div></article>
          <article className="education-card flex gap-5 rounded-2xl p-6 sm:p-8"><div className="education-icon"><svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z"/><path d="m8.5 12 2.2 2.2 4.8-5"/></svg></div><div><p className="section-eyebrow">PROFESSIONAL CERTIFICATION</p><h3 className="mt-2 text-lg font-bold text-white">Huawei Certified ICT Associate</h3><p className="mt-2 text-sm leading-6 text-slate-400">HCIA — Data Communication</p><p className="mt-3 text-xs text-slate-500">Huawei · Networking fundamentals</p></div></article>
        </div>
      </div>
    </section>
  );
}
