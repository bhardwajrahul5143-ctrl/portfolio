import { motion } from 'framer-motion';
import { experience } from '../data/portfolio';
import GlassCard, { SectionHeader } from '../components/ui/Shared';

export default function Experience() {
  return (
    <section id="experience" className="bg-slate-50 py-24 dark:bg-white/[0.02] md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Experience"
          title="Professional experience & impact"
          subtitle="Internships, freelance work, and full-time roles with measurable results."
        />

        <div className="space-y-6">
          {experience.map((exp, i) => (
            <motion.div
              key={exp.role}
              initial={{ opacity: 0, x: i % 2 === 0 ? -24 : 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <GlassCard className="p-6 md:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="rounded-full bg-brand-500/10 px-3 py-0.5 text-xs font-semibold text-brand-500">
                      {exp.type}
                    </span>
                    <h3 className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">{exp.role}</h3>
                    <p className="text-brand-500">{exp.company}</p>
                  </div>
                  <time className="text-sm font-medium text-slate-500">{exp.period}</time>
                </div>
                <ul className="mt-4 space-y-2">
                  {exp.responsibilities.map((r) => (
                    <li key={r} className="flex gap-2 text-sm text-slate-600 dark:text-slate-400">
                      <span className="text-brand-500">▸</span> {r}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 rounded-xl bg-emerald-500/10 px-4 py-3">
                  <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
                    Impact: {exp.impact}
                  </p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
