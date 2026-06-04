import { motion } from 'framer-motion';
import { achievements, achievementItems } from '../data/portfolio';
import GlassCard, { AnimatedCounter, SectionHeader } from '../components/ui/Shared';

export default function AchievementCenter() {
  return (
    <section id="achievements" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Achievements"
          title="Achievement center"
          subtitle="Certifications, awards, hackathons, workshops, and leadership."
        />

        <div className="mb-16 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {achievements.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <GlassCard className="p-6 text-center">
                <AnimatedCounter value={item.value} suffix={item.suffix} />
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{item.label}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {achievementItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <GlassCard className="h-full border-l-4 border-l-brand-500 p-6">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-500">{item.type}</span>
                <h3 className="mt-2 font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="mt-1 text-sm text-slate-500">{item.org}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
