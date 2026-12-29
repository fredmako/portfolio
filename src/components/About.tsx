export default function About() {
  return (
    <section id="about" className="section-shell border-t border-white/[0.06] px-5 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <div className="relative mx-auto w-full max-w-sm">
          <div className="absolute -inset-4 rounded-[2rem] bg-blue-600/10 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900 p-3">
            <img src="/profile.jpg" alt="Fredrick Makori Omwando" className="aspect-[4/5] w-full rounded-[1.5rem] object-cover object-top" />
          </div>
        </div>
        <div>
          <span className="section-eyebrow">A LITTLE ABOUT ME</span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">Engineering useful ideas into real products.</h2>
          <p className="mt-6 text-base leading-8 text-slate-400">I am Fredrick Makori Omwando, a Software Engineer focused on frontend engineering and full-stack development. I enjoy creating responsive interfaces, robust APIs and data-driven dashboards that solve practical problems.</p>
          <p className="mt-4 text-base leading-8 text-slate-400">I hold a Bachelor of Science in Computer Technology from Multimedia University of Kenya, graduating in 2025. My work spans business platforms, healthcare systems, social tools and creative products.</p>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-white/[0.035] p-4"><p className="text-2xl font-extrabold text-white">4+</p><p className="mt-1 text-xs text-slate-400">Years with React</p></div>
            <div className="rounded-xl border border-white/10 bg-white/[0.035] p-4"><p className="text-2xl font-extrabold text-white">3+</p><p className="mt-1 text-xs text-slate-400">Years with Node.js</p></div>
            <div className="rounded-xl border border-white/10 bg-white/[0.035] p-4"><p className="text-2xl font-extrabold text-white">2025</p><p className="mt-1 text-xs text-slate-400">Graduate</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}
