import { useState } from 'react';
import { motion } from 'framer-motion';
import { skillsData } from '../data/portfolio';
import GlassCard, { SectionHeader, SkillBar } from '../components/ui/Shared';

const tabs = [
  { id: 'frontend', label: 'Frontend', icon: '&#60;/&#62;' },
  { id: 'backend', label: 'Backend', icon: '{ }' },
  { id: 'design', label: 'Design', icon: '✦' },
  { id: 'tools', label: 'Tools', icon: '⚙' },
];

export default function SkillsHub() {
  const [active, setActive] = useState('frontend');

  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Skills Hub"
          title="Interactive skills dashboard"
          subtitle="Proficiency across frontend, backend, design, and tooling."
        />

        <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActive(tab.id)}
              className={`rounded-2xl border p-4 text-left transition-all ${
                active === tab.id
                  ? 'border-brand-500/40 bg-brand-500/10 shadow-glow'
                  : 'border-slate-200/60 bg-white/50 hover:border-brand-500/20 dark:border-white/10 dark:bg-white/[0.03]'
              }`}
            >
              <span className="text-xl" dangerouslySetInnerHTML={{ __html: tab.icon }} />
              <p className="mt-2 font-semibold text-slate-900 dark:text-white">{tab.label}</p>
            </button>
          ))}
        </div>

        <GlassCard className="p-6 md:p-10">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="grid gap-6 sm:grid-cols-2"
          >
            {skillsData[active].map((skill, i) => (
              <SkillBar key={skill.name} name={skill.name} level={skill.level} delay={i * 0.08} />
            ))}
          </motion.div>
        </GlassCard>
      </div>
    </section>
  );
}
