import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { journeyTimeline } from '../data/portfolio';
import GlassCard, { SectionHeader } from '../components/ui/Shared';

const filters = ['All', 'Education', 'Certification', 'Achievement', 'Internship', 'Growth'];

const typeColors = {
  Education: 'bg-purple-500/15 text-purple-400',
  Certification: 'bg-brand-500/15 text-brand-400',
  Achievement: 'bg-amber-500/15 text-amber-400',
  Internship: 'bg-emerald-500/15 text-emerald-400',
  Growth: 'bg-cyan-500/15 text-cyan-400',
};

export default function Journey() {
  const [active, setActive] = useState('All');

  const filtered =
    active === 'All' ? journeyTimeline : journeyTimeline.filter((item) => item.type === active);

  return (
    <section id="journey" className="bg-slate-50 py-24 dark:bg-white/[0.02] md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Journey"
          title="Interactive timeline of growth"
          subtitle="Education, certifications, achievements, and professional milestones."
        />

        <div className="mb-10 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                active === f
                  ? 'bg-gradient-brand text-white shadow-lg shadow-brand-500/20'
                  : 'border border-slate-200/60 bg-white/60 text-slate-600 hover:border-brand-500/30 dark:border-white/10 dark:bg-white/5 dark:text-slate-300'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="relative space-y-6 pl-8 before:absolute before:left-[11px] before:top-2 before:h-[calc(100%-16px)] before:w-px before:bg-slate-200 dark:before:bg-white/10">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <motion.div
                key={`${item.title}-${item.year}`}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: i * 0.05 }}
                className="relative"
              >
                <div className="absolute -left-8 top-6 h-3 w-3 rounded-full bg-gradient-brand ring-4 ring-slate-50 dark:ring-surface-dark" />
                <GlassCard className="p-6 md:p-8">
                  <div className="mb-3 flex flex-wrap items-center gap-3">
                    <span className="font-display text-lg font-bold text-brand-500">{item.year}</span>
                    <span className={`rounded-full px-3 py-0.5 text-xs font-semibold ${typeColors[item.type] || ''}`}>
                      {item.type}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="mt-1 text-sm font-medium text-brand-500/80">{item.org}</p>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{item.description}</p>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
