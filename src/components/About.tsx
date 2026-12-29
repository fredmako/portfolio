export default function About() {
  return (
    <section id="about" className="section-shell border-t border-white/[0.06] px-5 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[.82fr_1.18fr]">
        <div className="relative mx-auto w-full max-w-[390px]">
          <div className="absolute -inset-5 rounded-[2rem] bg-blue-600/10 blur-3xl" />
          <div className="relative overflow-hidden rounded-[1.8rem] border border-white/10 bg-[#0b1729] p-2.5 shadow-2xl shadow-black/30"><img src="/profile.jpg" alt="Fredrick Makori Omwando" loading="lazy" className="aspect-[4/5] w-full rounded-[1.35rem] object-cover object-top" /></div>
          <div className="absolute -bottom-5 -right-4 rounded-2xl border border-blue-300/20 bg-[#0b1729] px-5 py-3 shadow-xl"><p className="text-[10px] font-bold tracking-[.18em] text-blue-300">BASED IN</p><p className="mt-1 text-sm font-semibold text-white">Kisii, Kenya</p></div>
        </div>
        <div><span className="section-eyebrow">A LITTLE ABOUT ME</span><h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">Curious by nature. An engineer by craft.</h2><p className="mt-6 text-base leading-8 text-slate-400">I’m Fredrick Makori Omwando, a software engineer focused on frontend engineering and full-stack development. I enjoy turning complex requirements into clear interfaces, dependable APIs and practical digital products.</p><p className="mt-4 text-base leading-8 text-slate-400">I graduated in Computer Technology from Multimedia University of Kenya in 2025. My work spans business platforms, healthcare systems, social products and creative technology.</p>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3"><div className="about-stat"><p className="text-2xl font-extrabold text-white">4+</p><p className="mt-1 text-xs text-slate-400">Years with React</p></div><div className="about-stat"><p className="text-2xl font-extrabold text-white">3+</p><p className="mt-1 text-xs text-slate-400">Years with Node.js</p></div><div className="about-stat"><p className="text-2xl font-extrabold text-white">2025</p><p className="mt-1 text-xs text-slate-400">Graduate</p></div></div>
        </div>
      </div>
    </section>
  );
}
