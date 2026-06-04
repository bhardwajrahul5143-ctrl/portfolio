import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { testimonials } from '../data/portfolio';
import GlassCard, { SectionHeader } from '../components/ui/Shared';

export default function Testimonials() {
  const [active, setActive] = useState(0);

  return (
    <section id="testimonials" className="bg-slate-50 py-24 dark:bg-white/[0.02] md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Testimonials"
          title="What clients & mentors say"
          subtitle="Feedback from colleagues, clients, and mentors I've worked with."
        />

        <div className="mx-auto max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <GlassCard className="p-8 md:p-12">
                <svg className="mb-6 h-10 w-10 text-brand-500/30" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/></svg>
                <blockquote className="text-lg leading-relaxed text-slate-700 dark:text-slate-300 md:text-xl">
                  "{testimonials[active].quote}"
                </blockquote>
                <div className="mt-8 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-brand text-sm font-bold text-white">
                    {testimonials[active].avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">{testimonials[active].name}</p>
                    <p className="text-sm text-slate-500">{testimonials[active].role}</p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex justify-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                aria-label={`View testimonial ${i + 1}`}
                className={`h-2 rounded-full transition-all ${
                  active === i ? 'w-8 bg-brand-500' : 'w-2 bg-slate-300 dark:bg-white/20'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              onClick={() => setActive(i)}
              className={`rounded-2xl border p-4 text-left transition-all ${
                active === i
                  ? 'border-brand-500/40 bg-brand-500/5'
                  : 'border-slate-200/60 bg-white/50 dark:border-white/10 dark:bg-white/[0.03]'
              }`}
            >
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{t.name}</p>
              <p className="text-xs text-slate-500">{t.role}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
