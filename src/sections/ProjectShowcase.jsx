import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects } from '../data/portfolio';
import GlassCard, { SectionHeader } from '../components/ui/Shared';

const categories = ['All', 'Full Stack', 'Frontend', 'Backend', 'Design'];

export default function ProjectShowcase() {
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchCat = category === 'All' || p.category === category;
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });
  }, [category, search]);

  return (
    <section id="projects" className="bg-slate-50 py-24 dark:bg-white/[0.02] md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Projects"
          title="Premium project showcase"
          subtitle="Filter, search, and explore selected work with measurable impact."
        />

        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  category === c
                    ? 'bg-gradient-brand text-white'
                    : 'border border-slate-200/60 bg-white/60 text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="relative">
            <svg className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <input
              type="search"
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-full border border-slate-200/60 bg-white/70 py-2.5 pl-10 pr-4 text-sm backdrop-blur-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-white/10 dark:bg-white/5 sm:w-64"
              aria-label="Search projects"
            />
          </div>
        </div>

        <motion.div layout className="grid gap-8 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.05 }}
              >
                <GlassCard hover className="group overflow-hidden">
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-white/5">
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  </div>
                  <div className="p-6 md:p-8">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="rounded-full bg-brand-500/10 px-3 py-0.5 text-xs font-semibold text-brand-500">
                        {project.category}
                      </span>
                      <div className="flex gap-3 text-xs text-slate-500">
                        <span>{project.stats.users} users</span>
                        <span>★ {project.stats.rating}</span>
                        <span>{project.stats.uptime} uptime</span>
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{project.title}</h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{project.description}</p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {project.technologies.map((t) => (
                        <li key={t} className="rounded-md bg-slate-100 px-2 py-0.5 text-xs dark:bg-white/10">{t}</li>
                      ))}
                    </ul>
                    <ul className="mt-3 space-y-1">
                      {project.achievements.map((a) => (
                        <li key={a} className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400">
                          <span>✓</span> {a}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 flex gap-4">
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-slate-600 hover:text-brand-500 dark:text-slate-400">GitHub →</a>
                      <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-brand-500 hover:text-brand-400">Live Demo →</a>
                    </div>
                  </div>
                </GlassCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <p className="py-12 text-center text-slate-500">No projects match your search.</p>
        )}
      </div>
    </section>
  );
}
