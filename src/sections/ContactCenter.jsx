import { useState } from 'react';
import { motion } from 'framer-motion';
import { siteConfig } from '../data/portfolio';
import GlassCard, { Button, SectionHeader, SocialIcon } from '../components/ui/Shared';

const validators = {
  name: (v) => (!v.trim() ? 'Name is required' : v.trim().length < 2 ? 'Name too short' : ''),
  email: (v) => {
    if (!v.trim()) return 'Email is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Invalid email';
    return '';
  },
  message: (v) => (!v.trim() ? 'Message is required' : v.trim().length < 10 ? 'Message too short' : ''),
};

export default function ContactCenter() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((err) => ({ ...err, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    ['name', 'email', 'message'].forEach((f) => {
      const err = validators[f](form[f]);
      if (err) newErrors[f] = err;
    });
    setErrors(newErrors);
    if (Object.keys(newErrors).length) return;

    setSuccess(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSuccess(false), 5000);
  };

  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Contact"
          title="Contact center"
          subtitle="Reach out via form, email, WhatsApp, or social profiles."
        />

        <div className="grid gap-8 lg:grid-cols-5">
          <GlassCard className="p-6 md:p-8 lg:col-span-3">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium">Full Name *</label>
                  <input id="name" name="name" value={form.name} onChange={handleChange}
                    className={`w-full rounded-xl border bg-white/50 px-4 py-3 text-sm backdrop-blur-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:bg-white/5 ${errors.name ? 'border-red-400' : 'border-slate-200/60 dark:border-white/10'}`}
                    placeholder="Your name" />
                  {errors.name && <p className="mt-1 text-xs text-red-400" role="alert">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium">Email *</label>
                  <input id="email" name="email" type="email" value={form.email} onChange={handleChange}
                    className={`w-full rounded-xl border bg-white/50 px-4 py-3 text-sm backdrop-blur-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:bg-white/5 ${errors.email ? 'border-red-400' : 'border-slate-200/60 dark:border-white/10'}`}
                    placeholder="you@email.com" />
                  {errors.email && <p className="mt-1 text-xs text-red-400" role="alert">{errors.email}</p>}
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="mb-1.5 block text-sm font-medium">Subject</label>
                <input id="subject" name="subject" value={form.subject} onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200/60 bg-white/50 px-4 py-3 text-sm backdrop-blur-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-white/10 dark:bg-white/5"
                  placeholder="Project inquiry" />
              </div>
              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium">Message *</label>
                <textarea id="message" name="message" rows={5} value={form.message} onChange={handleChange}
                  className={`w-full rounded-xl border bg-white/50 px-4 py-3 text-sm backdrop-blur-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:bg-white/5 ${errors.message ? 'border-red-400' : 'border-slate-200/60 dark:border-white/10'}`}
                  placeholder="Tell me about your project..." />
                {errors.message && <p className="mt-1 text-xs text-red-400" role="alert">{errors.message}</p>}
              </div>
              <Button type="submit" variant="primary" className="w-full sm:w-auto">Send Message</Button>
              {success && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} role="status" className="rounded-xl bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                  Thank you! Your message has been sent successfully.
                </motion.p>
              )}
            </form>
          </GlassCard>

          <div className="space-y-4 lg:col-span-2">
            <GlassCard className="p-6">
              <h3 className="font-semibold text-slate-900 dark:text-white">Direct Contact</h3>
              <ul className="mt-4 space-y-4">
                <li>
                  <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-3 text-sm text-slate-600 hover:text-brand-500 dark:text-slate-400">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500/10 text-brand-500">✉</span>
                    {siteConfig.email}
                  </a>
                </li>
                <li>
                  <a href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-slate-600 hover:text-brand-500 dark:text-slate-400">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">💬</span>
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-slate-600 hover:text-brand-500 dark:text-slate-400">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500/10 text-brand-500">in</span>
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href={siteConfig.social.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-slate-600 hover:text-brand-500 dark:text-slate-400">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500/10 text-brand-500">GH</span>
                    GitHub
                  </a>
                </li>
              </ul>
            </GlassCard>

            <GlassCard className="p-6">
              <h3 className="font-semibold text-slate-900 dark:text-white">Social Profiles</h3>
              <div className="mt-4 flex gap-3">
                <SocialIcon href={siteConfig.social.github} label="GitHub">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 10.8 8.207 12.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                </SocialIcon>
                <SocialIcon href={siteConfig.social.linkedin} label="LinkedIn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </SocialIcon>
                <SocialIcon href={siteConfig.social.twitter} label="Twitter">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                </SocialIcon>
                <SocialIcon href={siteConfig.social.dribbble} label="Dribbble">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12s5.374 12 12 12 12-5.373 12-12S18.626 0 12 0zm7.568 5.302c1.4 1.74 2.248 3.93 2.248 6.308 0 .402-.026.797-.07 1.187-.893-.02-3.053-.606-4.674-2.622-.048-.06-.096-.12-.142-.18 1.928-1.064 2.638-2.893 2.638-2.893zM12 2.163c2.602 0 4.978.993 6.762 2.618-.12.178-.777 1.086-2.357 1.86C15.01 4.588 13.627 2.163 12 2.163zm-3.635 1.24c.356.675 1.512 2.068 3.857 2.718-.447 1.164-.96 2.326-1.532 3.474C8.48 8.658 6.87 5.91 8.365 3.403zM2.163 12c0-.658.064-1.3.186-1.918 1.068.032 3.213.568 5.068 2.748-.576 1.18-1.11 2.38-1.594 3.594C4.228 15.276 2.163 12 2.163 12zm1.24 3.635c.675-.356 2.068-1.512 2.718-3.857 1.164.447 2.326.96 3.474 1.532-.658 1.48-3.406 3.09-5.913 1.595-.178-.12-1.086-.777-1.86-2.357 1.064-1.928 2.893-2.638 2.893-2.638-.06-.048-.12-.096-.18-.142 1.74 1.4 3.93 2.248 6.308 2.248.402 0 .797-.026 1.187-.07-.02.893-.606 3.053-2.622 4.674z"/></svg>
                </SocialIcon>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
