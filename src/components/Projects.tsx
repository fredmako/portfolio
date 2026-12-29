"use client";

import { useState } from "react";

interface Project {
  name: string; slug: string; description: string; category: string; technologies: string[];
  url: string; github?: string; screenshots: string[]; features: string[];
  caseStudy: { overview: string; problem: string; solution: string; technicalImplementation: string; challenges: string; uiUx: string; };
}
interface ProjectsProps { projects: Project[]; categories: string[]; }

export default function Projects({ projects, categories }: ProjectsProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const filtered = activeCategory === "All" ? projects : projects.filter(p => p.category === activeCategory);

  return (
    <section id="work" className="section-shell border-t border-white/[0.06] px-5 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end"><div className="section-heading"><span className="section-eyebrow">SELECTED WORK</span><h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">A few things I’ve brought to life.</h2><p className="mt-4 max-w-2xl text-base leading-7 text-slate-400">Real products, practical problems and the engineering behind them.</p></div><span className="text-sm text-slate-500">{filtered.length} projects <span className="text-blue-400">/</span> selected work</span></div>
        <div className="mb-8 flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Filter projects">
          {categories.map(category => <button key={category} type="button" onClick={() => setActiveCategory(category)} aria-pressed={activeCategory === category} className={`project-filter shrink-0 rounded-full px-4 py-2.5 text-xs font-semibold transition ${activeCategory === category ? "project-filter-active" : ""}`}>{category}</button>)}
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((project, index) => <article key={project.slug} className={`project-card group overflow-hidden rounded-2xl ${index === 0 && activeCategory === "All" ? "md:col-span-2 xl:col-span-2" : ""}`}>
            <div className={`project-image-wrap relative overflow-hidden ${index === 0 && activeCategory === "All" ? "aspect-[16/8]" : "aspect-[16/9]"}`}>
              {project.screenshots[0] ? <img src={project.screenshots[0]} alt={`${project.name} product interface preview`} loading="lazy" className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.035]" /> : <div className="flex h-full items-center justify-center text-5xl font-bold text-blue-300">{project.name.charAt(0)}</div>}
              <div className="project-image-overlay" />
              <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-[#07111f]/80 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.15em] text-blue-200 backdrop-blur">{project.category}</span>
              <span className="absolute bottom-4 right-4 rounded-full border border-white/15 bg-[#07111f]/80 px-3 py-1.5 text-[10px] font-semibold text-white backdrop-blur">PROJECT {String(index + 1).padStart(2, "0")}</span>
            </div>
            <div className="p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4"><h3 className="text-xl font-bold tracking-tight text-white">{project.name}</h3><span className="text-xl text-blue-300 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">↗</span></div>
              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">{project.technologies.slice(0, 4).map(tech => <span key={tech} className="project-tech rounded-md px-2.5 py-1.5 text-[11px] font-medium text-slate-300">{tech}</span>)}</div>
              <div className="mt-6 flex items-center gap-5 border-t border-white/[.07] pt-5"><a href={project.url} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-blue-300 transition hover:text-white">Visit project <span aria-hidden="true">↗</span></a><button type="button" onClick={() => setSelectedProject(project)} className="text-sm font-semibold text-slate-400 transition hover:text-white">Explore case study <span aria-hidden="true">→</span></button></div>
            </div>
          </article>)}
        </div>
        {selectedProject && <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md" onClick={() => setSelectedProject(null)}><div role="dialog" aria-modal="true" aria-labelledby="case-study-title" className="case-study-panel max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl" onClick={e => e.stopPropagation()}><div className="sticky top-0 flex items-center justify-between border-b border-white/10 bg-[#0b1525]/95 p-5 backdrop-blur"><div><p className="section-eyebrow">PROJECT CASE STUDY</p><h3 id="case-study-title" className="mt-1 text-xl font-bold text-white">{selectedProject.name}</h3></div><button type="button" onClick={() => setSelectedProject(null)} aria-label="Close case study" className="rounded-full border border-white/10 p-2 text-slate-300 hover:bg-white/10">✕</button></div><div className="space-y-6 p-6 sm:p-8"><div><h4 className="mb-2 font-bold text-white">Overview</h4><p className="text-sm leading-7 text-slate-400">{selectedProject.caseStudy.overview}</p></div><div><h4 className="mb-2 font-bold text-white">Problem</h4><p className="text-sm leading-7 text-slate-400">{selectedProject.caseStudy.problem}</p></div><div><h4 className="mb-2 font-bold text-white">Solution</h4><p className="text-sm leading-7 text-slate-400">{selectedProject.caseStudy.solution}</p></div><div><h4 className="mb-2 font-bold text-white">Technical implementation</h4><p className="text-sm leading-7 text-slate-400">{selectedProject.caseStudy.technicalImplementation}</p></div><a href={selectedProject.url} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-500">Open project ↗</a></div></div></div>}
      </div>
    </section>
  );
}
