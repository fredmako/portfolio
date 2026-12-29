"use client";

const categories = [
  { title: "Frontend engineering", description: "Responsive interfaces, component systems and accessible product experiences.", icon: "frontend", skills: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML & CSS"] },
  { title: "Backend & integrations", description: "APIs, authentication, application logic and service integrations.", icon: "backend", skills: ["Node.js", "Express.js", "REST APIs", "Authentication", "API Integration"] },
  { title: "Cloud & databases", description: "Cloud-connected applications and structured, reliable data layers.", icon: "cloud", skills: ["Google Cloud", "Supabase", "PostgreSQL", "Firebase", "MongoDB"] },
  { title: "Engineering workflow", description: "Version control, collaboration, deployment and product design.", icon: "tools", skills: ["Git & GitHub", "Vercel", "Figma", "Canva", "Responsive Design", "UI/UX"] },
];

function CategoryIcon({ type }: { type: string }) {
  const cls = "h-5 w-5";
  if (type === "frontend") return <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 6.5h.01M11 6.5h.01"/></svg>;
  if (type === "backend") return <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M8 8 4 12l4 4m8-8 4 4-4 4m-3-11-2 14"/></svg>;
  if (type === "cloud") return <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M7 18h10a4 4 0 0 0 .5-8A6.5 6.5 0 0 0 5 9a4.5 4.5 0 0 0 2 9Z"/></svg>;
  return <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.7 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.7-1l-1.7.6-1.4-2.4 1.4-1.1a7 7 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.7-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.7 1l1.7-.6 1.4 2.4-1.4 1.1a7 7 0 0 1 0 2Z"/></svg>;
}

function SkillMark({ name }: { name: string }) {
  const marks: Record<string, { text: string; color: string }> = {
    React: { text: "⚛", color: "#61dafb" }, "Next.js": { text: "N", color: "#fff" },
    TypeScript: { text: "TS", color: "#3178c6" }, JavaScript: { text: "JS", color: "#f7df1e" },
    "Tailwind CSS": { text: "≈", color: "#38bdf8" }, "HTML & CSS": { text: "</>", color: "#f97316" },
    "Node.js": { text: "JS", color: "#68a063" }, "Express.js": { text: "EX", color: "#e5e7eb" },
    "REST APIs": { text: "API", color: "#a5b4fc" }, Authentication: { text: "ID", color: "#a78bfa" },
    "API Integration": { text: "↔", color: "#60a5fa" }, "Google Cloud": { text: "G", color: "#4285f4" },
    Supabase: { text: "S", color: "#3ecf8e" }, PostgreSQL: { text: "P", color: "#699eca" },
    Firebase: { text: "F", color: "#ffca28" }, MongoDB: { text: "M", color: "#47a248" },
    "Git & GitHub": { text: "⌘", color: "#f8fafc" }, Vercel: { text: "▲", color: "#fff" },
    Figma: { text: "F", color: "#a259ff" }, Canva: { text: "C", color: "#36c5f0" },
    "Responsive Design": { text: "▣", color: "#60a5fa" }, "UI/UX": { text: "✳", color: "#c4b5fd" },
  };
  const mark = marks[name] ?? { text: name.slice(0, 1), color: "#93c5fd" };
  return <span aria-hidden="true" className="skill-mark" style={{ color: mark.color }}>{mark.text}</span>;
}

export default function Skills() {
  return (
    <section id="skills" className="section-shell px-5 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="section-heading mb-12"><span className="section-eyebrow">THE TOOLKIT</span><h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">Tools I use to bring ideas to life.</h2><p className="mt-4 max-w-2xl text-base leading-7 text-slate-400">A focused set of technologies for building complete, reliable digital products — from the first component to production.</p></div>
        <div className="grid gap-5 md:grid-cols-2">
          {categories.map((category, index) => <article key={category.title} className="skill-category-card rounded-2xl p-6 sm:p-7"><div className="mb-6 flex items-start gap-4"><span className="skill-category-icon"><CategoryIcon type={category.icon}/></span><div><p className="mb-1 text-[10px] font-bold tracking-[.2em] text-blue-300">0{index + 1} / SPECIALTY</p><h3 className="text-lg font-bold text-white">{category.title}</h3><p className="mt-2 max-w-md text-sm leading-6 text-slate-400">{category.description}</p></div></div><div className="flex flex-wrap gap-2.5">{category.skills.map(skill => <span key={skill} className="skill-chip inline-flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-200"><SkillMark name={skill}/>{skill}</span>)}</div></article>)}
        </div>
      </div>
    </section>
  );
}
