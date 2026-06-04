import { motion } from 'framer-motion';
import { useAnimatedCounter } from '../../hooks/useAnimatedCounter';

export default function GlassCard({ children, className = '', hover = true, ...props }) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, transition: { duration: 0.2 } } : undefined}
      className={`rounded-2xl border border-slate-200/60 bg-white/70 shadow-glass backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04] ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({ label, title, subtitle, className = '' }) {
  return (
    <div className={`mb-12 max-w-2xl md:mb-16 ${className}`}>
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-3 inline-block text-xs font-bold uppercase tracking-[0.2em] text-brand-500"
      >
        {label}
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.05 }}
        className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white md:text-4xl lg:text-5xl"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-4 text-base text-slate-600 dark:text-slate-400 md:text-lg"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}

export function Button({ children, variant = 'primary', href, onClick, className = '', type = 'button', download, ...props }) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500';

  const variants = {
    primary:
      'bg-gradient-brand text-white shadow-lg shadow-brand-500/25 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-500/30',
    outline:
      'border border-slate-300/50 bg-transparent text-slate-800 hover:border-brand-500 hover:text-brand-600 dark:border-white/15 dark:text-white dark:hover:border-brand-400 dark:hover:text-brand-400',
    ghost: 'bg-brand-500/10 text-brand-600 hover:bg-brand-500/20 dark:text-brand-400',
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    const isExternal = href.startsWith('http') || href.startsWith('mailto') || href.startsWith('tel') || href.startsWith('https://wa.me');
    return (
      <a
        href={href}
        className={classes}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        download={download}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} {...props}>
      {children}
    </button>
  );
}

export function AnimatedCounter({ value, suffix = '' }) {
  const [ref, count] = useAnimatedCounter(value);

  return (
    <span ref={ref} className="font-display text-4xl font-bold text-slate-900 dark:text-white md:text-5xl">
      {count}
      {suffix}
    </span>
  );
}

export function SkillBar({ name, level, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="space-y-2"
    >
      <div className="flex justify-between text-sm">
        <span className="font-medium text-slate-700 dark:text-slate-200">{name}</span>
        <span className="text-brand-500">{level}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: delay + 0.2, ease: 'easeOut' }}
          className="h-full rounded-full bg-gradient-brand"
        />
      </div>
    </motion.div>
  );
}

export function SocialIcon({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200/60 bg-white/50 text-slate-600 backdrop-blur-sm transition-all hover:-translate-y-1 hover:border-brand-500/50 hover:text-brand-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:text-brand-400"
    >
      {children}
    </a>
  );
}
