import { motion } from 'framer-motion';
import { aboutContent } from '../data/portfolio';
import GlassCard, { SectionHeader } from '../components/ui/Shared';

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="About"
          title="More than a developer — a product thinker"
          subtitle="Building experiences that blend engineering excellence with human-centered design."
        />

        <div className="grid items-start gap-12 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="relative mx-auto max-w-sm lg:mx-0">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-brand opacity-10 blur-2xl" aria-hidden="true" />
              <img
                src="/assets/profile.svg"
                alt="Rahul Bhardwaj professional profile"
                width={400}
                height={400}
                loading="lazy"
                className="relative rounded-2xl border border-slate-200/60 shadow-xl dark:border-white/10"
              />
            </div>
          </motion.div>

          <div className="space-y-6 lg:col-span-3">
            <GlassCard className="p-6 md:p-8">
              <h3 className="mb-3 text-lg font-semibold text-slate-900 dark:text-white">Professional Bio</h3>
              <p className="text-slate-600 dark:text-slate-400">{aboutContent.bio}</p>
            </GlassCard>

            <div className="grid gap-6 sm:grid-cols-2">
              <GlassCard className="p-6">
                <h3 className="mb-2 font-semibold text-slate-900 dark:text-white">Career Objective</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">{aboutContent.objective}</p>
              </GlassCard>
              <GlassCard className="p-6">
                <h3 className="mb-2 font-semibold text-slate-900 dark:text-white">Mission Statement</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">{aboutContent.mission}</p>
              </GlassCard>
            </div>

            <GlassCard className="p-6 md:p-8">
              <h3 className="mb-4 font-semibold text-slate-900 dark:text-white">Key Strengths</h3>
              <div className="flex flex-wrap gap-2">
                {aboutContent.strengths.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-brand-500/20 bg-brand-500/10 px-4 py-1.5 text-sm font-medium text-brand-600 dark:text-brand-400"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
