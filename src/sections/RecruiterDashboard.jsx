import { motion } from 'framer-motion';
import { recruiterSummary, siteConfig } from '../data/portfolio';
import GlassCard, { Button, SectionHeader } from '../components/ui/Shared';

export default function RecruiterDashboard() {
  return (
    <section id="recruiter" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Recruiter Dashboard"
          title="Everything recruiters need — in one place"
          subtitle="Quick overview, skills summary, availability, and instant contact shortcuts."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <GlassCard className="p-6 md:p-10">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-brand font-display text-2xl font-bold text-white">
                  AM
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{siteConfig.name}</h3>
                  <p className="text-slate-600 dark:text-slate-400">{siteConfig.title}</p>
                </div>
                <div className="ml-auto flex items-center gap-2 rounded-full bg-emerald-500/10 px-4 py-2">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                  <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                    {siteConfig.availability}
                  </span>
                </div>
              </div>

              <div className="mt-8">
                <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-slate-500">Core Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {recruiterSummary.skills.map((s) => (
                    <span key={s} className="rounded-full border border-brand-500/20 bg-brand-500/10 px-4 py-1.5 text-sm font-medium text-brand-600 dark:text-brand-400">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <ul className="mt-8 space-y-3">
                {recruiterSummary.highlights.map((h) => (
                  <li key={h} className="flex gap-2 text-sm text-slate-600 dark:text-slate-400">
                    <span className="text-brand-500">✓</span> {h}
                  </li>
                ))}
              </ul>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="space-y-4"
          >
            <GlassCard className="p-6">
              <h4 className="font-semibold text-slate-900 dark:text-white">Quick Actions</h4>
              <div className="mt-4 space-y-3">
                <Button href={siteConfig.resumeUrl} variant="primary" className="w-full" download>
                  Download Resume
                </Button>
                <Button href={`mailto:${siteConfig.email}`} variant="outline" className="w-full">
                  Email Directly
                </Button>
                <Button href={siteConfig.social.linkedin} variant="outline" className="w-full">
                  LinkedIn Profile
                </Button>
                <Button href={siteConfig.social.github} variant="ghost" className="w-full">
                  View GitHub
                </Button>
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <h4 className="font-semibold text-slate-900 dark:text-white">At a Glance</h4>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between"><dt className="text-slate-500">Location</dt><dd className="font-medium">{siteConfig.location}</dd></div>
                <div className="flex justify-between"><dt className="text-slate-500">Experience</dt><dd className="font-medium">4+ Years</dd></div>
                <div className="flex justify-between"><dt className="text-slate-500">Projects</dt><dd className="font-medium">15+ Delivered</dd></div>
                <div className="flex justify-between"><dt className="text-slate-500">Response</dt><dd className="font-medium text-emerald-500">Within 24h</dd></div>
              </dl>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
