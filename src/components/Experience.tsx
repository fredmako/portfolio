const roles = [
  { period: "3 years", role: "System Administrator", company: "Ajiry · Kisii, Kenya", points: ["Supported users and maintained day-to-day IT systems and services.", "Troubleshot hardware, software and connectivity issues to keep teams productive.", "Helped improve the reliability and usability of workplace technology."] },
  { period: "2023 — Present", role: "Freelance Full-Stack Developer", company: "Independent · Remote", points: ["Designed and built web applications across healthcare, business and social-product use cases.", "Developed responsive interfaces with React, Next.js, TypeScript and Tailwind CSS.", "Built backend services and integrations using Node.js, APIs and relational databases.", "Managed delivery from requirements and architecture through testing and deployment."] },
];

export default function Experience() {
  return (
    <section id="experience" className="section-shell border-t border-white/[0.06] px-5 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl"><div className="section-heading mb-12"><span className="section-eyebrow">WHERE I’VE MADE AN IMPACT</span><h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">Experience built through doing.</h2><p className="mt-4 text-base leading-7 text-slate-400">A mix of hands-on IT operations and end-to-end software development.</p></div>
        <div className="grid gap-5 lg:grid-cols-2">{roles.map((role,index)=><article key={role.role} className="experience-card rounded-2xl p-6 sm:p-8"><div className="mb-6 flex items-center justify-between gap-3"><span className="rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1.5 text-xs font-semibold text-blue-200">{role.period}</span><span className="text-xs font-bold tracking-[.16em] text-slate-600">0{index+1}</span></div><h3 className="text-xl font-bold text-white">{role.role}</h3><p className="mt-2 text-sm font-medium text-blue-300">{role.company}</p><ul className="mt-6 space-y-3">{role.points.map(point=><li key={point} className="flex gap-3 text-sm leading-6 text-slate-400"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400"/>{point}</li>)}</ul></article>)}</div>
      </div>
    </section>
  );
}
