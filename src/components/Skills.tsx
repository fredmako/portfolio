"use client";

const categories = [
  { title: "Frontend Development", description: "Building responsive, accessible interfaces and polished product experiences.", skills: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML & CSS"] },
  { title: "Backend & APIs", description: "Designing reliable services, integrations and application architecture.", skills: ["Node.js", "Express.js", "REST APIs", "Authentication", "API Integration"] },
  { title: "Cloud & Data", description: "Connecting applications to secure, scalable cloud and data services.", skills: ["Google Cloud", "Supabase", "PostgreSQL", "Firebase", "MongoDB"] },
  { title: "Tools & Product", description: "Shipping maintainable software with thoughtful collaboration and delivery.", skills: ["Git & GitHub", "Vercel", "Figma", "Canva", "Responsive Design", "UI/UX"] },
];

function SkillGlyph({ type }: { type: string }) {
  const common = "h-7 w-7";
  if (type === "React") return <svg viewBox="0 0 48 48" className={common} fill="none" stroke="#22d3ee" strokeWidth="2"><ellipse cx="24" cy="24" rx="21" ry="8"/><ellipse cx="24" cy="24" rx="21" ry="8" transform="rotate(60 24 24)"/><ellipse cx="24" cy="24" rx="21" ry="8" transform="rotate(120 24 24)"/><circle cx="24" cy="24" r="3" fill="#22d3ee"/></svg>;
  if (type === "Node.js") return <svg viewBox="0 0 48 48" className={common} fill="none" stroke="#62d84e" strokeWidth="2.5"><path d="m24 4 17 9.5v21L24 44 7 34.5v-21L24 4Z"/><path d="M18 29c0 3 2 5 5 5 4 0 6-2 6-6V16"/></svg>;
  if (type === "Google Cloud") return <svg viewBox="0 0 48 48" className={common}><path d="M17 36h19a8 8 0 0 0 1-16 13 13 0 0 0-24-3 9.5 9.5 0 0 0 4 19Z" fill="#4285F4"/><path d="M12 34a9 9 0 0 1 1-17l6 8a6 6 0 0 0-2 11Z" fill="#34A853"/><path d="M13 17a13 13 0 0 1 23 3l-9 3a6 6 0 0 0-8 2Z" fill="#EA4335"/><path d="M18 36h18a8 8 0 0 0 1-16l-9 3a6 6 0 0 1-2 10H18Z" fill="#FBBC04"/></svg>;
  if (type === "Next.js") return <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black text-lg text-white">N</span>;
  const initials: Record<string, string> = { TypeScript: "TS", JavaScript: "JS", "Tailwind CSS": "T", "HTML & CSS": "</>", "Express.js": "EX", "REST APIs": "API", Authentication: "AU", "API Integration": "↔", Supabase: "S", PostgreSQL: "DB", Firebase: "F", MongoDB: "M", "Git & GitHub": "GH", Vercel: "▲", Figma: "F", Canva: "C", "Responsive Design": "R", "UI/UX": "UX" };
  return <span className="flex h-7 min-w-7 items-center justify-center rounded-lg bg-blue-500/10 px-1.5 text-[10px] font-black tracking-tight text-blue-300">{initials[type] ?? type.slice(0, 2).toUpperCase()}</span>;
}

export default function Skills() {
  return (
    <section id="skills" className="section-shell px-5 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="section-heading mb-12">
          <span className="section-eyebrow">WHAT I WORK WITH</span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">Skills & Technologies</h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-400">A practical toolkit for taking products from an idea to a reliable, production-ready experience.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {categories.map((category) => (
            <article key={category.title} className="skill-category-card rounded-2xl p-6 sm:p-7">
              <div className="mb-5 flex items-start justify-between gap-4">
                <div><h3 className="text-lg font-bold text-white">{category.title}</h3><p className="mt-2 max-w-md text-sm leading-6 text-slate-400">{category.description}</p></div>
                <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-blue-400 shadow-[0_0_12px_rgba(59,130,246,.8)]" />
              </div>
              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill) => <span key={skill} className="skill-chip inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-slate-200"><SkillGlyph type={skill} />{skill}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
